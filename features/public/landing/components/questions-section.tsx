import { PixelMinus, PixelPlus } from "@/features/shared/ui/pixel-icon";
import { LedgerSection } from "./ledger-section";

const questions = [
  {
    q: "Do I need a finance background?",
    a: "No. Velour is built for anyone who wants to understand how money and markets move.",
  },
  {
    q: "How do I get in?",
    a: "Sign in with Discord, then link a Bitunix, Errante or FPG account opened through Velour.",
  },
  {
    q: "Which brokers can I use?",
    a: "Bitunix, Errante and FPG. The account has to be opened through Velour so we can verify it. If you don't have one yet, ask in the Velour Discord for the sign-up link.",
  },
  {
    q: "Is premium a subscription?",
    a: "No. Premium is a one-time purchase. You pay once and there is nothing to renew.",
  },
  {
    q: "Can I learn at my own pace?",
    a: "Yes. Everything stays in the library, so you can come back to it whenever you like.",
  },
  {
    q: "What do we talk about on Discord?",
    a: "Daily conversations, shared trade setups and market perspectives, with weekly discussions to go deeper.",
  },
];

export function QuestionsSection() {
  return (
    <LedgerSection id="questions" title="Questions">
      <div className="divide-y divide-line border-y border-line">
        {questions.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium select-none transition-colors duration-150 hover:text-ink-2 [&::-webkit-details-marker]:hidden">
              {item.q}
              <PixelPlus className="size-[18px] group-open:hidden" />
              <PixelMinus className="hidden size-[18px] group-open:block" />
            </summary>
            <p className="max-w-[40rem] pb-6 pr-10 text-base text-ink-2">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </LedgerSection>
  );
}
