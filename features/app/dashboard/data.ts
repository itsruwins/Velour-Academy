import "server-only";

import { getBrokerLinks } from "@/features/app/brokers/data";
import { createClient } from "@/lib/supabase/server";
import { primaryBrokerLink, type MembershipStatus } from "./model";

/**
 * The member's broker links (the same view as the Brokers page) and their
 * premium access, read through RLS. Call after requireMember().
 */
export async function getMembershipStatus(
  userId: string,
): Promise<MembershipStatus> {
  const supabase = await createClient();
  const [brokers, premium] = await Promise.all([
    getBrokerLinks(userId),
    supabase
      .from("premium_access")
      .select("status")
      .eq("user_id", userId)
      .maybeSingle(),
  ]);

  if (!brokers.ok || premium.error) return { ok: false };

  return {
    ok: true,
    broker: primaryBrokerLink(brokers.links),
    premium: premium.data?.status ?? null,
  };
}
