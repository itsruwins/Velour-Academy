import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";
import { supabaseUrl } from "./env";

/**
 * Supabase client with the secret key. It bypasses row-level security, so:
 * - server only (this file imports "server-only"; never import it from client code),
 * - only for writes the app makes on a member's behalf after their identity has
 *   been verified with Supabase Auth (approved 2026-12-07 for the Discord profile sync).
 * Every other read and write goes through lib/supabase/server.ts and RLS.
 */
export function createAdminClient() {
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!secretKey) {
    throw new Error(
      "Missing environment variable SUPABASE_SECRET_KEY. Add it to .env.local.",
    );
  }

  return createClient<Database>(supabaseUrl, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
