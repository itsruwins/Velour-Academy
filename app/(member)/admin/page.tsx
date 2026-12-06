import type { Metadata } from "next";
import { AdminPending } from "@/features/admin/components/admin-pending";
import { requireAdmin } from "@/features/shared/auth/data";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  await requireAdmin("/admin");
  return <AdminPending />;
}
