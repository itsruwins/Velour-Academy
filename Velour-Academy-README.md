# Velour Academy

The member website for the **Velour** trading community. Members sign in with Discord, link a broker account that the server verifies, and get access to Velour's learning materials, with premium materials available for a one-time payment.

> **Status: in development.** Sign-in, the member area, broker linking (Errante and FPG) and settings are built. The library, premium purchase, Bitunix linking and the admin area are still to come. See [Roadmap](#roadmap).

---

## Contents

- [How it works](#how-it-works)
- [Features](#features)
- [Roadmap](#roadmap)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Supabase setup](#supabase-setup)
- [Project structure](#project-structure)

---

## How it works

1. **Sign in with Discord.** Sign-in uses Supabase Auth with Discord OAuth only. There are no passwords, and Velour never sees a Discord password.
2. **Link a broker account.** The member picks their broker and enters their UID (plus the account name for Errante and FPG). The server checks it against that broker's referral records. A Discord login alone never counts as proof of a broker account.
3. **Use the member area.** Every member page is behind the broker check. Members without a verified link are sent to `/link` until they have one.
4. **Unlock premium** *(planned).* A one-time PayMongo checkout. Access is granted only after a server-verified webhook, never by the success page.

---

## Features

### Built

| Area | What it does |
| --- | --- |
| **Landing page** | Public page with a single "Sign in with Discord" action. |
| **Discord sign-in** | Supabase Auth with Discord. After each sign-in the server copies the member's Discord ID, username and avatar onto their Velour profile. Disabled accounts are signed out with a clear message. |
| **Broker linking** | Separate verification paths for **Errante** and **FPG**, using the same checks as the Velour Discord bot, so one verification counts for both the website and Discord. Links are logged for audit. Each member can have one live account per broker. |
| **Broker gate** | Members need a verified broker link before any member page opens. The link screen allows 3 failed checks per hour; the form on the Brokers page pauses after 10 failed tries in an hour. |
| **Dashboard** | Live status for the member's broker account, library access and premium access. |
| **Brokers** | Each broker's link state: linked, paused (the Discord bot removed the role), removed, or not linked. |
| **Settings** | Change the display name (2 to 32 characters). Discord fields are read-only. |
| **Theme** | Light and dark mode. Follows the system until the member picks one, and is saved per device. |

### Roadmap

| Area | Plan |
| --- | --- |
| **Bitunix linking** | Verify UIDs through the official Bitunix API. Shown as "not open yet" until the API credentials and docs are supplied. |
| **Library** | Free and premium learning materials, with access enforced on the server. |
| **Premium** | One-time PayMongo hosted checkout, with webhook verification and idempotent processing before premium access is granted. |
| **Admin area** | Manage members, broker links, materials, purchases and audit records. The page exists and is limited to admins; the tools are still to be built. |
| **Later** | The 10-week program, Quiz Arcade, Weekly Outlook and Journal from the UI reference. |

---

## Tech stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Cache Components), React 19, TypeScript
- **Styling:** Tailwind CSS 4, with shadcn/ui-style components and Lucide icons
- **Backend:** [Supabase](https://supabase.com): Auth (Discord OAuth), Postgres with row-level security
- **Payments (planned):** [PayMongo](https://www.paymongo.com)

---

## Getting started

### Prerequisites

- Node.js 20.9 or newer
- npm
- Access to the Velour Supabase project

### Install and run

```bash
git clone https://github.com/itsruwins/velour-academy.git
cd velour-academy
npm install
# create .env.local with the variables below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

---

## Environment variables

Create `.env.local` in the project root. It is git-ignored, so never commit it.

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_SECRET_KEY=your-secret-key
DISCORD_GUILD_ID=your-discord-server-id
```

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | The Supabase project URL (Project Settings → API). |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | The public key. It's safe in the browser because RLS protects the data. |
| `SUPABASE_SECRET_KEY` | Server-only key that bypasses RLS. Used only for the Discord profile sync and broker linking, from the `server-only` module `lib/supabase/admin.ts`. |
| `DISCORD_GUILD_ID` | The Velour Discord server's ID, passed to the bot's link functions during broker linking. |

---

## Supabase setup

The app connects to Velour's **existing Supabase project**, which is shared with the Velour Discord bot. Its schema, functions, triggers and RLS policies live in that project, not in this repository, and are kept as they are.

To run the app against a Supabase project:

1. **Turn on Discord sign-in:** in **Authentication → Sign In / Providers → Discord**, enter the Discord app's client ID and secret.
2. **Allow the redirect:** add `http://localhost:3000/auth/callback` (and the production address) to **Authentication → URL Configuration → Redirect URLs**.
3. **Make someone an admin:** set the `role` on their row in `profiles` to `admin`.

---

## Project structure

The code is organized by feature:

```
app/                       Route files only (page, layout, route)
  (member)/                Dashboard, brokers, library, premium, settings, admin
  link/                    Broker-link screen for members without a verified link
  sign-in/                 Discord sign-in
  auth/                    OAuth callback and disabled-account sign-out
  styleguide/              Internal design review page (remove or protect before launch)
features/
  public/<feature>/        Signed-out pages (landing)
  app/<feature>/           Member features (dashboard, brokers, settings, shell)
  admin/<feature>/         Admin-only features
  shared/                  Used by more than one area: ui/, auth/, brand/, styleguide/
lib/                       Supabase clients and utilities
proxy.ts                   Refreshes the Supabase session on each request
```

Inside a feature folder:

| File | Role |
| --- | --- |
| `components/` | React components |
| `actions.ts` | Server actions |
| `data.ts` | Supabase reads and the types they return |
| `model.ts` | Pure types and rules |
| `validation.ts` | Input checks |

`features/app` and `features/admin` never import each other; anything both need goes in `features/shared` or `lib`.

---

## Disclaimer

Velour is an educational community. Nothing on this site is financial advice, and trading carries risk.
