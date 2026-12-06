import type { Metadata } from "next";
import { DashboardView } from "@/features/app/dashboard/components/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return <DashboardView />;
}
