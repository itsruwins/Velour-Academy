---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["features/public/landing"]
---

## Scope

Public landing page at `/` (Persuade), redesigned 2026-12-07 to read more professional while keeping the cat. Signed-out visitors: people curious about trading who heard of Velour on Discord or from a friend. Job: understand what Velour is, what membership needs (Discord sign-in plus a qualifying Bitunix, Errante or FPG account opened through Velour), and what they get (free library for members, optional one-time premium). Action: Sign in with Discord (live since Phase 4). No Discord invite button, no broker links, no price. References studied: adrianabelarde.com (one quiet column, muted label rows, real product shown big), bryllim.com, composer.trade, mercury.com, and the client's own Velour Team study sheet (used for its style only, never shown).

## Direction contract

THESIS: Show the material, not a feature list: a calm editorial headline and the Discord action over a fanned stack of drawn study sheets, with the cat climbing the stack. Refuses the dark neon trading-SaaS hero and the centred headline over a row of feature cards.

OWN-WORLD: Near-white canvas, black ink, one red taken from the study sheets for chart marks and handwritten chart notes only. Instrument Serif for headlines, Instrument Sans for text, Caveat only inside drawn charts, Geist Pixel only for the wordmark, the pixel cat. Graph paper is the material of the sheets.

STORY: The visitor reads one line about what Velour is, sees the kind of sheet members study, signs in with Discord, and below the fold finds what it is, what members get, how to get in and the questions, ending on a study sheet with the cat at the top of a move.

FIRST VIEWPORT: Header: wordmark, About, How it works, Questions, Sign in at the far right. Centred h1 in Instrument Serif at 80px (56px on phones), one lead line, Sign in with Discord with its note. Below, three graph-paper sheets fanned at about -6, 0 and 6 degrees; the front one shows a drawn volume profile and price line with a dashed value-area line, a red point-of-control line and handwritten labels; the cat peers over its top edge. Phones: the same stack, narrower fan.

FORM: Lesson stack, dealt (index 6 of my ordered list), seed:e391f8ebdbcae289, sketch .impeccable/mocks/decision/landing-stack.html. Signature interaction: the sheets fan out from a neat stack once on load (700ms, exponential ease-out) and spread a little further on hover; the cat blinks every seven seconds; both off under reduced motion. Below the fold the label-and-rows sections stay, with serif heads; the close is a graph-paper sheet whose rising line ends under the cat.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md.

## Open

- Discord invite link, broker sign-up links and the premium price are not supplied; the page names none of them.
- Footer disclaimer wording ("educational, not financial advice") needs the client's confirmation.
