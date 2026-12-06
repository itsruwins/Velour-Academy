import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Member pages send a disabled account here: end its session (Server Components
 * can't write cookies, a Route Handler can), then show the explanation.
 */
export async function GET(request: NextRequest) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  return NextResponse.redirect(new URL("/sign-in?error=disabled", request.url));
}
