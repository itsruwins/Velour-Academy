import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";
import { supabaseUrl } from "./env";

/**
 * Supabase client with the secret key. It bypasses row-level security, so:
 * - server only (this file imports "server-only"; never import it from client code),
 * - only for work the app does on a member's behalf after their identity has been
 *   verified with Supabase Auth. Approved uses (2026-12-07):
 *   - the Discord profile sync at sign-in (features/shared/auth/discord-sync.ts);
 *   - broker linking (features/app/brokers): calling the Discord bot's
 *     link_errante_uid / link_fpg_uid, writing broker_accounts,
 *     qualification_history and audit_logs, and reading the member's own row in
 *     the bot's verification tables, filtered by their Discord ID.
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
