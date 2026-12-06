import type { UserRole, UserStatus } from "@/lib/supabase/database.types";

/** The narrow view of a signed-in member that pages may use. Never the raw session. */
export type CurrentUser = {
  id: string;
  displayName: string;
  discordUsername: string | null;
  avatarUrl: string | null;
  role: UserRole;
  status: UserStatus;
  memberSince: string;
};

export const DEFAULT_AFTER_SIGN_IN = "/dashboard";

/**
 * Holds the return path during the Discord round trip, so the callback URL stays
 * exactly /auth/callback and matches the Supabase redirect allow list.
 */
export const RETURN_TO_COOKIE = "velour_return_to";

/**
 * Where to send someone after sign-in. Only paths on this site are allowed, so a
 * crafted link can never bounce a member to another domain (open redirect).
 */
export function safeNextPath(value: unknown): string {
  if (typeof value !== "string") return DEFAULT_AFTER_SIGN_IN;
  if (
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.startsWith("/\\")
  ) {
    return DEFAULT_AFTER_SIGN_IN;
  }
  if (value.startsWith("/auth/") || value.startsWith("/sign-in"))
    return DEFAULT_AFTER_SIGN_IN;
  return value;
}

/** Sign-in problems, keyed by the `error` value the sign-in page accepts. */
export const SIGN_IN_ERRORS = {
  denied: {
    title: "Sign-in was cancelled",
    body: "Discord didn't share your account with Velour. Try again when you're ready.",
  },
  oauth: {
    title: "Discord sign-in didn't start",
    body: "Velour couldn't reach Discord. Wait a moment, then try again.",
  },
  callback: {
    title: "We couldn't finish signing you in",
    body: "The sign-in link expired or was already used. Start again from the button below.",
  },
  profile: {
    title: "Your profile couldn't be loaded",
    body: "Try signing in again. If it keeps happening, contact the Velour team on Discord.",
  },
  // Sent by the broker link screen (features/app/brokers): Velour is for members
  // who opened a broker account through its IB link. Until the IB links are
  // supplied, the team shares them on Discord (decided 2026-12-07).
  unverified: {
    title: "Register through Velour’s IB link first",
    body: "We couldn’t verify a broker account opened through Velour. Open your Errante or FPG account through Velour’s IB link (ask the team on Discord for it), then sign in again.",
  },
  unlinked: {
    title: "Velour needs a verified broker account",
    body: "Members link an Errante or FPG account opened through Velour’s IB link. No account yet? Ask the team on Discord for the link, register, then sign in again.",
  },
  disabled: {
    title: "This account has been disabled",
    body: "You can't open member pages with it. Contact the Velour team on Discord if you think this is a mistake.",
  },
} as const;

export type SignInError = keyof typeof SIGN_IN_ERRORS;

export function parseSignInError(value: unknown): SignInError | null {
  return typeof value === "string" && value in SIGN_IN_ERRORS
    ? (value as SignInError)
    : null;
}

type DiscordIdentityData = {
  provider_id?: unknown;
  sub?: unknown;
  full_name?: unknown;
  name?: unknown;
  avatar_url?: unknown;
  custom_claims?: { global_name?: unknown } | null;
};

export type DiscordProfile = {
  discordId: string;
  username: string | null;
  globalName: string | null;
  avatarUrl: string | null;
};

const text = (value: unknown) =>
  typeof value === "string" && value.trim() ? value.trim() : null;

/**
 * Reads the Discord account from the identity Supabase Auth stored at sign-in.
 * Identities are written by Supabase from Discord's response and can't be edited
 * by the member, unlike user_metadata, which is why the ID is taken from here.
 */
export function discordProfileFrom(
  identity: { id?: string; identity_data?: object } | undefined,
) {
  if (!identity) return null;
  const data = (identity.identity_data ?? {}) as DiscordIdentityData;
  const discordId =
    text(data.provider_id) ?? text(data.sub) ?? text(identity.id);
  if (!discordId) return null;

  // Discord dropped the #1234 discriminator; strip a leftover "#0".
  const username =
    (text(data.full_name) ?? text(data.name))?.replace(/#0$/, "") ?? null;
  const avatar = text(data.avatar_url);

  return {
    discordId,
    username,
    globalName: text(data.custom_claims?.global_name),
    avatarUrl: avatar?.startsWith("https://cdn.discordapp.com/")
      ? avatar
      : null,
  } satisfies DiscordProfile;
}
