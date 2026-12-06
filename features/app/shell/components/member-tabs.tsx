"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const SECTIONS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/brokers", label: "Brokers" },
  { href: "/library", label: "Library" },
  { href: "/premium", label: "Premium" },
  { href: "/settings", label: "Settings" },
] as const;

const ADMIN = { href: "/admin", label: "Admin" } as const;

/** The member area's sections as tabs. On phones the row scrolls inside itself. */
export function MemberTabs({ admin = false }: { admin?: boolean }) {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const tabs = admin ? [...SECTIONS, ADMIN] : SECTIONS;

  // Keep the current tab in view when the row is scrolled (Settings, Admin on phones).
  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [pathname]);

  return (
    // Each tab carries 8px of side padding so its focus ring has room; the row is
    // pulled out by the same 8px so the labels still sit on the column edge. The
    // rule is drawn outside the scroller, so it keeps the column's edges exactly.
    <div className="relative -mx-4 sm:mx-0">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-line"
      />
      <nav
        aria-label="Member sections"
        className="relative scroll-px-2 overflow-x-auto px-2 [scrollbar-width:none] sm:-mx-2 sm:scroll-px-0 sm:px-0"
      >
        <ul ref={listRef} className="flex gap-2 sm:gap-4">
          {tabs.map((tab) => {
            const current =
              pathname === tab.href || pathname.startsWith(`${tab.href}/`);
            return (
              <li key={tab.href} className="shrink-0">
                <Link
                  href={tab.href}
                  aria-current={current ? "page" : undefined}
                  className="relative flex h-12 items-center rounded-md px-2 text-sm font-medium whitespace-nowrap text-muted transition-colors duration-150 ease-out-expo after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-transparent after:transition-colors after:duration-150 focus-visible:outline-offset-[-2px] hover:text-ink aria-[current=page]:text-ink aria-[current=page]:after:bg-ink"
                >
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
