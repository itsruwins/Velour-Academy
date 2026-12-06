import "server-only";

import { cache } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import {
  LINK_FAILED_ACTION,
  type BrokerId,
  type BrokerLink,
  type BrokerLinks,
} from "./model";

type AccountRow = {
  broker: string;
  broker_uid: string;
  account_name: string | null;
  status: string;
  verified_at: string | null;
  created_at: string;
};

type BotRow = { uid: number; role_active: boolean; verified_at: string };

/**
 * The member's broker links, from two places:
 * - broker_accounts, their own rows, read through RLS;
 * - the Discord bot's verification tables, for links made through the bot
 *   before (or instead of) the website. Those tables have no member policies, so
 *   they're read with the secret key, filtered to the member's own Discord ID,
 *   which comes from their profile (written only by the server at sign-in).
 * Reads only; nothing is written while a page renders.
 */
export const getBrokerLinks = cache(
  async (userId: string): Promise<BrokerLinks> => {
    const supabase = await createClient();
    const [accounts, profile] = await Promise.all([
      supabase
        .from("broker_accounts")
        .select(
          "broker, broker_uid, account_name, status, verified_at, created_at",
        )
        .eq("profile_id", userId),
      supabase
        .from("profiles")
        .select("discord_id")
        .eq("id", userId)
        .maybeSingle(),
    ]);
    if (accounts.error || profile.error) return { ok: false };

    let errante: BotRow | null = null;
    let fpg: BotRow | null = null;
    const discordId = profile.data?.discord_id;
    if (discordId) {
      const admin = createAdminClient();
      const [e, f] = await Promise.all([
        admin
          .from("discord_verifications")
          .select("errante_uid, role_active, verified_at")
          .eq("discord_id", discordId)
          .order("verified_at", { ascending: false })
          .limit(1),
        admin
          .from("fpg_verifications")
          .select("fpg_uid, role_active, verified_at")
          .eq("discord_id", discordId)
          .order("verified_at", { ascending: false })
          .limit(1),
      ]);
      if (e.error || f.error) return { ok: false };
      const er = e.data[0];
      const fr = f.data[0];
      errante = er
        ? {
            uid: er.errante_uid,
            role_active: er.role_active,
            verified_at: er.verified_at,
          }
        : null;
      fpg = fr
        ? {
            uid: fr.fpg_uid,
            role_active: fr.role_active,
            verified_at: fr.verified_at,
          }
        : null;
    }

    return {
      ok: true,
      links: {
        // Bitunix isn't verified on the website yet; a link the team adds by hand still shows.
        bitunix: linkFrom(accounts.data, "bitunix", null),
        errante: linkFrom(accounts.data, "errante", errante),
        fpg: linkFrom(accounts.data, "fpg", fpg),
      },
    };
  },
);

/**
 * The member's failed broker checks in the last hour, from audit_logs (no member
 * read policy, so the secret key, filtered to their own user ID). Null on error.
 */
export async function countRecentFailures(
  userId: string,
): Promise<number | null> {
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count, error } = await createAdminClient()
    .from("audit_logs")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("action", LINK_FAILED_ACTION)
    .gte("created_at", since);
  return error ? null : (count ?? 0);
}

function linkFrom(
  rows: AccountRow[],
  broker: BrokerId,
  bot: BotRow | null,
): BrokerLink {
  const mine = rows.filter((r) => r.broker === broker);
  const live = mine.find(
    (r) => r.status === "active" || r.status === "pending",
  );

  // The bot decides whether the role is held; a paused bot link outranks the website row.
  if (bot && !bot.role_active) return { state: "paused", uid: String(bot.uid) };
  if (live) {
    return {
      state: "linked",
      uid: live.broker_uid,
      accountName: live.account_name,
      linkedAt: live.verified_at ?? live.created_at,
      source: "website",
    };
  }
  if (bot) {
    return {
      state: "linked",
      uid: String(bot.uid),
      accountName: null,
      linkedAt: bot.verified_at,
      source: "discord",
    };
  }
  const revoked = mine.find((r) => r.status === "revoked");
  if (revoked) return { state: "removed", uid: revoked.broker_uid };
  return { state: "none" };
}
