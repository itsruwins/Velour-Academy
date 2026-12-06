import Link from "next/link";
import type { ReactNode } from "react";
import type { CurrentUser } from "@/features/shared/auth/model";
import { Mascot } from "@/features/shared/brand/components/mascot";
import { Badge } from "@/features/shared/ui/badge";
import { buttonVariants } from "@/features/shared/ui/button";
import { StateNotice } from "@/features/shared/ui/state-notice";
import { brokerName, type MembershipStatus } from "../model";

type DashboardViewProps = { user: CurrentUser; status: MembershipStatus };

export function DashboardView({ user, status }: DashboardViewProps) {
  return (
    <div className="grid gap-10 sm:gap-12">
      <div className="flex items-center gap-5">
        <Mascot size={64} blink className="shrink-0" />
        <div className="min-w-0">
          <h1 className="font-display text-display-sm break-words text-balance sm:text-display-md">
            Hello, {user.displayName}
          </h1>
          <p className="mt-2 text-ink-2">Where your membership stands today.</p>
        </div>
      </div>

      {status.ok ? (
        <StatusLedger status={status} />
      ) : (
        <StateNotice
          kind="error"
          title="Your membership status couldn’t be loaded"
          actions={
            <Link
              href="/dashboard"
              className={buttonVariants({ variant: "secondary", size: "sm" })}
            >
              Try again
            </Link>
          }
        >
          Velour couldn&rsquo;t reach its database. Wait a moment, then try
          again.
        </StateNotice>
      )}
    </div>
  );
}

function StatusLedger({
  status,
}: {
  status: Extract<MembershipStatus, { ok: true }>;
}) {
  const { broker, premium } = status;

  return (
    <ul
      aria-label="Membership status"
      className="grid border-y border-line sm:grid-cols-[10rem_minmax(0,1fr)_auto_auto] sm:gap-x-6"
    >
      {broker === null ? (
        <StatusRow
          label="Broker account"
          badge={<Badge tone="dither">Not linked</Badge>}
          action={<RowAction href="/brokers">View</RowAction>}
        >
          No broker account linked yet.
        </StatusRow>
      ) : broker.status === "active" ? (
        <StatusRow
          label="Broker account"
          badge={<Badge tone="solid">Linked</Badge>}
          action={<RowAction href="/brokers">View</RowAction>}
        >
          Your {brokerName(broker.broker)} account is linked.
        </StatusRow>
      ) : broker.status === "pending" ? (
        <StatusRow
          label="Broker account"
          badge={<Badge tone="dither">Checking</Badge>}
          action={<RowAction href="/brokers">View</RowAction>}
        >
          The Velour team is checking your {brokerName(broker.broker)} account.
        </StatusRow>
      ) : (
        <StatusRow
          label="Broker account"
          badge={<Badge tone="outline">Removed</Badge>}
          action={<RowAction href="/brokers">Link account</RowAction>}
        >
          Your {brokerName(broker.broker)} link was removed. Link another
          account to continue.
        </StatusRow>
      )}

      {/* Free-library eligibility is still an open decision (docs/claude.md), so this row takes no side. */}
      <StatusRow
        label="Library"
        badge={<Badge tone="dither">Not open yet</Badge>}
      >
        Lessons, guides and notes open here in a later update.
      </StatusRow>

      {premium === "active" ? (
        <StatusRow label="Premium" badge={<Badge tone="solid">Active</Badge>}>
          Premium materials are yours. Nothing to renew.
        </StatusRow>
      ) : (
        <StatusRow
          label="Premium"
          badge={<Badge tone="outline">Not active</Badge>}
          action={<RowAction href="/premium">View</RowAction>}
        >
          Deeper materials for a one-time payment.
        </StatusRow>
      )}
    </ul>
  );
}

type StatusRowProps = {
  label: string;
  badge: ReactNode;
  action?: ReactNode;
  children: ReactNode;
};

/**
 * One line of the ledger. From sm up the rows share one grid (subgrid), so labels,
 * badges and actions line up; on phones each row stacks label, sentence, then
 * badge and action side by side.
 */
function StatusRow({ label, badge, action, children }: StatusRowProps) {
  return (
    <li className="grid gap-2 border-b border-line py-5 last:border-b-0 sm:col-span-4 sm:grid-cols-subgrid sm:items-center sm:gap-y-0">
      <span className="text-sm text-muted">{label}</span>
      <p className="text-base text-ink">{children}</p>
      <div className="mt-1 flex items-center justify-between gap-3 sm:contents">
        <span className="sm:justify-self-start">{badge}</span>
        <span className="sm:flex sm:min-h-9 sm:items-center sm:justify-self-end">
          {action}
        </span>
      </div>
    </li>
  );
}

// Actions say "View" while Brokers and Premium aren't open; restore "Link account" and
// "See premium" when Phases 6 and 8 ship those pages.
function RowAction({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={buttonVariants({ variant: "secondary", size: "sm" })}
    >
      {children}
    </Link>
  );
}
