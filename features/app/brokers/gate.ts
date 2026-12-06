import "server-only";

import { redirect } from "next/navigation";
import { requireMember } from "@/features/shared/auth/data";
import type { CurrentUser } from "@/features/shared/auth/model";
import { getBrokerLinks } from "./data";
import { hasLinkedBroker } from "./model";

/** Where members without a verified broker account are sent. */
export const LINK_GATE_PATH = "/link";

/**
 * For member pages: the member must be active (requireMember) and, unless they
 * are an admin, have a verified broker account. Anyone else goes to the link
 * screen first (decided 2026-12-07). When the links can't be read, the gate stays
 * shut: the link screen shows the error and a retry.
 */
export async function requireLinkedMember(
  returnTo: string,
): Promise<CurrentUser> {
  const user = await requireMember(returnTo);
  if (user.role === "admin") return user;
  const links = await getBrokerLinks(user.id);
  if (!links.ok || !hasLinkedBroker(links.links)) redirect(LINK_GATE_PATH);
  return user;
}
