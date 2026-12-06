import "server-only";

import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { CurrentUser } from "./model";

/**
 * The one trusted way to read who is signed in. Verifies the session token with
 * Supabase (getClaims), then loads the member's own profile through RLS.
 * Returns null when nobody is signed in or the profile is missing.
 * Deduplicated per request; call it from components inside <Suspense>.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  // Supabase's session check reads the clock (Date.now). Waiting for the request
  // first keeps that read out of the prerender, as Cache Components requires.
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (error || !userId) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "id, display_name, discord_username, discord_avatar, role, status, created_at",
    )
    .eq("id", userId)
    .maybeSingle();

  if (!profile) return null;

  return {
    id: profile.id,
    displayName:
      profile.display_name ?? profile.discord_username ?? "Velour member",
    discordUsername: profile.discord_username,
    avatarUrl: profile.discord_avatar,
    role: profile.role,
    status: profile.status,
    memberSince: profile.created_at,
  };
});

/**
 * For member-only pages and actions: returns the active member, or redirects
 * to sign-in (signed out) or to the disabled-account screen.
 */
export async function requireMember(returnTo: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/sign-in?next=${encodeURIComponent(returnTo)}`);
  if (user.status !== "active") redirect("/auth/disabled");
  return user;
}

/** For admin pages: the member must also be an admin; anyone else gets a 404. */
export async function requireAdmin(returnTo: string): Promise<CurrentUser> {
  const user = await requireMember(returnTo);
  if (user.role !== "admin") notFound();
  return user;
}
