import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The one container style: surface ground, hairline, sharp radius. Never nest panels. */
export function Panel({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn("rounded-lg border border-line bg-surface", className)}
      {...props}
    />
  );
}

type PanelHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** One control at most, aligned to the title's baseline. */
  action?: ReactNode;
  className?: string;
};

export function PanelHeader({
  title,
  description,
  action,
  className,
}: PanelHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-wrap items-start justify-between gap-x-6 gap-y-3 border-b border-line px-6 py-5",
        className,
      )}
    >
      <div className="grid min-w-0 gap-1">
        <h2 className="text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">
          {title}
        </h2>
        {description ? (
          <p className="max-w-[62ch] text-sm text-muted">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}

export function PanelBody({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("px-6 py-5", className)} {...props} />;
}

/** Label/value rows in the manner of a spec sheet: label left, value right. */
export function DetailList({ className, ...props }: ComponentProps<"dl">) {
  return <dl className={cn("divide-y divide-line", className)} {...props} />;
}

type DetailRowProps = {
  label: ReactNode;
  children: ReactNode;
  className?: string;
};

export function DetailRow({ label, children, className }: DetailRowProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6",
        className,
      )}
    >
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="min-w-0 text-base text-ink">{children}</dd>
    </div>
  );
}
