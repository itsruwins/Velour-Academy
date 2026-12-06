import { Mascot } from "@/features/shared/brand/components/mascot";
import { DitherRamp } from "@/features/shared/ui/dither";
import { DetailList, DetailRow } from "@/features/shared/ui/panel";
import { SignInCta } from "./sign-in-cta";

// The ground rises into place in four hard pixel bands, once, on load.
const rise = "motion-safe:animate-[px-rise_360ms_steps(4,end)_both]";

/** First viewport: the membership terms as a ledger, with joining as one of its rows. */
export function HeroLedger() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip">
      {/* Gutter outside, max width inside: the same edges as the header and every section. */}
      <div className="px-4 sm:px-8">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)] lg:gap-12">
          <div className="pt-12 pb-10 sm:pt-20 lg:pb-28">
            <h1 id="hero-title">
              <span className="block font-pixel text-pixel-lg uppercase sm:text-pixel-xl">
                Velour
              </span>
              <span className="mt-6 block max-w-[40rem] text-3xl font-semibold sm:text-4xl">
                Learn how markets move, with traders on Discord.
              </span>
            </h1>

            <DetailList className="mt-10 border-y border-line sm:mt-12">
              <DetailRow label="Community">
                Daily talk, shared trade ideas and weekly discussions on
                Discord.
              </DetailRow>
              <DetailRow label="Join">
                <SignInCta noteId="hero-sign-in-note" className="py-1" />
              </DetailRow>
              <DetailRow label="Brokers">
                A qualifying Bitunix, Errante or FPG account, opened through
                Velour.
              </DetailRow>
              <DetailRow label="Library">
                Lessons, guides and notes, free for members.
              </DetailRow>
              <DetailRow label="Premium">
                Deeper materials for a one-time payment. No subscription.
              </DetailRow>
            </DetailList>
          </div>

          {/* Desktop: the cat stands on a ground that runs out to the viewport edge. */}
          <div aria-hidden="true" className="relative hidden lg:block">
            <DitherRamp
              dense="bottom"
              steps={4}
              className={`absolute bottom-0 left-0 right-[-50vw] h-44 text-ink ${rise}`}
            />
            {/* 192px below 1280 so the cat never crowds the ledger; both stay on the 32px grid. */}
            <Mascot
              size={192}
              blink
              className="absolute bottom-[9.5rem] right-0 xl:hidden"
            />
            <Mascot
              size={256}
              blink
              className="absolute bottom-[9.5rem] right-0 hidden xl:block"
            />
          </div>
        </div>
      </div>

      {/* Below lg: the same scene as a full-bleed band under the ledger. */}
      <div aria-hidden="true" className="relative h-52 lg:hidden">
        <DitherRamp
          dense="bottom"
          steps={3}
          className={`absolute inset-x-0 bottom-0 h-20 text-ink ${rise}`}
        />
        <div className="h-full px-4 sm:px-8">
          <div className="relative mx-auto h-full max-w-6xl">
            <Mascot
              size={128}
              blink
              className="absolute bottom-[4.25rem] right-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
