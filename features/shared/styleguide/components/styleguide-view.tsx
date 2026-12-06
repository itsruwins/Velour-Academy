import { ArrowRight, BadgeCheck, Clock, LockKeyhole } from "lucide-react";
import type { ReactNode } from "react";
import { Mascot } from "@/features/shared/brand/components/mascot";
import { Wordmark } from "@/features/shared/brand/components/wordmark";
import { Badge } from "@/features/shared/ui/badge";
import { Button } from "@/features/shared/ui/button";
import {
  Dither,
  DitherRamp,
  type DitherLevel,
} from "@/features/shared/ui/dither";
import { describedBy, Field, Input } from "@/features/shared/ui/field";
import {
  DetailList,
  DetailRow,
  Panel,
  PanelBody,
  PanelHeader,
} from "@/features/shared/ui/panel";
import { PixelSpinner } from "@/features/shared/ui/pixel-spinner";
import { Skeleton } from "@/features/shared/ui/skeleton";
import { StateNotice } from "@/features/shared/ui/state-notice";

// Internal review page for the design foundation. Every value below is sample
// content for layout only; none of it is real member, broker or payment data.

const swatches = [
  ["canvas", "Page ground"],
  ["surface", "Panels, fields"],
  ["raised", "Hover, skeleton"],
  ["ink", "Text, primary"],
  ["ink-2", "Body secondary"],
  ["muted", "Labels, meta"],
  ["faint", "Placeholders, decoration"],
  ["line", "Hairlines"],
  ["line-strong", "Control borders"],
] as const;

const typeScale = [
  ["text-5xl font-semibold", "48 / semibold", "Link your broker"],
  ["text-4xl font-semibold", "40 / semibold", "Link your broker"],
  ["text-3xl font-semibold", "32 / semibold", "Learning library"],
  ["text-2xl font-semibold", "24 / semibold", "Account details"],
  [
    "text-lg",
    "18 / lead",
    "Sign in with Discord, then link the broker account you registered through Velour.",
  ],
  [
    "text-base",
    "16 / body",
    "Your UID is on the account page of your broker app. It is a number, usually 8 to 10 digits.",
  ],
  ["text-sm text-ink-2", "14 / secondary", "Last checked a few seconds ago"],
  ["text-xs font-medium text-muted", "13 / label", "Broker"],
] as const;

const pixelSizes = [64, 48, 32, 24, 16] as const;
const ditherLevels: DitherLevel[] = [2, 4, 6, 8, 10, 12, 14];

