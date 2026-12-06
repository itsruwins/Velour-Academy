// Errante and FPG UIDs are numbers (bigint in the database). 18 digits stays
// inside bigint, so a valid-looking UID can never overflow the cast.
const UID_PATTERN = /^\d{1,18}$/;
export const ACCOUNT_NAME_MAX = 100;

// Control characters and bidi overrides that can make text render as something else.
const HIDDEN_CHARACTERS = /[\p{Cc}‪-‮⁦-⁩]/u;

type Result = { ok: true; value: string } | { ok: false; message: string };

/** Runs on the server; the input's own attributes are only a convenience. */
export function parseBrokerUid(input: unknown, brokerName: string): Result {
  if (typeof input !== "string") {
    return { ok: false, message: `Enter your ${brokerName} UID.` };
  }
  // People paste UIDs with spaces; the number is what counts.
  const value = input.replace(/\s+/g, "");
  if (!value) return { ok: false, message: `Enter your ${brokerName} UID.` };
  if (!UID_PATTERN.test(value)) {
    return {
      ok: false,
      message: `Your ${brokerName} UID is numbers only, up to 18 digits.`,
    };
  }
  return { ok: true, value };
}

export function parseAccountName(input: unknown, brokerName: string): Result {
  if (typeof input !== "string") {
    return {
      ok: false,
      message: `Enter the name on your ${brokerName} account.`,
    };
  }
  const value = input.trim().replace(/\s+/g, " ");
  if (!value) {
    return {
      ok: false,
      message: `Enter the name on your ${brokerName} account.`,
    };
  }
  if (HIDDEN_CHARACTERS.test(value)) {
    return { ok: false, message: "Use letters, spaces and punctuation only." };
  }
  if ([...value].length > ACCOUNT_NAME_MAX) {
    return {
      ok: false,
      message: `Use ${ACCOUNT_NAME_MAX} characters or fewer.`,
    };
  }
  return { ok: true, value };
}
