import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The landing's label-and-rows pattern for pages inside the app: a hairline
 * rule, the heading in the left column (display face), the content on the
 * right. Stacks below lg.
 */
export function LedgerItem({
  id,
  title,
  aside,
  children,
  className,
}: {
  id: string;
  title: ReactNode;
  /** A short line under the heading, for what the section is about. */
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className={cn(
        "grid gap-6 border-t border-line py-12 sm:py-16 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-12",
        className,
      )}
    >
      <div className="grid content-start gap-3">
        <h2
          id={`${id}-title`}
          className="font-display text-display-sm text-balance"
        >
          {title}
        </h2>
        {aside ? <p className="max-w-[32ch] text-ink-2">{aside}</p> : null}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
