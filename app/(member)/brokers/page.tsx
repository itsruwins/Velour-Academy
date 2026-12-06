import type { Metadata } from "next";
import { BrokersView } from "@/features/app/brokers/components/brokers-view";
import { getBrokerLinks } from "@/features/app/brokers/data";
import { requireLinkedMember } from "@/features/app/brokers/gate";

export const metadata: Metadata = { title: "Brokers" };

export default async function BrokersPage() {
  const user = await requireLinkedMember("/brokers");
  const result = await getBrokerLinks(user.id);
  return <BrokersView result={result} />;
}
