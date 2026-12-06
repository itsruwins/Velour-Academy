import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { SubmitButton } from "@/features/shared/auth/components/submit-button";
import { requireMember } from "@/features/shared/auth/data";
import { Mascot } from "@/features/shared/brand/components/mascot";
import { Wordmark } from "@/features/shared/brand/components/wordmark";
import { graphSheet } from "@/features/shared/ui/graph-sheet";
import { Skeleton } from "@/features/shared/ui/skeleton";
import { StateNotice } from "@/features/shared/ui/state-notice";
import { ThemeToggle } from "@/features/shared/ui/theme-toggle";
import { cn } from "@/lib/utils";
import { leaveLinkGate } from "../actions";
import { countRecentFailures, getBrokerLinks } from "../data";
import { LINK_GATE_PATH } from "../gate";
import { GATE_FAILED_TRIES, hasLinkedBroker } from "../model";
import { BrokerPicker } from "./broker-picker";

const STEPS = [
  "Pick the broker you opened through Velour’s IB link.",
  "Enter your UID and the name on that account.",
  "Velour checks its referral list, then lets you in.",
];

/**
 * The first screen after sign-in for anyone without a verified broker account
 * (admins skip it). Nothing else in the member area opens until a check passes.
 * Built like the landing hero: the promise on the left, a study sheet on the
 * right with the cat on top; here the sheet holds the form.
 */
export function LinkGateView() {
  return (
    <LinkGateLayout
      picker={
        <Suspense fallback={<PickerSkeleton />}>
          <GatePicker />
        </Suspense>
      }
      tries={
        <Suspense fallback={<TriesMeter left={null} />}>
          <GateTries />
        </Suspense>
      }
    />
  );
}

/** The screen itself; the member's brokers and tries arrive as slots. */
export function LinkGateLayout({
  picker,
  tries,
}: {
  picker: ReactNode;
  tries: ReactNode;
}) {
  return (
    <div className="min-h-dvh overflow-x-clip">
      <header className="px-4 sm:px-8">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 sm:h-18">
          <Link
            href="/"
            aria-label="Velour home"
            className="mr-auto rounded-sm"
          >
            <Wordmark />
          </Link>
          <ThemeToggle className="-mr-2" />
          <form action={leaveLinkGate}>
            <SubmitButton variant="secondary" size="sm">
              Not now, sign out
            </SubmitButton>
          </form>
        </div>
      </header>

      <main id="main" className="px-4 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 pt-10 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]">
          <div className="lg:col-start-1 lg:row-start-1">
            <h1 className="max-w-[12ch] font-display text-display-lg text-balance sm:text-display-xl">
              Link your broker account
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg text-ink-2 sm:text-xl">
              Velour is for traders who opened their account through
              Velour&rsquo;s IB link. Verify yours once and you&rsquo;re in, on
              the website and on Discord.
            </p>
          </div>

          <div className="relative mt-12 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-14">
            {/* The cat has climbed onto the sheet, as in the landing hero. */}
            <Mascot
              size={64}
              blink
              className="absolute -top-[3.75rem] right-8 sm:right-10"
            />
            <section
              aria-labelledby="verify-title"
              className={cn(graphSheet, "px-5 pt-6 pb-7 sm:px-8 sm:pt-7")}
            >
              <h2
                id="verify-title"
                className="font-hand text-hand-md leading-none sm:text-hand-lg"
              >
                Verify your account
              </h2>
              <p className="mt-1 mb-6 font-hand text-note-lg text-accent sm:text-note">
                one check counts on Discord too
              </p>
              {picker}
            </section>
          </div>

          <div className="grid content-start gap-10 lg:col-start-1 lg:row-start-2">
            <ol className="grid gap-5">
              {STEPS.map((step, index) => (
                <li
                  key={step}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl leading-none font-extrabold tabular-nums"
                  >
                    {index + 1}
                  </span>
                  <span className="max-w-[42ch] text-pretty text-ink-2">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            {tries}

            <StateNotice kind="locked" title="No account through Velour yet?">
              Open your Errante or FPG account through Velour&rsquo;s IB link
              first. The team shares the link on Discord.
            </StateNotice>
          </div>
        </div>
      </main>
    </div>
  );
}

async function GatePicker() {
  const user = await requireMember(LINK_GATE_PATH);
  // Admins and members who already passed don't belong here.
  if (user.role === "admin") redirect("/dashboard");
  const result = await getBrokerLinks(user.id);
  if (!result.ok) {
    return (
      <StateNotice
        kind="error"
        title="Your broker accounts couldn’t be loaded"
        actions={
          <Link
            href={LINK_GATE_PATH}
            className="font-medium underline underline-offset-4"
          >
            Try again
          </Link>
        }
      >
        Velour couldn&rsquo;t reach its database. Wait a moment, then try again.
      </StateNotice>
    );
  }
  if (hasLinkedBroker(result.links)) redirect("/dashboard");
  return <BrokerPicker links={result.links} returnTo={LINK_GATE_PATH} />;
}

async function GateTries() {
  const user = await requireMember(LINK_GATE_PATH);
  const failures = await countRecentFailures(user.id);
  return (
    <TriesMeter
      left={
        failures === null ? null : Math.max(0, GATE_FAILED_TRIES - failures)
      }
    />
  );
}

/** Three blocks, one per try: filled while unused, outlined once spent. */
export function TriesMeter({ left }: { left: number | null }) {
  return (
    <div className="flex items-center justify-between gap-6 border-y border-line py-5">
      <div className="grid gap-1">
        <p className="font-semibold">
          {left === null
            ? "Tries this hour"
            : `${left} of ${GATE_FAILED_TRIES} tries left this hour`}
        </p>
        <p className="text-sm text-muted">
          After the last failed try you&rsquo;re signed out.
        </p>
      </div>
      <div className="flex shrink-0 gap-1.5" aria-hidden="true">
        {Array.from({ length: GATE_FAILED_TRIES }, (_, i) => (
          <span
            key={i}
            className={cn(
              "size-4 rounded-[3px] border-2 border-ink",
              left !== null && i < left ? "bg-ink" : "bg-transparent",
              left === null && "border-line-strong",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function PickerSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Loading">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-32 rounded-lg" />
        ))}
      </div>
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-48" />
    </div>
  );
}
