import type { Metadata } from "next";
import { requireMember } from "@/features/shared/auth/data";
import { PendingSection } from "@/features/shared/ui/pending-section";

export const metadata: Metadata = { title: "Brokers" };

export default async function BrokersPage() {
  await requireMember("/brokers");
  return (
    <PendingSection
      title="Brokers"
      intro="Link the Bitunix, Errante or FPG account you opened through Velour."
      notice={{
        title: "Broker linking isn’t open yet",
        body: "It opens in a later update. Your dashboard will show the account once it’s linked.",
      }}
    />
  );
}
