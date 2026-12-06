import type { Metadata } from "next";
import { SettingsView } from "@/features/app/settings/components/settings-view";
import { requireLinkedMember } from "@/features/app/brokers/gate";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireLinkedMember("/settings");
  return <SettingsView user={user} />;
}
