import { NextResponse, type NextRequest } from "next/server";
import { syncDiscordProfile } from "@/features/shared/auth/discord-sync";
import { RETURN_TO_COOKIE, safeNextPath } from "@/features/shared/auth/model";
import { createClient } from "@/lib/supabase/server";

/** Discord sends the member back here (via Supabase) with a one-time code. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const to = (path: string) =>
    NextResponse.redirect(new URL(path, request.url));

  if (params.get("error")) return to("/sign-in?error=denied");

  const code = params.get("code");
  if (!code) return to("/sign-in?error=callback");

  const supabase = await createClient();
  const { error: exchangeError } =
    await supabase.auth.exchangeCodeForSession(code);
  if (exchangeError) return to("/sign-in?error=callback");

  // getUser() asks the Supabase Auth server directly, so the identity is verified.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return to("/sign-in?error=callback");

  const result = await syncDiscordProfile(user);
  if (result !== "active") {
    await supabase.auth.signOut();
    return to(
      result === "disabled"
        ? "/sign-in?error=disabled"
        : "/sign-in?error=profile",
    );
  }

  const response = to(
    safeNextPath(request.cookies.get(RETURN_TO_COOKIE)?.value),
  );
  response.cookies.delete({ name: RETURN_TO_COOKIE, path: "/auth/callback" });
  return response;
}
