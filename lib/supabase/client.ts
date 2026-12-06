import { createBrowserClient } from "@supabase/ssr";
import { supabasePublishableKey, supabaseUrl } from "./env";

/** Supabase client for Client Components. Uses the publishable key only; RLS applies. */
export function createClient() {
  return createBrowserClient(supabaseUrl, supabasePublishableKey);
}
