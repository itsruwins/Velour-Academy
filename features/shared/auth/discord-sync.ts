import "server-only";

import type { User } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";
import { discordProfileFrom } from "./model";

export type SyncResult = "active" | "disabled" | "missing-profile";

/**
 * Copies the member's Discord ID, username and avatar onto their Velour profile
 * after a verified sign-in. `user` must come from supabase.auth.getUser() on the
 * server, never from the browser. The display name is only filled when empty,
 * because members may change it themselves.
 */
export async function syncDiscordProfile(user: User): Promise<SyncResult> {
  const admin = createAdminClient();

  const { data: profile, error: readError } = await admin
    .from("profiles")
    .select("status, display_name")
    .eq("id", user.id)
    .maybeSingle();

  if (readError || !profile) return "missing-profile";

  const discord = discordProfileFrom(
    user.identities?.find((i) => i.provider === "discord"),
  );
  if (discord) {
    const { error: writeError } = await admin
      .from("profiles")
      .update({
        discord_id: discord.discordId,
        discord_username: discord.username,
        discord_avatar: discord.avatarUrl,
        ...(profile.display_name
          ? {}
          : { display_name: discord.globalName ?? discord.username }),
      })
      .eq("id", user.id);

    // Not fatal: the member can still sign in; the next sign-in retries the sync.
    if (writeError)
      console.error("Discord profile sync failed", { code: writeError.code });
  }

  return profile.status === "active" ? "active" : "disabled";
}
