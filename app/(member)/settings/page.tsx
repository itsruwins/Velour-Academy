import type { Metadata } from "next";
import { SettingsView } from "@/features/app/settings/components/settings-view";
import { requireMember } from "@/features/shared/auth/data";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireMember("/settings");
  return <SettingsView user={user} />;
}
