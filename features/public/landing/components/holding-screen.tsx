import { Mascot } from "@/features/shared/brand/components/mascot";
import { Wordmark } from "@/features/shared/brand/components/wordmark";
import { DitherRamp } from "@/features/shared/ui/dither";

/** Temporary home page until the public landing page is built in Phase 3. */
export function HoldingScreen() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <header className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8">
        <Wordmark withMascot={false} />
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-10 px-4 pb-40 sm:px-8">
        <Mascot size={128} label="Velour cat" />
        <div className="grid max-w-[34rem] gap-4">
          <h1 className="text-4xl font-semibold sm:text-5xl">
            A community for traders, builders and thinkers.
          </h1>
          <p className="text-lg text-ink-2">
            The new Velour site is on its way. Member sign-in with Discord opens here soon.
          </p>
        </div>
      </div>

      <DitherRamp dense="bottom" steps={6} className="absolute inset-x-0 bottom-0 h-28 text-ink/70" />
    </main>
  );
}
