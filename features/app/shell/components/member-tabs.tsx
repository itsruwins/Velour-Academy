"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/brokers", label: "Brokers" },
  { href: "/library", label: "Library" },
  { href: "/premium", label: "Premium" },
  { href: "/settings", label: "Settings" },
] as const;

const ADMIN = { href: "/admin", label: "Admin" } as const;

type MemberTabsProps = {
  admin?: boolean;
  /** inline: beside the wordmark, like the landing's section links (md up). row: its own scrolling row (phones). */
  variant?: "inline" | "row";
  className?: string;
};

/** The member area's sections. */
export function MemberTabs({
  admin = false,
  variant = "row",
  className,
}: MemberTabsProps) {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const tabs = admin ? [...SECTIONS, ADMIN] : SECTIONS;

  // Keep the current tab in view when the phone row is scrolled (Settings, Admin).
  useEffect(() => {
    if (variant !== "row") return;
    listRef.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [pathname, variant]);

  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  if (variant === "inline") {
    return (
      <nav aria-label="Member sections" className={className}>
        <ul className="flex items-center gap-1">
          {tabs.map((tab) => (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={isCurrent(tab.href) ? "page" : undefined}
                className="relative flex h-9 items-center rounded-md px-3 text-sm font-medium text-ink-2 transition-colors duration-150 ease-out-expo hover:text-ink aria-[current=page]:text-ink after:absolute after:inset-x-3 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-transparent aria-[current=page]:after:bg-ink"
              >
                {tab.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    // Each tab carries 8px of side padding so its focus ring has room; the row is
    // pulled out by the same 8px so the labels still sit on the column edge.
    <div className={cn("relative -mx-4", className)}>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-line"
      />
      <nav
        aria-label="Member sections"
        className="relative scroll-px-2 overflow-x-auto px-2 [scrollbar-width:none]"
      >
        <ul ref={listRef} className="flex gap-2">
          {tabs.map((tab) => (
            <li key={tab.href} className="shrink-0">
              <Link
                href={tab.href}
                aria-current={isCurrent(tab.href) ? "page" : undefined}
                className="relative flex h-12 items-center rounded-md px-2 text-sm font-medium whitespace-nowrap text-muted transition-colors duration-150 ease-out-expo after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-transparent after:transition-colors after:duration-150 focus-visible:outline-offset-[-2px] hover:text-ink aria-[current=page]:text-ink aria-[current=page]:after:bg-ink"
              >
                {tab.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
