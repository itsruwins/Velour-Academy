import { Mascot } from "@/features/shared/brand/components/mascot";
import { SignInCta } from "./sign-in-cta";

/** The page's close: one line and the action again, on a study sheet, with the cat at the top of the move. */
export function ClosingBand() {
  return (
    <section aria-labelledby="close-title" className="px-4 sm:px-8">
      <div className="mx-auto max-w-6xl border-t border-line py-20 sm:py-28">
        <div className="bg-graph relative overflow-hidden rounded-2xl border border-paper-line px-6 pt-12 pb-44 sm:px-14 sm:py-20 lg:pb-20">
          <h2
            id="close-title"
            className="max-w-[16ch] font-display text-display-sm text-balance sm:text-display-md"
          >
            Markets make more sense together.
          </h2>
          <SignInCta noteId="close-sign-in-note" className="mt-8" />

          {/* A rising price line drawn on the sheet; the cat stands where it ends. */}
          <div
            aria-hidden="true"
            className="absolute right-6 bottom-8 h-28 w-64 sm:right-14 sm:bottom-14 sm:h-36 sm:w-80"
          >
            <svg viewBox="0 0 320 144" className="block h-full w-full text-ink">
              <line
                x1="0"
                x2="320"
                y1="118"
                y2="118"
                className="stroke-accent"
                strokeWidth="2"
              />
              <path
                d="M4 124 C40 96 60 130 96 104 S150 58 178 86 S236 54 288 22"
                fill="none"
                className="stroke-current"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <Mascot
              size={64}
              blink
              className="absolute -top-[2.4rem] -right-2 sm:-top-[2.1rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
