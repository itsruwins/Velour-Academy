import {
  BROKER_ORDER,
  type BrokerId,
  type BrokerLink,
} from "@/features/app/brokers/model";

export type MembershipStatus =
  | {
      ok: true;
      links: Record<BrokerId, BrokerLink>;
      premium: "active" | "revoked" | null;
    }
  | { ok: false };

/** The broker account that says most about access: the first linked one, else none. */
export function primaryLinked(links: Record<BrokerId, BrokerLink>) {
  for (const broker of BROKER_ORDER) {
    const link = links[broker];
    if (link.state === "linked") return { broker, link };
  }
  return null;
}
