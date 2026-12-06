import type { Metadata } from "next";
import { DashboardView } from "@/features/app/dashboard/components/dashboard-view";
import { getMembershipStatus } from "@/features/app/dashboard/data";
import { requireLinkedMember } from "@/features/app/brokers/gate";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireLinkedMember("/dashboard");
  const status = await getMembershipStatus(user.id);
  return <DashboardView user={user} status={status} />;
}
