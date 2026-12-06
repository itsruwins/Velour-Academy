/** Broker IDs as stored in broker_accounts.broker, with the names members know. */
const BROKER_NAMES: Record<string, string> = {
  bitunix: "Bitunix",
  errante: "Errante",
  fpg: "FPG",
};

export function brokerName(broker: string) {
  return BROKER_NAMES[broker] ?? broker;
}

export type BrokerLink = {
  broker: string;
  status: "active" | "pending" | "revoked";
};

export type MembershipStatus =
  | {
      ok: true;
      broker: BrokerLink | null;
      premium: "active" | "revoked" | null;
    }
  | { ok: false };

const BROKER_ORDER = ["active", "pending", "revoked"] as const;

/** The link that says most about access: an active one beats pending, pending beats revoked. */
export function primaryBrokerLink(
  rows: { broker: string; status: string }[],
): BrokerLink | null {
  for (const status of BROKER_ORDER) {
    const row = rows.find((r) => r.status === status);
    if (row) return { broker: row.broker, status };
  }
  return null;
}
