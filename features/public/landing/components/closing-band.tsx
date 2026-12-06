import { Mascot } from "@/features/shared/brand/components/mascot";
import { DitherRamp } from "@/features/shared/ui/dither";
import { SignInCta } from "./sign-in-cta";

/** The page's close: one line, the action again, and the cat back on its ground. */
export function ClosingBand() {
  return (
    <section
      aria-labelledby="close-title"
      className="relative overflow-x-clip px-4 sm:px-8"
    >
      <div className="relative mx-auto max-w-6xl border-t border-line pt-20 pb-56 sm:pt-28 sm:pb-64">
        <h2
          id="close-title"
          className="max-w-[18ch] font-pixel text-pixel-sm sm:text-pixel-md"
        >
          Markets make more sense together.
        </h2>
        <SignInCta noteId="close-sign-in-note" className="mt-10" />
        <Mascot
          size={128}
          blink
          className="absolute bottom-[6.5rem] right-0 sm:bottom-[7.5rem]"
        />
      </div>
      <DitherRamp
        dense="bottom"
        steps={4}
        className="absolute inset-x-0 bottom-0 h-28 text-ink sm:h-32"
      />
    </section>
  );
}
