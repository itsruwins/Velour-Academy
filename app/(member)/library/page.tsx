import type { Metadata } from "next";
import { requireMember } from "@/features/shared/auth/data";
import { PendingSection } from "@/features/shared/ui/pending-section";

export const metadata: Metadata = { title: "Library" };

export default async function LibraryPage() {
  await requireMember("/library");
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
