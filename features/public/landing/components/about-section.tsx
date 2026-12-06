import { DetailList, DetailRow } from "@/features/shared/ui/panel";
import { LedgerSection } from "./ledger-section";

export function AboutSection() {
  return (
    <LedgerSection id="about" title="What is Velour?">
      <div className="grid max-w-[40rem] gap-5 text-lg text-ink-2">
        <p>
          Velour is a community where you can find friends, feel at home and
          share ideas about trading. It&rsquo;s a place to connect with
          like-minded people, exchange knowledge and grow together.
        </p>
        <p>
          It&rsquo;s for anyone who wants to understand how money and markets
          really move. Short, simple lessons and conversations on Discord let
          you learn at your own pace. No finance degree required, just
          curiosity.
        </p>
      </div>
      <DetailList className="mt-12 border-y border-line">
        <DetailRow label="Learn">
          Macroeconomics, market bias and what moves the markets, in simple
          lessons.
        </DetailRow>
        <DetailRow label="Discuss">
          Trade ideas, market perspectives and weekly discussions with traders
          on Discord.
        </DetailRow>
      </DetailList>
    </LedgerSection>
  );
}
