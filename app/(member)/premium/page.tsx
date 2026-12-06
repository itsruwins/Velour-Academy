import type { Metadata } from "next";
import { requireMember } from "@/features/shared/auth/data";
import { PendingSection } from "@/features/shared/ui/pending-section";

export const metadata: Metadata = { title: "Premium" };

export default async function PremiumPage() {
  await requireMember("/premium");
  return (
    <PendingSection
      title="Premium"
      intro="Deeper materials for a one-time payment. No subscription."
      notice={{
        title: "Premium isn’t open yet",
        body: "Purchases open in a later update.",
      }}
    />
  );
}
