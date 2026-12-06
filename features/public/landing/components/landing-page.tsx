import { AboutSection } from "./about-section";
import { ClosingBand } from "./closing-band";
import { HeroLedger } from "./hero-ledger";
import { HowSection } from "./how-section";
import { InsideSection } from "./inside-section";
import { QuestionsSection } from "./questions-section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HeroLedger />
        <AboutSection />
        <InsideSection />
        <HowSection />
        <QuestionsSection />
        <ClosingBand />
      </main>
      <SiteFooter />
    </>
  );
}
