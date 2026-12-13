import { MarketLenses } from "./market-lenses";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-6 px-4 sm:px-8"
    >
      <div className="mx-auto max-w-6xl border-t border-line py-20 sm:py-28">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:gap-12">
          <h2
            id="about-title"
            className="font-display text-display-sm text-balance sm:text-display-md"
          >
            What is Velour?
          </h2>
          <div className="grid max-w-[40rem] gap-5 text-lg text-ink-2">
            <p>
              Velour is a trading community where you can find friends, feel at
              home and grow together. It&rsquo;s for anyone who wants to
              understand how money and markets really move.
            </p>
            <p>
              Short, simple lessons and conversations on Discord let you learn
              at your own pace. No finance degree required, just curiosity.
            </p>
          </div>
        </div>
        <div className="mt-16 sm:mt-20">
          <MarketLenses />
        </div>
      </div>
    </section>
  );
}
