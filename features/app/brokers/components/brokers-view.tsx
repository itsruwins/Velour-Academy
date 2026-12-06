import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/features/shared/ui/badge";
import { buttonVariants } from "@/features/shared/ui/button";
import { PageHeading } from "@/features/shared/ui/page-heading";
import { DetailList, DetailRow } from "@/features/shared/ui/panel";
import { StateNotice } from "@/features/shared/ui/state-notice";
import {
  BROKER_NAMES,
  BROKER_ORDER,
  maskUid,
  type BrokerId,
  type BrokerLink,
  type BrokerLinks,
} from "../model";
import { BrokerLinkForm } from "./broker-link-form";

// Velour's members are in the Philippines.
const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "Asia/Manila",
});

const HOW_CHECKED: Record<BrokerId, string> = {
  bitunix:
    "Checked with Bitunix’s official API, to confirm the account is under Velour.",
  errante:
    "Checked against Velour’s Errante referral list, by UID and account name.",
  fpg: "Checked against Velour’s FPG referral list, by UID and account name.",
};

export function BrokersView({ result }: { result: BrokerLinks }) {
  return (
    <div className="grid gap-10 sm:gap-12">
      <PageHeading title="Brokers">
        Link the account you opened through Velour. Each broker is checked its
        own way, and one check counts for both the website and Discord.
      </PageHeading>

      {result.ok ? (
        <div className="border-t border-line">
          {BROKER_ORDER.map((broker) => (
            <BrokerSection
              key={broker}
              broker={broker}
              link={result.links[broker]}
            />
          ))}
        </div>
      ) : (
        <StateNotice
          kind="error"
          title="Your broker accounts couldn’t be loaded"
          actions={
            <Link
              href="/brokers"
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

/** One broker: name on the left from sm up, then how it's checked, its status, and the form or the link. */
function BrokerSection({
  broker,
  link,
}: {
  broker: BrokerId;
  link: BrokerLink;
}) {
  const titleId = `${broker}-title`;
  return (
    <section
      aria-labelledby={titleId}
      className="grid gap-5 border-b border-line py-8 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6"
    >
      <h2 id={titleId} className="text-xl font-semibold">
        {BROKER_NAMES[broker]}
      </h2>
      <div className="grid gap-5">
        <div className="grid gap-3">
          <StatusBadge broker={broker} link={link} />
          <p className="max-w-[52ch] text-ink-2">{HOW_CHECKED[broker]}</p>
        </div>
        <BrokerBody broker={broker} link={link} />
      </div>
    </section>
  );
}

function StatusBadge({ broker, link }: { broker: BrokerId; link: BrokerLink }) {
  let badge: ReactNode;
  if (link.state === "linked") badge = <Badge tone="solid">Linked</Badge>;
  else if (link.state === "paused")
    badge = <Badge tone="outline">Paused</Badge>;
  else if (link.state === "removed")
    badge = <Badge tone="outline">Removed</Badge>;
  else if (broker === "bitunix")
    badge = <Badge tone="dither">Not open yet</Badge>;
  else badge = <Badge tone="dither">Not linked</Badge>;
  return <span className="justify-self-start">{badge}</span>;
}

function BrokerBody({ broker, link }: { broker: BrokerId; link: BrokerLink }) {
  const name = BROKER_NAMES[broker];

  if (link.state === "linked") {
    return (
      <DetailList className="border-y border-line">
        <DetailRow label="UID">
          <span className="font-mono tabular-nums">{maskUid(link.uid)}</span>
        </DetailRow>
        {link.accountName ? (
          <DetailRow label="Account name">{link.accountName}</DetailRow>
        ) : null}
        {link.linkedAt ? (
          <DetailRow label="Verified">
            <time dateTime={link.linkedAt} className="tabular-nums">
              {dateFormat.format(new Date(link.linkedAt))}
            </time>
          </DetailRow>
        ) : null}
        <DetailRow label="Verified through">
          {link.source === "discord"
            ? "The Velour Discord bot"
            : "This website"}
        </DetailRow>
      </DetailList>
    );
  }

  if (broker === "bitunix") {
    return (
      <p className="max-w-[52ch] text-ink-2">
        Bitunix linking opens once that check is connected. Your dashboard will
        show it here when it does.
      </p>
    );
  }

  return (
    <div className="grid gap-5">
      {link.state === "paused" ? (
        <p className="max-w-[52ch] text-ink">
          Your {name} link (UID ending {link.uid.slice(-4)}) is paused because
          your Discord role was removed, usually after a stretch without
          trading. Verify again once your account is active.
        </p>
      ) : null}
      {link.state === "removed" ? (
        <p className="max-w-[52ch] text-ink">
          The Velour team removed your {name} link (UID ending{" "}
          {link.uid.slice(-4)}). Link another account, or contact the team on
          Discord.
        </p>
      ) : null}
      <BrokerLinkForm broker={broker} />
    </div>
  );
}
