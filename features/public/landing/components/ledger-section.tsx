import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type LedgerSectionProps = {
  id: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Every section below the fold: a hairline rule, the heading in the left
 * column (in the display serif), the content ruled into rows on the right.
 */
export function LedgerSection({
  id,
  title,
  children,
  className,
}: LedgerSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-6 px-4 sm:px-8", className)}
    >
      <div className="mx-auto grid max-w-6xl gap-8 border-t border-line py-20 sm:py-28 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-12">
        <h2
          id={`${id}-title`}
          className="font-display text-display-sm text-balance sm:text-display-md"
        >
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
