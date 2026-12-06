"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/features/shared/auth/data";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { countRecentFailures, getBrokerLinks } from "./data";
import {
  BROKER_NAMES,
  GATE_FAILED_TRIES,
  hasLinkedBroker,
  LINK_FAILED_ACTION,
  isLinkSuccess,
  parseLinkResult,
  rejectionMessage,
  type LinkableBroker,
  type LinkFormState,
  type LinkFormValues,
} from "./model";
import { parseAccountName, parseBrokerUid } from "./validation";

/*
 * Errante and FPG linking. Both use the Discord bot's own database functions
 * (link_errante_uid, link_fpg_uid), so one verification counts for the website
 * and for Discord (decided 2026-12-07). They match the UID and account name
 * against the synced referral lists and apply the bot's deposit rule. Only the
 * secret key may call them, so this runs on the server after the session is
 * checked, and the Discord ID comes from the member's profile, never the form.
 */

// Failed tries per member per hour before the form pauses. Stops guessing
// UID-and-name pairs against the referral lists.
const MAX_FAILED_TRIES_PER_HOUR = 10;
const UNVERIFIED_SIGN_IN = "/sign-in?error=unverified";

const RPC: Record<LinkableBroker, "link_errante_uid" | "link_fpg_uid"> = {
  errante: "link_errante_uid",
  fpg: "link_fpg_uid",
};

export async function linkErrante(
  _previous: LinkFormState,
  formData: FormData,
): Promise<LinkFormState> {
  return linkBroker("errante", formData);
}

export async function linkFpg(
  _previous: LinkFormState,
  formData: FormData,
): Promise<LinkFormState> {
  return linkBroker("fpg", formData);
}

async function linkBroker(
  broker: LinkableBroker,
  formData: FormData,
): Promise<LinkFormState> {
  const name = BROKER_NAMES[broker];
  const values: LinkFormValues = {
    uid: String(formData.get("uid") ?? ""),
    accountName: String(formData.get("accountName") ?? ""),
  };
  const unavailable = (message?: string): LinkFormState => ({
    status: "error",
    values,
    message:
      message ??
      `Velour couldn’t reach the ${name} check. Wait a moment, then try again.`,
  });

  const user = await getCurrentUser();
  if (!user || user.status !== "active")
    return { status: "signed-out", values };

  const uid = parseBrokerUid(values.uid, name);
  if (!uid.ok) {
    return { status: "invalid", field: "uid", message: uid.message, values };
  }
  const accountName = parseAccountName(values.accountName, name);
  if (!accountName.ok) {
    return {
      status: "invalid",
      field: "accountName",
      message: accountName.message,
      values,
    };
  }

  const guildId = process.env.DISCORD_GUILD_ID;
  if (!guildId) {
    console.error("Broker linking: DISCORD_GUILD_ID is not set.");
    return unavailable(
      `${name} linking isn’t available right now. The Velour team has been told.`,
    );
  }

  // The member's own profile, through RLS. discord_id is written only by the server at sign-in.
  const supabase = await createClient();
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("discord_id, discord_username")
    .eq("id", user.id)
    .maybeSingle();
  if (profileError) return unavailable();
  if (!profile?.discord_id) {
    return unavailable(
      "Velour doesn’t have your Discord ID yet. Sign out, sign in again, then try once more.",
    );
  }

  // Decided on the server, never from the form: a member with no verified broker
  // (and not an admin) is at the gate, with fewer tries and a sign-out at the end.
  const links = await getBrokerLinks(user.id);
  if (!links.ok) return unavailable();
  const atGate = user.role !== "admin" && !hasLinkedBroker(links.links);
  const limit = atGate ? GATE_FAILED_TRIES : MAX_FAILED_TRIES_PER_HOUR;

  const admin = createAdminClient();
  const failures = await countRecentFailures(user.id);
  if (failures === null) return unavailable();
  if (failures >= limit) {
    if (atGate) await signOutUnverified();
    return {
      status: "rejected",
      values,
      message: "Too many tries in the last hour. Wait an hour, then try again.",
    };
  }

  /** Logs a failed check; at the gate, the last allowed failure signs the member out. */
  const reject = async (message: string, result: string) => {
    await admin.from("audit_logs").insert({
      actor_id: user.id,
      user_id: user.id,
      action: LINK_FAILED_ACTION,
      entity_type: "broker_account",
      metadata: { broker, result },
    });
    const used = failures + 1;
    if (atGate && used >= limit) await signOutUnverified();
    // The link screen shows tries left; re-render it with the new count.
    if (atGate) refresh();
    return {
      status: "rejected" as const,
      values,
      message,
      triesLeft: atGate ? limit - used : undefined,
    };
  };

  const { data, error } = await admin.rpc(RPC[broker], {
    p_uid: uid.value,
    p_name: accountName.value,
    p_discord_id: profile.discord_id,
    p_discord_username: profile.discord_username ?? user.displayName,
    p_guild_id: guildId,
  });
  if (error) {
    console.error(`Broker linking: ${RPC[broker]} failed`, error.code);
    return unavailable();
  }

  const result = parseLinkResult(data);
  if (!isLinkSuccess(result)) {
    return reject(rejectionMessage(broker, result), result.status);
  }

  const saved = await recordLink(admin, {
    profileId: user.id,
    broker,
    uid: result.uid,
    accountName: result.accountName,
    discordResult: result.status,
  });
  if (saved === "uid_taken") {
    return reject(
      rejectionMessage(broker, { status: "uid_taken" }),
      "uid_taken",
    );
  }
  if (saved === "error") {
    // The bot link is in place; trying again returns "already linked" and saves it here.
    return unavailable(
      `Your ${name} account was verified, but Velour couldn’t save the link. Try again in a moment.`,
    );
  }

  // Through the gate: straight into the member area.
  if (atGate) redirect("/dashboard");
  refresh();
  return { status: "linked", already: result.status === "already_linked" };
}

