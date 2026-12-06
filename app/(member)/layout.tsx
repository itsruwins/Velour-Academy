import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MemberShell } from "@/features/app/shell/components/member-shell";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function MemberLayout({ children }: { children: ReactNode }) {
  return <MemberShell>{children}</MemberShell>;
}
