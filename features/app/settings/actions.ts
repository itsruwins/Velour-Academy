"use server";

import { refresh } from "next/cache";
import { getCurrentUser } from "@/features/shared/auth/data";
import { createClient } from "@/lib/supabase/server";
import type { DisplayNameState } from "./model";
import { parseDisplayName } from "./validation";

/**
 * Saves the member's display name. Checks the session itself (a Server Action is
 * a public endpoint) and writes through RLS, which only lets an active member
 * change display_name on their own row.
 */
export async function updateDisplayName(
  _previous: DisplayNameState,
  formData: FormData,
): Promise<DisplayNameState> {
  const raw = String(formData.get("displayName") ?? "");
  const user = await getCurrentUser();
  if (!user || user.status !== "active") {
    return { status: "signed-out", value: raw };
  }

  const parsed = parseDisplayName(raw);
  if (!parsed.ok)
    return { status: "invalid", value: raw, message: parsed.message };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .update({ display_name: parsed.value })
    .eq("id", user.id)
    .select("display_name")
    .maybeSingle();

  if (error || !data) {
    return {
      status: "error",
      value: raw,
      message: "Your display name wasn’t saved. Try again in a moment.",
    };
  }

  refresh();
  return { status: "saved", value: parsed.value };
}
