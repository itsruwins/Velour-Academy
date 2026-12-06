import "server-only";

import { createClient } from "@/lib/supabase/server";
import { primaryBrokerLink, type MembershipStatus } from "./model";

/**
 * The member's own broker links and premium access, read through RLS (each
 * table only returns the signed-in member's rows). Call after requireMember().
 */
export async function getMembershipStatus(
  userId: string,
): Promise<MembershipStatus> {
  const supabase = await createClient();
  const [brokers, premium] = await Promise.all([
    supabase
      .from("broker_accounts")
      .select("broker, status")
      .eq("profile_id", userId),
    supabase
      .from("premium_access")
      .select("status")
      .eq("user_id", userId)
      .maybeSingle(),
  ]);

  if (brokers.error || premium.error) return { ok: false };

  return {
    ok: true,
    broker: primaryBrokerLink(brokers.data),
    premium: premium.data?.status ?? null,
  };
}
