import {
  BROKER_ORDER,
  type BrokerId,
  type BrokerLinks,
} from "@/features/app/brokers/model";

export { brokerName } from "@/features/app/brokers/model";

/** The one broker line the dashboard shows. */
export type BrokerSummary = {
  broker: BrokerId;
  state: "linked" | "paused" | "removed";
};

export type MembershipStatus =
  | {
      ok: true;
      broker: BrokerSummary | null;
      premium: "active" | "revoked" | null;
    }
  | { ok: false };

const STATE_ORDER = ["linked", "paused", "removed"] as const;

/** The link that says most about access: linked beats paused, paused beats removed. */
export function primaryBrokerLink(
  links: Extract<BrokerLinks, { ok: true }>["links"],
): BrokerSummary | null {
  for (const state of STATE_ORDER) {
    const broker = BROKER_ORDER.find((b) => links[b].state === state);
    if (broker) return { broker, state };
  }
  return null;
}
