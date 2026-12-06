import { LedgerSection } from "./ledger-section";

const steps = [
  {
    title: "Sign in with Discord",
    body: "Use the Discord account you already chat with. Velour never asks you for a password.",
  },
  {
    title: "Link your broker account",
    body: "Add your Bitunix, Errante or FPG account. We check it was opened through Velour, then link it to your profile. No account yet? Ask in the Velour Discord for the sign-up link.",
  },
  {
    title: "Open the library",
    body: "Browse the free library. Add premium whenever you like, with a single payment.",
  },
];

export function HowSection() {
  return (
    <LedgerSection id="how" title="How to get in">
      <ol className="divide-y divide-line border-y border-line">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[3rem_1fr] gap-x-4 py-7 sm:grid-cols-[10rem_1fr] sm:gap-x-6"
          >
            <span
              aria-hidden="true"
              className="font-display text-display-sm leading-none tabular-nums"
            >
              {index + 1}
            </span>
            <div className="grid gap-2">
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="max-w-[36rem] text-base text-ink-2">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </LedgerSection>
  );
}
