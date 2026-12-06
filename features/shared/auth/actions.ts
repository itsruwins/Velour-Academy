"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { RETURN_TO_COOKIE, safeNextPath } from "./model";

/** Starts Discord sign-in. Supabase sends the member back to /auth/callback. */
export async function signInWithDiscord(formData: FormData) {
  const next = safeNextPath(formData.get("next"));
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "http";
  const origin = headerList.get("origin") ?? `${protocol}://${host}`;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "discord",
    options: {
      redirectTo: `${origin}/auth/callback`,
      scopes: "identify email",
    },
  });

  if (error || !data.url) redirect("/sign-in?error=oauth");

  (await cookies()).set(RETURN_TO_COOKIE, next, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/auth/callback",
    maxAge: 60 * 10,
  });
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
