import Link from "next/link";
import type { ReactNode } from "react";
import {
  BROKER_NAMES,
  BROKER_ORDER,
  type BrokerId,
  type BrokerLink,
} from "@/features/app/brokers/model";
import type { CurrentUser } from "@/features/shared/auth/model";
import { Badge } from "@/features/shared/ui/badge";
import { buttonVariants } from "@/features/shared/ui/button";
import { LedgerItem } from "@/features/shared/ui/ledger";
import { StateNotice } from "@/features/shared/ui/state-notice";
import { primaryLinked, type MembershipStatus } from "../model";
import { MembershipSheet } from "./membership-sheet";

type DashboardViewProps = { user: CurrentUser; status: MembershipStatus };

export function DashboardView({ user, status }: DashboardViewProps) {
  const handle = user.discordUsername
    ? `@${user.discordUsername}`
    : user.displayName;

  if (!status.ok) {
    return (
      <div className="grid gap-10">
        <Greeting name={user.displayName} />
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
      </div>
    );
  }

  const linked = primaryLinked(status.links);
  const premium = status.premium === "active";

  return (
    <div>
      <section
        aria-label="Overview"
        className="grid gap-20 pb-16 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:gap-16"
      >
        <div>
          <Greeting name={user.displayName} />
          <p className="mt-6 max-w-[34rem] text-lg text-ink-2 sm:text-xl">
            {linked
              ? `Your ${BROKER_NAMES[linked.broker]} account is verified, so you’re in. The library opens here soon.`
              : "You’re signed in as a Velour admin. Members see their verified broker account here."}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/brokers"
              className={buttonVariants({ variant: "secondary" })}
            >
              Manage brokers
            </Link>
          </div>
        </div>
        <MembershipSheet
          handle={handle}
          memberSince={user.memberSince}
          linked={linked}
          premium={premium}
          className="mx-auto w-full max-w-[30rem] lg:mx-0 lg:rotate-[1.5deg]"
        />
      </section>

      <LedgerItem
        id="your-brokers"
        title="Your brokers"
        aside="One account per broker, checked when you link it."
      >
        <Rows>
          {BROKER_ORDER.map((broker) => (
            <BrokerRow
              key={broker}
              broker={broker}
              link={status.links[broker]}
            />
          ))}
        </Rows>
      </LedgerItem>

      <LedgerItem
        id="next-up"
        title="Next up"
        aside="What opens next in your membership."
      >
        <Rows>
          {/* Free-library eligibility is decided before Phase 7; this row takes no side yet. */}
          <Row
            title="Library"
            badge={<Badge tone="dither">Not open yet</Badge>}
          >
            Lessons, guides, cheat sheets and notes open here in a later update.
          </Row>
          <Row
            title="Premium"
            badge={
              premium ? (
                <Badge tone="solid">Active</Badge>
              ) : (
                <Badge tone="outline">Not active</Badge>
              )
            }
            action={
              premium ? undefined : <RowLink href="/premium">View</RowLink>
            }
          >
            {premium
              ? "Premium materials are yours. Nothing to renew."
              : "Deeper materials for a one-time payment."}
          </Row>
        </Rows>
      </LedgerItem>
    </div>
  );
}

function Greeting({ name }: { name: string }) {
  return (
    <h1 className="font-display text-display-lg break-words text-balance sm:text-display-xl">
      Welcome back, {name}.
    </h1>
  );
}

function BrokerRow({ broker, link }: { broker: BrokerId; link: BrokerLink }) {
  const name = BROKER_NAMES[broker];
  if (link.state === "linked") {
    return (
      <Row
        title={name}
        badge={<Badge tone="solid">Linked</Badge>}
        action={<RowLink href="/brokers">View</RowLink>}
      >
        UID ending{" "}
        <span className="font-mono tabular-nums">{link.uid.slice(-4)}</span>,{" "}
        {link.source === "discord"
          ? "verified through the Discord bot."
          : "verified on this website."}
      </Row>
    );
  }
  if (link.state === "paused") {
    return (
      <Row
        title={name}
        badge={<Badge tone="outline">Paused</Badge>}
        action={<RowLink href="/brokers">Verify again</RowLink>}
      >
        Your Discord role was removed. Verify again once the account is active.
      </Row>
    );
  }
  if (link.state === "removed") {
    return (
      <Row
        title={name}
        badge={<Badge tone="outline">Removed</Badge>}
        action={<RowLink href="/brokers">Link account</RowLink>}
      >
        The Velour team removed this link.
      </Row>
    );
  }
  if (broker === "bitunix") {
    return (
      <Row title={name} badge={<Badge tone="dither">Not open yet</Badge>}>
        Opens once Bitunix&rsquo;s official check is connected.
      </Row>
    );
  }
  return (
    <Row
      title={name}
      badge={<Badge tone="dither">Not linked</Badge>}
      action={<RowLink href="/brokers">Link account</RowLink>}
    >
      Have {broker === "fpg" ? "an" : "a"} {name} account from Velour&rsquo;s
      link? Add it too.
    </Row>
  );
}

function Rows({ children }: { children: ReactNode }) {
  return (
    <ul className="grid border-y border-line sm:grid-cols-[7rem_minmax(0,1fr)_7rem_8rem] sm:gap-x-6">
      {children}
    </ul>
  );
}

/**
 * One ruled row. From sm up the rows share one grid (subgrid), so names,
 * sentences, badges and actions line up; on phones they stack.
 */
function Row({
  title,
  badge,
  action,
  children,
}: {
  title: string;
  badge: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-2 border-b border-line py-5 last:border-b-0 sm:col-span-4 sm:grid-cols-subgrid sm:items-center sm:gap-y-0">
      <span className="font-semibold">{title}</span>
      <p className="text-ink-2">{children}</p>
      <div className="mt-1 flex items-center justify-between gap-3 sm:contents">
        <span className="sm:justify-self-start">{badge}</span>
        <span className="sm:flex sm:min-h-9 sm:items-center sm:justify-self-end">
          {action}
        </span>
      </div>
    </li>
  );
}

function RowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={buttonVariants({ variant: "secondary", size: "sm" })}
    >
      {children}
    </Link>
  );
}
