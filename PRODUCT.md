# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Members:** retail traders in the Velour community who registered with a broker (Bitunix, Errante or FPG) through Velour's IB referral link and talk on Velour's Discord. They come to the site to link that broker account to a Velour account, open learning materials, and optionally buy premium access. Many are beginners; the reference copy says "no finance degree required, just curiosity" (inferred from the UI reference copy; confirm the audience mix with the client).
- **Admins:** Velour staff who manage profiles, approved Bitunix UIDs, materials, purchases and audit records. Permissions are not yet confirmed.

## Product Purpose

Velour gives each community member a single verified account. A member signs in with Discord, links one or more broker accounts that the server verifies against that broker's own source of truth, reads free materials, and can unlock premium materials with a one-time payment. Success means a member goes from Discord to a verified, linked account without help from staff, and premium access is granted only after a server-verified payment.

## Positioning

The site exists for a community, not for retail. What unlocks it is a broker account verified under Velour's own IB referral, checked on the server: Bitunix through its official API, Errante and FPG against referral records synced into Supabase. Qualification for Discord roles happens separately, through the bot and scheduled jobs. The website never treats a Discord login as proof of a broker account.

## Operating Context

- Members arrive from Discord, where most of the community's daily conversation happens.
- Sign-in is Supabase Auth with Discord OAuth only. Velour never stores a Discord password.
- Broker linking happens after signup: pick a broker, enter the UID (plus the account name for Errante and FPG), and the server verifies it.
- Premium is a one-time PayMongo hosted checkout. A verified webhook grants access; the success page never does.
- The existing Supabase project holds the schema, functions, triggers and RLS. It is preserved, not recreated.

## Capabilities and Constraints

- **Confirmed:** Discord OAuth through Supabase Auth; three separate broker verification paths (Bitunix, Errante, FPG); a free tier and a premium tier of materials; a one-time PayMongo purchase; an admin area enforced on the server.
- **Deferred:** the 10-week program, Quiz Arcade, Weekly Outlook and Journal from the UI reference. They will need new tables, which means schema approval.
- **Open:** who free materials are for (every authenticated account, or only accounts with a linked broker); where Bitunix activity data comes from; exact admin permissions.
- **Stack:** Next.js 16 (App Router, Cache Components on), TypeScript, Tailwind CSS 4, shadcn/ui where it fits, Lucide icons.

## Brand Commitments

- **Name:** Velour.
- **Mascot:** the white pixel cat (source file `velour-logo.jpg`, supplied by the user). It must appear in the product.
- **First draft:** black and white only (user instruction, 2026-12-07). Color comes later, informed by the user's purple pixel-arcade reference (`velour_final_jusko.html`).
- **Pixel personality:** kept as an accent (user choice). The user named bryllim.com and adrianabelarde.com as the craft references for layout and restraint.
- **Community voice** (from the reference copy): friendly, plain, "find friends, feel at home, share ideas about trading."

## Evidence on Hand

- The workflow source of truth is `Velour Flows.pdf` (3 flows).
- The UI reference is `velour_final_jusko.html`: landing, login, dashboard, lessons, resources, outlook, journal and settings screens. Its numbers and names are sample data.
- There are no testimonials, member counts, press, prices or performance figures. Never invent any. The premium price is still to come from the client.

## Product Principles

1. **Verification is real or it is not shown.** No UI claims a link, payment or premium grant until the server confirms it.
2. **One account, many brokers.** The member sees one Velour identity, and each broker keeps its own rules.
3. **Discord is home; the site is the key.** Keep the site's jobs short and clear, and send people back to the community.
4. **Beginner-safe.** Plain language, no jargon in controls, errors that say how to recover.

## Accessibility & Inclusion

WCAG 2.2 AA contrast and keyboard access throughout. Honor reduced motion. English UI (Philippine audience, inferred from PHP payments via PayMongo).
