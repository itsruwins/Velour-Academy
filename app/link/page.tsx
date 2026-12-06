import type { Metadata } from "next";
import { LinkGateView } from "@/features/app/brokers/components/link-gate-view";

export const metadata: Metadata = {
  title: "Link your broker account",
  robots: { index: false },
};

export default function LinkPage() {
  return <LinkGateView />;
}