/** "Not now" on the link screen: sign out, with the register-first warning. */
export async function leaveLinkGate() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/sign-in?error=unlinked");
}

async function signOutUnverified(): Promise<never> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect(UNVERIFIED_SIGN_IN);
}

type Admin = ReturnType<typeof createAdminClient>;

/**
 * Mirrors a verified link into broker_accounts (one live account per broker per
 * member, one member per account; both enforced by unique indexes), then
 * records it in qualification_history and audit_logs.
 */
async function recordLink(
  admin: Admin,
  link: {
    profileId: string;
    broker: LinkableBroker;
    uid: string;
    accountName: string | null;
    discordResult: "ok" | "already_linked";
  },
): Promise<"saved" | "uid_taken" | "error"> {
  const now = new Date().toISOString();

  const { data: live, error: readError } = await admin
    .from("broker_accounts")
    .select("id, broker_uid")
    .eq("profile_id", link.profileId)
    .eq("broker", link.broker)
    .neq("status", "revoked")
    .maybeSingle();
  if (readError) return "error";

  let accountId = live?.id ?? null;
  if (live && live.broker_uid === link.uid) {
    const { error } = await admin
      .from("broker_accounts")
      .update({
        status: "active",
        verified_at: now,
        account_name: link.accountName,
      })
      .eq("id", live.id);
    if (error) return "error";
  } else {
    if (live) {
      // The bot now links this member to a different account; retire the old row.
      const { error } = await admin
        .from("broker_accounts")
        .update({ status: "revoked" })
        .eq("id", live.id);
      if (error) return "error";
    }
    const { data: inserted, error } = await admin
      .from("broker_accounts")
      .insert({
        profile_id: link.profileId,
        broker: link.broker,
        broker_uid: link.uid,
        account_name: link.accountName,
        verified_at: now,
        verification_method: "referral_list",
        status: "active",
      })
      .select("id")
      .single();
    // 23505: unique violation, so another member already holds this account.
    if (error) return error.code === "23505" ? "uid_taken" : "error";
    accountId = inserted.id;
  }

  const history = await admin.from("qualification_history").insert({
    broker_account_id: accountId,
    profile_id: link.profileId,
    broker: link.broker,
    broker_uid: link.uid,
    event_type: "linked",
    qualification_status: "qualified",
    qualified_at: now,
    effective_at: now,
    source: "website",
    metadata: { discord_verification: link.discordResult },
  });
  const audit = await admin.from("audit_logs").insert({
    actor_id: link.profileId,
    user_id: link.profileId,
    action: "BROKER_LINKED",
    entity_type: "broker_account",
    entity_id: accountId,
    metadata: { broker: link.broker, broker_uid: link.uid },
  });
  // The link itself is saved; a missing history line is logged, not shown to the member.
  if (history.error || audit.error) {
    console.error(
      "Broker linking: history not recorded",
      history.error?.code,
      audit.error?.code,
    );
  }
  return "saved";
}
