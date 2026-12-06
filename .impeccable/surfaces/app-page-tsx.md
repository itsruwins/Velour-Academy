---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["features/public/landing"]
---

## Scope

Public landing page at `/` (Persuade). Signed-out visitors: people curious about trading who heard of Velour on Discord or from a friend. Job: understand what Velour is, what membership needs (Discord sign-in plus a qualifying Bitunix, Errante or FPG account opened through Velour), and what they get (free library, optional one-time premium). Action: Sign in with Discord (disabled with "Sign-in opens soon." until Phase 4). No Discord invite button, no broker links, no price. Quizzes and the 10-week program are deferred and never promised.

## Direction contract

THESIS: The offer is a ledger of membership terms you can read in ten seconds, and joining is one of its rows. Refuses the centred hero over a row of feature cards.

OWN-WORLD: Grayscale canvas, hairline-ruled label and value rows, Geist Pixel for the wordmark and section heads at 32px or more, the pixel cat standing on a stepped 1-bit dither ground, dither badges for anything locked.

STORY: The visitor learns Velour is a trading community on Discord with a library, sees exactly what it takes to get in and what is free versus one-time premium, and signs in with Discord.

FIRST VIEWPORT: Desktop: VELOUR in Geist Pixel at 64px top left, h1 at 40px under it, then five ruled rows (Community, Join, Brokers, Library, Premium); the Join row holds the primary Sign in with Discord button. Right column: the cat at 256px standing on a four-band dither ground running to the viewport edge. Mobile: same rows stacked; the cat and ground become a full-bleed band under them.

FORM: The Ledger, dealt lead (index 5 of my ordered list), seed:19c685b8c90760ba. Signature interaction: the dither ground rises into place on load in four hard pixel steps over 360ms, starting half drawn so the dense bands show on the first frame, and the cat blinks every seven seconds (both off under reduced motion). The hero cat is 192px from 1024 to 1279px and 256px from 1280px. Below the fold every section keeps the ledger grammar: what is inside as ruled rows with access badges, how it works as an ordered three-row ledger, questions as ruled disclosure rows, a close on a dither band.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open

- Discord invite link, broker sign-up links and the premium price are not supplied; the page names none of them.
- Footer disclaimer wording ("educational, not financial advice") needs the client's confirmation.
