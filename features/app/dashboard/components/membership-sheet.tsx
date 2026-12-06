import type { ReactNode } from "react";
import {
  BROKER_NAMES,
  maskUid,
  type BrokerId,
  type BrokerLink,
} from "@/features/app/brokers/model";
import { Mascot } from "@/features/shared/brand/components/mascot";
import { graphSheet } from "@/features/shared/ui/graph-sheet";
import { cn } from "@/lib/utils";

const monthFormat = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "Asia/Manila",
});

type MembershipSheetProps = {
  handle: string;
  memberSince: string;
  linked: {
    broker: BrokerId;
    link: Extract<BrokerLink, { state: "linked" }>;
  } | null;
  premium: boolean;
  className?: string;
};

/**
 * The member's own study sheet: where their membership stands, on the landing's
 * graph paper, with the cat on the top edge. Handwriting is for the title and the
 * margin notes; the facts themselves stay in the text face so they read cleanly.
 */
export function MembershipSheet({
  handle,
  memberSince,
  linked,
  premium,
  className,
}: MembershipSheetProps) {
  return (
    <div className={cn("relative", className)}>
      <Mascot
        size={64}
        blink
        className="absolute -top-[3.75rem] right-8 sm:right-10"
      />
      <section
        aria-labelledby="membership-title"
        className={cn(graphSheet, "px-6 pt-6 pb-7 sm:px-8 sm:pt-7")}
      >
        <h2
          id="membership-title"
          className="font-hand text-hand-md leading-none sm:text-hand-lg"
        >
          Your membership
        </h2>
        <p className="mt-1 font-hand text-note-lg text-accent sm:text-note">
          member since {monthFormat.format(new Date(memberSince))}
        </p>

        <dl className="mt-6 divide-y divide-paper-line border-y border-paper-line">
          <SheetRow
            label="Broker"
            note={linked ? "verified" : undefined}
            value={
              linked ? (
                <>
                  {BROKER_NAMES[linked.broker]}{" "}
                  <span className="font-mono text-sm font-normal text-ink-2 tabular-nums">
                    {maskUid(linked.link.uid)}
                  </span>
                </>
              ) : (
                "None linked"
              )
            }
          />
          <SheetRow label="Library" value="Opens soon" />
          <SheetRow
            label="Premium"
            note={premium ? "yours" : undefined}
            value={premium ? "Active" : "Not active"}
          />
        </dl>

        <p className="mt-5 truncate font-hand text-note-lg text-ink-2 sm:text-note">
          {handle}
        </p>
      </section>
    </div>
  );
}

function SheetRow({
  label,
  value,
  note,
}: {
  label: string;
  value: ReactNode;
  /** A red handwritten tick and word beside a confirmed value. */
  note?: string;
}) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_auto] items-center gap-3 py-3.5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="truncate font-semibold">{value}</dd>
      <dd className="flex items-center gap-1 font-hand text-note-lg text-accent sm:text-note">
        {note ? (
          <>
            <svg
              viewBox="0 0 20 16"
              className="size-4 stroke-current"
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 9 C5 11 6 13 7.5 14 C10 9 13 5 18 2" />
            </svg>
            {note}
          </>
        ) : null}
      </dd>
    </div>
  );
}
