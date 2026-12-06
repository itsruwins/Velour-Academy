/** Broker IDs as stored in broker_accounts.broker. */
export type BrokerId = "bitunix" | "errante" | "fpg";

/** Brokers a member can link on the website today. Bitunix waits for its official API. */
export type LinkableBroker = "errante" | "fpg";

export const BROKER_ORDER: BrokerId[] = ["bitunix", "errante", "fpg"];

export const BROKER_NAMES: Record<BrokerId, string> = {
  bitunix: "Bitunix",
  errante: "Errante",
  fpg: "FPG",
};

export function brokerName(broker: string) {
  return BROKER_NAMES[broker as BrokerId] ?? broker;
}

/**
 * One broker as the member sees it.
 * - linked: an active website link, or an active link made through the Discord bot.
 * - paused: the link exists but the Discord bot removed the role (for example,
 *   no trading in 30 days); the member can verify again.
 * - removed: the Velour team revoked the website link.
 * - none: nothing linked yet.
 */
export type BrokerLink =
  | {
      state: "linked";
      uid: string;
      accountName: string | null;
      linkedAt: string | null;
      source: "website" | "discord";
    }
  | { state: "paused"; uid: string }
  | { state: "removed"; uid: string }
  | { state: "none" };

/** True when at least one broker account is verified and holding its role. */
export function hasLinkedBroker(links: Record<BrokerId, BrokerLink>) {
  return BROKER_ORDER.some((broker) => links[broker].state === "linked");
}

/** Failed checks a member gets per hour on the link screen; the last one signs them out. */
export const GATE_FAILED_TRIES = 3;

/** audit_logs action written for every failed broker check. */
export const LINK_FAILED_ACTION = "BROKER_LINK_FAILED";

export type BrokerLinks =
  { ok: true; links: Record<BrokerId, BrokerLink> } | { ok: false };

/** What a member typed, sent back so the form keeps it after a failed try. */
export type LinkFormValues = { uid: string; accountName: string };

export type LinkFormState =
  | { status: "idle" }
  | { status: "linked"; already: boolean }
  | {
      status: "invalid";
      field: "uid" | "accountName";
      message: string;
      values: LinkFormValues;
    }
  // The broker check ran and said no; the message says why without naming anyone else.
  | {
      status: "rejected";
      message: string;
      values: LinkFormValues;
      /** Only on the link screen: tries left before the member is signed out. */
      triesLeft?: number;
    }
  | { status: "error"; message: string; values: LinkFormValues }
  | { status: "signed-out"; values: LinkFormValues };

/** Statuses link_errante_uid and link_fpg_uid return (see the database functions). */
export type LinkResult =
  | { status: "ok" | "already_linked"; uid: string; accountName: string | null }
  | { status: "not_found" }
  | { status: "uid_taken" }
  | { status: "discord_taken"; linkedUid: string | null }
  | { status: "ineligible"; reason: "zero_balance" | "inactive_30d" | null }
  | { status: "unknown" };

const text = (value: unknown) =>
  typeof value === "string" && value.trim() ? value.trim() : null;
const id = (value: unknown) =>
  typeof value === "number" || typeof value === "string" ? String(value) : null;

/** Reads the jsonb the linking functions return, defensively: anything unexpected is "unknown". */
export function parseLinkResult(data: unknown): LinkResult {
  if (!data || typeof data !== "object") return { status: "unknown" };
  const row = data as Record<string, unknown>;

  switch (row.status) {
    case "ok":
    case "already_linked": {
      const uid = id(row.uid);
      if (!uid) return { status: "unknown" };
      const name = [text(row.first_name), text(row.last_name)]
        .filter(Boolean)
        .join(" ");
      return { status: row.status, uid, accountName: name || null };
    }
    case "not_found":
    case "uid_taken":
      return { status: row.status };
    case "discord_taken":
      return { status: "discord_taken", linkedUid: id(row.linked_uid) };
    case "ineligible":
      return {
        status: "ineligible",
        reason:
          row.reason === "zero_balance" || row.reason === "inactive_30d"
            ? row.reason
            : null,
      };
    default:
      return { status: "unknown" };
  }
}

export type LinkSuccess = Extract<
  LinkResult,
  { status: "ok" | "already_linked" }
>;

export function isLinkSuccess(result: LinkResult): result is LinkSuccess {
  return result.status === "ok" || result.status === "already_linked";
}

/** The last four digits only, so a page never shows a whole account number it doesn't need to. */
export function maskUid(uid: string) {
  return uid.length <= 4 ? uid : `••${uid.slice(-4)}`;
}

/** What a member reads when a check says no. Never says who holds an account. */
export function rejectionMessage(
  broker: LinkableBroker,
  result: Exclude<LinkResult, LinkSuccess>,
): string {
  const name = BROKER_NAMES[broker];
  switch (result.status) {
    case "not_found":
      return `We couldn’t verify that ${name} account. Check that the UID and name match your ${name} account exactly, and that you opened it through Velour’s referral link with a qualifying first deposit.`;
    case "uid_taken":
      return `This ${name} account is already linked to another Velour member. If it’s yours, contact the Velour team on Discord.`;
    case "discord_taken":
      return `Your Discord account is already linked to a different ${name} account${result.linkedUid ? ` (UID ending ${result.linkedUid.slice(-4)})` : ""}. Contact the Velour team on Discord to change it.`;
    case "ineligible":
      return result.reason === "zero_balance"
        ? `Your ${name} account has no balance right now. Deposit, then verify again.`
        : `Your ${name} account hasn’t traded recently. Trade again, then verify again.`;
    case "unknown":
      return `The ${name} check gave an answer Velour didn’t expect. Try again in a moment.`;
  }
}
