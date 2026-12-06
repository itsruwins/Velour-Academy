export const DISPLAY_NAME_MIN = 2;
export const DISPLAY_NAME_MAX = 32;

// Control characters and the bidi overrides that can make a name render as something else.
const HIDDEN_CHARACTERS = /[\p{Cc}‪-‮⁦-⁩]/u;

export type DisplayNameResult =
  { ok: true; value: string } | { ok: false; message: string };

/** Runs on the server; the input's own attributes are only a convenience. */
export function parseDisplayName(input: unknown): DisplayNameResult {
  if (typeof input !== "string")
    return { ok: false, message: "Enter a display name." };
  const value = input.trim().replace(/\s+/g, " ");
  const length = [...value].length;

  if (length === 0) return { ok: false, message: "Enter a display name." };
  if (HIDDEN_CHARACTERS.test(value)) {
    return {
      ok: false,
      message: "Use letters, numbers, spaces and emoji only.",
    };
  }
  if (length < DISPLAY_NAME_MIN) {
    return {
      ok: false,
      message: `Use at least ${DISPLAY_NAME_MIN} characters.`,
    };
  }
  if (length > DISPLAY_NAME_MAX) {
    return {
      ok: false,
      message: `Use ${DISPLAY_NAME_MAX} characters or fewer.`,
    };
  }
  return { ok: true, value };
}
