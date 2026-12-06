import type { Metadata } from "next";
import { requireLinkedMember } from "@/features/app/brokers/gate";
import { PendingSection } from "@/features/shared/ui/pending-section";

export const metadata: Metadata = { title: "Library" };

export default async function LibraryPage() {
  await requireLinkedMember("/library");
  return (
    <PendingSection
      title="Library"
      intro="Lessons, guides and notes from the Velour team."
      notice={{
        title: "The library isn’t open yet",
        body: "It opens in a later update.",
      }}
    />
  );
}
