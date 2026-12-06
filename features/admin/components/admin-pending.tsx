import { PendingSection } from "@/features/shared/ui/pending-section";

/** Placeholder until the admin tools ship; only admins reach it. */
export function AdminPending() {
  return (
    <PendingSection
      title="Admin"
      intro="Tools for the Velour team: members, broker checks, materials and payments."
      notice={{
        title: "Admin tools aren’t built yet",
        body: "They arrive in a later update.",
      }}
    />
  );
}
