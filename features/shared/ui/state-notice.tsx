import {
  CircleCheck,
  Inbox,
  LockKeyhole,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Dither } from "./dither";

type Kind = "empty" | "locked" | "error" | "success";

const icons: Record<Kind, LucideIcon> = {
  empty: Inbox,
  locked: LockKeyhole,
  error: TriangleAlert,
  success: CircleCheck,
};

type StateNoticeProps = {
  kind: Kind;
  title: ReactNode;
  /** What happened and what to do next, in one or two sentences. */
  children?: ReactNode;
  /** Up to two controls; the first is the way forward. */
  actions?: ReactNode;
  /** Announce it when it appears after an action (form result, failed load). */
  live?: boolean;
  className?: string;
};

/**
 * The empty, locked, error and success states. In the black-and-white draft the
 * kind is carried by its icon and its title, never by color alone.
 */
export function StateNotice({
  kind,
  title,
  children,
  actions,
  live = false,
  className,
}: StateNoticeProps) {
  const Icon = icons[kind];
  const role = live ? (kind === "error" ? "alert" : "status") : undefined;

  return (
    <div
      role={role}
      className={cn("flex flex-col items-start gap-4 py-2", className)}
    >
      <span
        className={cn(
          "relative isolate grid size-10 place-items-center overflow-hidden rounded-md border",
          kind === "error"
            ? "border-ink bg-surface"
            : "border-line-strong bg-surface",
        )}
      >
        {kind === "locked" ? (
          <Dither level={4} className="absolute inset-0 -z-10 text-ink/30" />
        ) : null}
        <Icon
          aria-hidden="true"
          className="size-5 text-ink"
          strokeWidth={1.75}
        />
      </span>
      <div className="grid max-w-[52ch] gap-1.5">
        <p className="text-base font-semibold text-ink">{title}</p>
        {children ? (
          <div className="text-base text-ink-2">{children}</div>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </div>
  );
}
