import type { Metadata } from "next";
import { requireLinkedMember } from "@/features/app/brokers/gate";
import { PendingSection } from "@/features/shared/ui/pending-section";

export const metadata: Metadata = { title: "Premium" };

export default async function PremiumPage() {
  await requireLinkedMember("/premium");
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