function Section({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-8 border-t border-line py-16 first:border-t-0 [&>*]:min-w-0">
      <div className="grid max-w-[62ch] gap-2">
        <h2 className="text-2xl font-semibold text-ink">{title}</h2>
        {note ? <p className="text-base text-ink-2">{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** Renders its children once on the light ground and once on the dark ground. */
function BothThemes({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {(["light", "dark"] as const).map((theme) => (
        <div
          key={theme}
          data-theme={theme}
          className="grid content-start gap-6 rounded-lg border border-line bg-canvas p-6 text-ink sm:p-8"
        >
          <p className="text-xs font-medium text-muted">
            {theme === "light" ? "Light" : "Dark"}
          </p>
          {children}
        </div>
      ))}
    </div>
  );
}

export function StyleguideView() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 py-8">
        <Wordmark />
        <Badge>Internal · design foundation</Badge>
      </header>

      <div className="grid gap-6 pb-8 pt-10 sm:grid-cols-[auto_1fr] sm:items-end sm:gap-10">
        <Mascot size={128} label="Velour cat" />
        <div className="grid gap-3">
          <h1 className="font-pixel text-pixel-lg uppercase sm:text-pixel-xl">
            Foundation
          </h1>
          <p className="max-w-[62ch] text-lg text-ink-2">
            Black-and-white draft of Velour&rsquo;s tokens and building blocks.
            Geist for reading, Geist Mono for data, Geist Pixel for the brand
            voice.
          </p>
        </div>
      </div>

      <Section
        title="Mascot and wordmark"
        note="Traced from the supplied logo on its 29 by 32 pixel grid. Sizes that are multiples of 32 keep every pixel square."
      >
        <BothThemes>
          <div className="flex flex-wrap items-end gap-8">
            {[16, 32, 64, 96].map((size) => (
              <div key={size} className="grid justify-items-start gap-2">
                <Mascot size={size} />
                <span className="font-mono text-xs text-muted tabular-nums">
                  {size}px
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-8">
            <Wordmark size="sm" />
            <Wordmark size="md" />
            <Wordmark size="lg" />
          </div>
        </BothThemes>
      </Section>

      <Section
        title="Color"
        note="Grayscale only in this draft. Every pair meets WCAG AA for its use."
      >
        <BothThemes>
          <ul className="grid grid-cols-3 gap-3">
            {swatches.map(([token, use]) => (
              <li key={token} className="grid gap-2">
                <span
                  className="h-14 rounded-md border border-line"
                  style={{ background: `var(--${token})` }}
                />
                <span className="grid">
                  <span className="font-mono text-xs text-ink">{token}</span>
                  <span className="text-xs text-muted">{use}</span>
                </span>
              </li>
            ))}
          </ul>
        </BothThemes>
      </Section>

      <Section
        title="Type"
        note="Tracking tightens as size grows. Reading text never drops below 16px."
      >
        <div className="grid gap-5">
          {typeScale.map(([cls, meta, sample]) => (
            <div
              key={meta}
              className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-xs text-muted">{meta}</span>
              <p className={`${cls} max-w-[62ch]`}>{sample}</p>
            </div>
          ))}
          <div className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-6">
            <span className="font-mono text-xs text-muted">16 / mono data</span>
            <p className="font-mono text-base tabular-nums">
              UID 40281977 · 2026-12-07 14:02
            </p>
          </div>
        </div>
        <div className="grid gap-4 border-t border-line pt-8">
          <p className="text-xs font-medium text-muted">
            Geist Pixel at whole-pixel sizes
          </p>
          {pixelSizes.map((size) => (
            <div
              key={size}
              className="flex flex-wrap items-baseline gap-x-6 gap-y-1"
            >
              <span className="w-12 shrink-0 font-mono text-xs text-muted tabular-nums">
                {size}
              </span>
              <span
                className="font-pixel uppercase leading-none"
                style={{ fontSize: size }}
              >
                Velour 0123
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Buttons"
        note="One filled action per view. Press feedback lands on pointer-down."
      >
        <BothThemes>
          <div className="flex flex-wrap items-center gap-3">
            <Button>
              Continue with Discord
              <ArrowRight aria-hidden="true" />
            </Button>
            <Button variant="secondary">View library</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Verify UID</Button>
            <Button size="sm" variant="secondary">
              Cancel
            </Button>
            <Button size="sm" variant="quiet">
              Skip for now
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button loading>Verify UID</Button>
            <Button variant="secondary" disabled>
              Disabled
            </Button>
            <Button variant="pending" disabled>
              Opens soon
            </Button>
            <span className="inline-flex items-center gap-2 text-sm text-ink-2">
              <PixelSpinner /> Checking with Bitunix
            </span>
          </div>
        </BothThemes>
      </Section>

      <Section
        title="Fields"
        note="48px controls, the label always visible above, errors under their own field after submit."
      >
        <BothThemes>
          <form className="grid gap-5" aria-label="Field examples">
            <Field
              id={`uid-ok`}
              label="Bitunix UID"
              hint="Find it under Account in the Bitunix app."
            >
              <Input
                id="uid-ok"
                inputMode="numeric"
                autoComplete="off"
                className="font-mono tabular-nums"
                placeholder="e.g. 40281977"
                aria-describedby={describedBy("uid-ok", "hint")}
              />
            </Field>
            <Field
              id="name-err"
              label="Account name"
              error="Enter the name exactly as it appears on your Errante account."
            >
              <Input
                id="name-err"
                defaultValue="j dela cruz"
                aria-invalid
                aria-describedby={describedBy("name-err", undefined, "error")}
              />
            </Field>
            <Field id="disabled" label="Discord username">
              <Input
                id="disabled"
                disabled
                defaultValue="Linked automatically"
              />
            </Field>
          </form>
        </BothThemes>
      </Section>

      <Section
        title="Status badges"
        note="Meaning carried by fill and icon: solid is confirmed, dither is waiting or locked, outline is neutral."
      >
        <BothThemes>
          <div className="flex flex-wrap gap-2">
            <Badge tone="solid">
              <BadgeCheck aria-hidden="true" /> Verified
            </Badge>
            <Badge tone="dither">
              <Clock aria-hidden="true" /> Pending
            </Badge>
            <Badge tone="dither">
              <LockKeyhole aria-hidden="true" /> Premium
            </Badge>
            <Badge>Free</Badge>
            <Badge>Draft</Badge>
          </div>
        </BothThemes>
      </Section>

      <Section
        title="Panel and detail rows"
        note="The one container. Label and value rows read like a spec sheet; panels never nest."
      >
        <BothThemes>
          <Panel>
            <PanelHeader
              title="Linked brokers"
              description="Sample layout. Real status appears only after the server confirms it."
              action={
                <Button size="sm" variant="secondary">
                  Link another
                </Button>
              }
            />
            <PanelBody className="py-1">
              <DetailList>
                <DetailRow label="Bitunix">
                  <span className="flex flex-wrap items-center gap-3">
                    <span className="font-mono tabular-nums">40281977</span>
                    <Badge tone="solid">
                      <BadgeCheck aria-hidden="true" /> Verified
                    </Badge>
                  </span>
                </DetailRow>
                <DetailRow label="Errante">
                  <span className="text-muted">Not linked</span>
                </DetailRow>
                <DetailRow label="FPG">
                  <span className="text-muted">Not linked</span>
                </DetailRow>
              </DetailList>
            </PanelBody>
          </Panel>
        </BothThemes>
      </Section>

      <Section
        title="States"
        note="Every list and page ships its empty, locked, error and success states."
      >
        <BothThemes>
          <StateNotice
            kind="locked"
            title="Premium material"
            actions={<Button size="sm">Unlock premium</Button>}
          >
            A one-time purchase opens every premium lesson. Access starts once
            your payment is confirmed.
          </StateNotice>
          <StateNotice
            kind="error"
            title="We couldn’t reach Bitunix"
            actions={
              <Button size="sm" variant="secondary">
                Try again
              </Button>
            }
          >
            Your UID was not checked. Wait a minute and try again.
          </StateNotice>
          <StateNotice kind="empty" title="No materials yet">
            New lessons appear here as soon as they are published.
          </StateNotice>
          <StateNotice kind="success" title="Bitunix account linked">
            You can link another broker at any time.
          </StateNotice>
        </BothThemes>
      </Section>

      <Section
        title="Loading"
        note="Skeletons match the shape of what they stand in for."
      >
        <BothThemes>
          <div className="grid gap-3">
            <Skeleton className="h-6 w-2/5" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
            <Skeleton className="mt-2 h-11 w-36 rounded-md" />
          </div>
        </BothThemes>
      </Section>

      <Section
        title="Dither"
        note="1-bit texture from a 4x4 Bayer matrix: the grays monochrome pixel art was made of. Used for locked and pending states, and as stepped fades instead of gradients."
      >
        <BothThemes>
          <div className="grid grid-cols-7 gap-2">
            {ditherLevels.map((level) => (
              <div key={level} className="grid gap-2">
                <Dither level={level} className="h-16 rounded-sm text-ink" />
                <span className="font-mono text-xs text-muted tabular-nums">
                  {level}/16
                </span>
              </div>
            ))}
          </div>
          <DitherRamp
            dense="bottom"
            steps={7}
            className="h-32 rounded-sm text-ink"
          />
        </BothThemes>
      </Section>
    </div>
  );
}
