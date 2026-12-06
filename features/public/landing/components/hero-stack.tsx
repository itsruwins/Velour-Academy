import { Mascot } from "@/features/shared/brand/components/mascot";
import { SignInCta } from "./sign-in-cta";
import { StudySheet } from "./study-sheet";

// The fan opens once on load; afterwards each sheet keeps its own transform,
// so hovering the stage can spread the side sheets a little further.
const fan =
  "motion-safe:animate-[sheet-fan_700ms_var(--ease-out-expo)_120ms_backwards] transition-transform duration-500 ease-out-expo";

/** First viewport: the promise and the Discord action, over a stack of study sheets. */
export function HeroStack() {
  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-x-clip px-4 pb-12 sm:px-8 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl pt-14 text-center sm:pt-20">
        <h1
          id="hero-title"
          className="mx-auto max-w-[14ch] font-display text-display-lg text-balance sm:max-w-[18ch] sm:text-display-xl"
        >
          Learn how markets move, with traders on Discord.
        </h1>
        <p className="mx-auto mt-6 max-w-[34rem] text-lg text-ink-2 sm:text-xl">
          A trading community with a free study library for members, written in
          plain words.
        </p>
        <SignInCta noteId="hero-sign-in-note" className="mt-9 justify-center" />
      </div>

      <div className="group relative mx-auto mt-16 h-[21rem] max-w-[56rem] sm:mt-20 sm:h-[30rem]">
        <StudySheet
          variant="candles"
          className={`absolute top-8 left-1/2 w-[min(86%,37.5rem)] -translate-x-[70%] -rotate-6 scale-[0.92] sm:top-6 sm:-translate-x-[84%] sm:group-hover:-translate-x-[90%] sm:group-hover:-rotate-[8deg] ${fan}`}
        />
        <StudySheet
          variant="macro"
          className={`absolute top-8 left-1/2 w-[min(86%,37.5rem)] -translate-x-[30%] rotate-6 scale-[0.92] sm:top-6 sm:-translate-x-[16%] sm:group-hover:-translate-x-[10%] sm:group-hover:rotate-[8deg] ${fan}`}
        />
        <div
          className={`absolute top-0 left-1/2 w-[86%] -translate-x-1/2 sm:w-[min(100%,37.5rem)] ${fan}`}
        >
          <StudySheet variant="value-area" />
          {/* The cat has climbed the stack and peers over the front sheet. */}
          <Mascot
            size={64}
            blink
            className="absolute -top-[3.75rem] right-8 sm:right-12"
          />
        </div>
      </div>
    </section>
  );
}
