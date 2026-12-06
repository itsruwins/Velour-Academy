import type { Metadata } from "next";
import { BrokersView } from "@/features/app/brokers/components/brokers-view";
import { getBrokerLinks } from "@/features/app/brokers/data";
import { requireMember } from "@/features/shared/auth/data";

export const metadata: Metadata = { title: "Brokers" };

export default async function BrokersPage() {
  const user = await requireMember("/brokers");
  const result = await getBrokerLinks(user.id);
  return <BrokersView result={result} />;
}
