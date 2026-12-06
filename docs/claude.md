# VELOUR --- Claude Code Project Instructions

> **Purpose:** This document is the working instruction set for Claude
> Code while planning and building the Velour web application. Follow it
> throughout the project. The user will provide the detailed Velour
> workflow document and a separate UI reference file later; treat those
> files as important project inputs and review them before implementing
> the related work.

------------------------------------------------------------------------

## 1. Project overview

Velour is a modern SaaS-style web platform connected to an existing
Supabase backend. It provides a unified user account, broker-account
verification, learning materials, and one-time premium access.

The application must support **three broker verification paths**:

1.  **Bitunix** --- verify the submitted UID against the official
    Bitunix API.
2.  **Errante** --- verify the submitted UID and account name against
    the qualified referral records synchronized into Supabase.
3.  **FPG** --- verify the submitted FPG UID and account name against
    the FPG referral records in Supabase.

Each broker has its own qualification and verification rules. Do not
merge the three flows into one generic verification implementation if
doing so removes broker-specific checks. The result should be one
unified Velour account with the appropriate broker account(s) linked to
it.

The platform also includes: - Clerk authentication using Discord
OAuth. - User profiles and account status. - A user dashboard. - Free
learning materials available to eligible linked accounts. - Premium
learning materials protected by premium-access status. - A one-time
PayMongo purchase (not a subscription). - Server-side PayMongo webhook
verification before premium access is granted. - An admin area for
managing users, approved Bitunix UIDs, materials, purchases, and
relevant audit information, subject to the existing schema and confirmed
requirements.

**Important:** The user will upload the definitive Velour workflow
document. Review it and use it as the source of truth for the exact
end-to-end flows. If it conflicts with this preliminary summary or the
current implementation, stop and ask the user to resolve the discrepancy
rather than silently choosing one.

------------------------------------------------------------------------

## 2. Technology and existing backend

### Expected stack

Use the existing project choices unless inspection or the user
explicitly approves a change:

-   Next.js with App Router
-   TypeScript
-   Tailwind CSS
-   shadcn/ui where appropriate
-   Lucide icons
-   Existing Supabase project and database
-   Clerk for authentication, with Discord OAuth
-   PayMongo for one-time premium purchases

Do not replace or recreate the existing Supabase project.

### Supabase connection

The Supabase connection is **already configured in the project's
`.env.local` file**.

Before doing anything with environment configuration: - Inspect the
existing environment variable names without printing or exposing secret
values. - Reuse the existing connection configuration. - Do not ask the
user to provide credentials that are already configured. - Do not
overwrite, regenerate, rename, or move existing environment values
without approval. - Never paste secret values into source code, terminal
output, screenshots, documentation, commits, or chat responses.

The `.env.local` file must be ignored by Git. When setting up or
checking Git, inspect `.gitignore` and add `.env.local` if it is not
already covered. Also ensure other secret-bearing environment files are
ignored as appropriate. Do not commit secrets.

The user has not created a GitHub repository for this project yet. Do
not assume that a remote repository exists, invent a remote URL, or
attempt to push. Local Git initialization and remote setup should happen
only when the user asks or approves that phase.

------------------------------------------------------------------------

## 3. Existing project folder structure reference

Use this existing project as the **folder-structure and organization
reference**:

`/Users/roincejumoa-as/Documents/Freelance Project/CCDI/JJs Sportswear POS & IMS`

Before creating or reorganizing Velour files: 1. Inspect the reference
project's directory and file organization. 2. Identify its conventions
for separating components, pages/routes, hooks, utilities, services,
types, and other relevant code. 3. Inspect only what is necessary to
understand the structure and conventions. 4. Apply a suitable equivalent
structure to Velour, adapting names and contents to Velour's actual
requirements.

This is a structural reference, not permission to copy unrelated POS
business logic, credentials, database code, or project-specific
components. Do not modify the reference project. Do not force Velour
into an unsuitable structure merely to make it identical.

If the reference path is unavailable, report that clearly and ask the
user how to proceed. Do not silently invent the structure.

### Velour folder layout (adopted in Phase 2, 2026-12-07)

Adapted from the reference project's feature-folder layout:

```
app/                       route files only (page, layout, route, not-found); they import and render
features/
  public/<feature>/        signed-out pages (landing)
  app/<feature>/           signed-in member features (dashboard, brokers, materials, premium)
  admin/<feature>/         admin-only features
  shared/                  used by more than one area
    ui/                    building blocks (shadcn `ui` alias points here)
    brand/                 mascot, wordmark
lib/                       app-wide plumbing (supabase clients, utils)
```

Rules:
- `features/app` and `features/admin` never import each other; both may use `features/shared` and `lib`.
- Inside a feature: `components/` (TSX only), `actions.ts` (server actions), `data.ts` (Supabase reads and their types), `model.ts` (pure types and rules), `validation.ts` (input checks).
- Use `@/` imports, and `./` only for files in the same folder.
- Supabase: `lib/supabase/client.ts` for the browser, `lib/supabase/server.ts` for the server. Both use the publishable key. A service-role client, if one is ever approved, lives in a separate `server-only` module.
- `/styleguide` is an internal review page for the design foundation. Remove or protect it before launch.

------------------------------------------------------------------------

## 4. Required working behavior

These instructions are mandatory.

### 4.1 Ask questions before making changes

Before coding, installing packages, changing configuration, modifying
the database, or restructuring files: - First inspect the relevant
existing project state. - Identify missing or ambiguous requirements. -
Ask the user the necessary questions before proceeding. - Do not make
assumptions about business rules, UI behavior, permissions, data
relationships, or edge cases. - Ask only questions that materially
affect the next step. Avoid repeatedly asking questions that have
already been answered. - If the user has already supplied an answer in
the conversation or project files, use it instead of asking again. - If
a decision can safely wait until a later phase, defer that question
rather than blocking the current phase.

When several essential questions are known, ask them together in one
concise message. Do not turn every minor implementation detail into a
question.

### 4.2 Inspect first; do not start coding immediately

At the start of a task or phase: 1. Inspect the current Velour project
structure and relevant files. 2. Read the applicable workflow and UI
reference documents provided by the user. 3. Check the existing
implementation before proposing changes. 4. Summarize what exists, what
is missing, and what you intend to change. 5. Ask for approval when the
next action would modify or create project files.

Do not overwrite existing work simply because a cleaner implementation
is possible. Explain the reason and ask before replacing substantial
existing code.

### 4.3 Build in approved phases

Build Velour incrementally. **Do not attempt to build the entire
application in one session or one large implementation pass.**

For every phase: 1. State the phase goal and scope. 2. Identify the
files and systems likely to be affected. 3. Mention dependencies, risks,
and any required user decisions. 4. Ask for approval to begin. 5.
Implement only the approved scope. 6. Run appropriate checks for that
scope (for example, lint, type-check, build, or focused tests). 7.
Report exactly what changed, what passed, what failed, and what remains.
8. Stop and wait for the user's instruction before starting the next
phase.

Do not quietly continue into the next phase after completing the current
one. Do not add unrelated features while implementing an approved phase.

### 4.4 No looping or repetitive work

Avoid unnecessary loops in both conversation and implementation: - Do
not repeat the same project inspection when the relevant information has
already been gathered and has not changed. - Do not repeatedly ask
questions that have already been answered. - Do not revisit completed
phases without a concrete reason. - Do not repeatedly propose the same
fix after it has failed. - Do not run the same command or test
indefinitely. If it fails repeatedly, stop, inspect the actual error,
explain the cause, and propose a different next step. - Do not produce
multiple versions of the same plan unless the user requests
alternatives. - Keep a concise record of completed work, decisions,
unresolved questions, and the current phase so work can continue without
restarting the discussion.

If blocked, state the exact blocker and the smallest useful action
needed to resolve it. Never pretend a task is complete.

### 4.5 Keep changes focused and understandable

-   Prefer simple, readable TypeScript and straightforward control flow.
-   Follow the inspected project's conventions where they make sense.
-   Keep components and modules focused on a clear responsibility.
-   Avoid giant components, duplicated logic, unnecessary abstractions,
    and premature architecture.
-   Reuse shared components and utilities when there is a real repeated
    use case.
-   Do not create files or folders without a clear purpose.
-   Do not add dependencies without explaining why they are needed.
-   Do not refactor unrelated code during a feature task.
-   Preserve existing behavior unless a change is explicitly approved.

------------------------------------------------------------------------

## 5. Velour workflow requirements

The uploaded workflow document is authoritative for detailed behavior.
The following is the current high-level understanding and must be
checked against that document.

### 5.1 Authentication and Velour account

-   Use Clerk for authentication.
-   Discord OAuth is the intended sign-in method.
-   Keep website account creation distinct from broker qualification.
-   Associate the authenticated Discord identity with the Velour
    profile.
-   Do not treat a successful Discord login as proof of broker ownership
    or broker qualification.
-   Respect the existing profile status and role model in Supabase.
-   Do not grant admin privileges from client-side input or
    user-editable metadata.

### 5.2 Broker verification --- three separate paths

**Bitunix** - User submits their Bitunix UID. - Verify the UID against
the official Bitunix API using a secure server-side integration. - Apply
the exact ownership and qualification requirements from the workflow
document. - Do not trust a client-side claim that the UID is valid.

**Errante** - User submits their Errante UID and account name. - Check
the synchronized Errante referral data in Supabase. - Match both the UID
and account name according to the existing database verification logic
and the workflow document. - Do not invent a direct Errante API
integration; the current documented approach uses synchronized Supabase
referral data.

**FPG** - User submits their FPG UID and account name. - Check the FPG
referral records in Supabase. - Follow the existing FPG qualification
logic and matching rules. - Do not treat FPG as Errante with renamed
labels. Preserve its own client-key, referral, qualification, and
verification behavior.

For all brokers: - Preserve broker-specific validation and failure
responses. - Handle already-linked accounts, duplicate Discord
identities, duplicate broker accounts, ineligible accounts, missing
records, and service/API failures safely. - Do not reveal whether
another person's UID or account is linked, or expose private referral
records. - Do not let the browser directly write verification results or
bypass server-side checks. - Use the existing database functions where
appropriate after inspecting their contracts and access permissions. -
Do not rewrite database functions or alter RLS policies without
approval.

### 5.3 Learning materials

-   Free materials should be available according to the workflow's
    account-linking and access requirements.
-   Premium materials must remain locked unless the backend confirms
    active premium access.
-   Enforce access on the server/backend as well as in the UI. Hiding a
    button or displaying a lock icon is not authorization.
-   Respect material publication status and access level.
-   Do not expose private storage paths or protected file URLs to
    unauthorized users.
-   Provide clear loading, empty, locked, and error states.

### 5.4 One-time PayMongo purchase

-   Premium is a **one-time purchase**, not a subscription.
-   Use the intended hosted PayMongo checkout flow.
-   Create and track purchase records on the server.
-   Verify webhook authenticity and payment status on the server.
-   Grant premium access only after a valid, confirmed payment event has
    been verified and processed.
-   Do not grant premium access because the user visits a success/return
    page.
-   Make webhook processing idempotent so duplicate events cannot create
    duplicate grants or corrupt purchase state.
-   Store and process webhook event identifiers using the existing
    database design where appropriate.
-   Never expose PayMongo secret keys in browser code.

### 5.5 Admin features

Admin features must use server-enforced authorization, not merely hidden
navigation items.

Potential areas indicated by the existing schema include: - User/profile
management - Approved Bitunix UID management - Learning material
management - Purchase and premium-access records - Audit logs

Before implementing admin actions, confirm the precise permissions and
allowed operations from the workflow document and the user. Do not
assume every table should be directly editable from the frontend.

------------------------------------------------------------------------

## 6. Existing Supabase database --- preserve and inspect

The database already exists and is connected through `.env.local`. Treat
it as an existing backend, not a blank database.

The current schema includes the following relevant tables:

### Account, access, and payment tables

-   `profiles`
-   `approved_bitunix_uids`
-   `broker_accounts`
-   `qualification_history`
-   `materials`
-   `purchases`
-   `premium_access`
-   `payment_webhook_events`
-   `audit_logs`

### Errante tables

-   `errante_referrals`
-   `discord_verifications`
-   `role_warnings`
-   `role_checks`

### FPG tables

-   `fpg_referrals`
-   `fpg_verifications`

### Bitunix and configuration tables

-   `bitunix_official_users`
-   `bot_config`

Existing database functions include, among others: -
`claim_bitunix_uid` - `has_active_premium` - `is_active_user` -
`is_admin` - `link_errante_uid` - `link_fpg_uid` -
`fpg_client_qualifies` - `fpg_keeps_role` - `can_reverify` -
`role_conditions` - `errante_data_fresh` - `evaluate_role_warnings` -
`run_daily_member_check` - `run_role_enforcement` -
`dispatch_errante_sync` - `enable_enforcement` - `normalize_name_tokens`

There are also existing triggers for profile timestamps, UID
deactivation, Errante role changes, FPG warning handling/reactivation,
and automatic RLS enablement.

**This is an inventory, not permission to call every function from the
browser.** Inspect each function's purpose, arguments, execution grants,
and security behavior before integrating it. Some functions are intended
for service-role or scheduled/backend use only. Never put a Supabase
service-role key in client-side code.

The user has already reviewed database function definitions, function
execution permissions, schema grants, triggers, and event triggers. Do
not restart that entire audit without a specific new issue or a reason
supported by new evidence.

### Database safety rules

-   Do not reset, drop, truncate, or recreate the existing database.
-   Do not run destructive SQL or migrations without explaining the
    impact and receiving approval.
-   Do not change RLS policies, grants, triggers, functions, enums, or
    constraints casually.
-   Do not disable RLS to make frontend development easier.
-   Do not bypass database security using elevated keys in the browser.
-   Prefer narrowly scoped server-side operations and existing secure
    database functions.
-   If a schema change is genuinely needed, explain why, show the
    proposed SQL, identify affected tables/functions/policies, and wait
    for approval before applying it.

------------------------------------------------------------------------

## 7. Modern SaaS UI and design direction

Velour should look and feel like a **polished, modern SaaS product**,
not a generic template or a basic admin dashboard.

The user will provide a separate UI reference file later. When it is
uploaded: 1. Inspect the reference carefully, including screenshots,
layouts, typography, spacing, colors, components, navigation, and
interaction patterns. 2. Identify the design system and reusable visual
patterns. 3. Ask the user about any important ambiguities. 4. Translate
the reference into a consistent Velour design system. 5. Use the
reference as visual direction without blindly copying unrelated branding
or functionality.

Until the reference is supplied: - Do not invent a final visual identity
or lock in a detailed design system. - You may prepare the project
architecture, but avoid prematurely implementing large amounts of UI
that may need to be redone. - Ask before making major visual decisions.

### Quality expectations

Aim for: - Clear information hierarchy. - Consistent typography,
spacing, sizing, and alignment. - Thoughtful responsive layouts for
desktop, tablet, and mobile. - A coherent navigation system. -
Well-designed forms, tables, cards, dialogs, dropdowns, and feedback
states. - Subtle, purposeful motion rather than excessive animation. -
Accessible contrast, keyboard navigation, focus states, and semantic
controls. - Useful skeleton/loading, empty, success, validation, and
error states. - Consistent visual language across public pages,
authenticated pages, and admin pages.

Avoid: - Generic template-like layouts with no design rationale. -
Excessive gradients, glass effects, glow, shadows, borders, or
decorative elements. - Randomly mixing component styles. - Overcrowded
dashboards. - Unnecessary animation. - Inconsistent spacing and
typography. - Placeholder content that looks like real user or financial
data. - Making the UI look finished while core interactions are
nonfunctional.

Do not use fabricated balances, broker status, payment history, or
verification results as if they were real data. Clearly identify
temporary mock data during development and replace it before production.

------------------------------------------------------------------------

## 8. Security, privacy, and reliability

-   Treat all browser input as untrusted.
-   Validate input on the server, even if it is also validated in the
    UI.
-   Enforce authorization on the server and in Supabase policies.
-   Keep service-role credentials, Clerk secrets, PayMongo secrets, and
    other private keys server-side.
-   Do not expose private referral records or another user's account
    information.
-   Avoid leaking raw database errors, provider responses, secrets, or
    internal implementation details to end users.
-   Handle external API timeouts, unavailable providers, malformed
    responses, and rate limits.
-   Prevent duplicate submissions where appropriate.
-   Use safe, clear error messages.
-   Log security-relevant administrative actions through the approved
    audit mechanism.
-   Do not claim that a broker UID, payment, webhook, or premium grant
    succeeded until the server/backend confirms it.

------------------------------------------------------------------------

## 9. Git and environment-file handling

The project does not currently have a GitHub repository.

When the user approves Git setup: 1. Inspect whether the folder is
already a Git repository. 2. Inspect `.gitignore`. 3. Ensure
`.env.local` is ignored before staging files. 4. Check that no secrets
are already tracked or staged. 5. Initialize local Git only if needed.
6. Do not invent or configure a GitHub remote. 7. Ask the user for the
repository URL or wait until they create the repository. 8. Never commit
`.env.local`, service-role keys, provider secrets, tokens, or
credentials.

If `.env.local` has already been committed or exposed, simply adding it
to `.gitignore` is not enough. Stop and explain the required cleanup and
credential-rotation steps before proceeding.

------------------------------------------------------------------------

## 10. Testing and completion standards

For each approved phase: - Run the relevant lint and TypeScript checks
where configured. - Run focused tests for changed behavior. - Run a
production build when appropriate for the phase. - Test responsive
behavior for UI work. - Test loading, empty, invalid, and failure
states. - Verify authorization boundaries for protected features. - Do
not mark a phase complete if its checks are failing without clearly
reporting the failures.

Do not claim that an integration works based only on a successful page
render. For external services, distinguish between: - UI implemented -
Server integration implemented - Credentials/configuration verified -
Sandbox/test flow verified - Production flow verified

------------------------------------------------------------------------

## 11. Suggested phase plan

This is a proposed sequence, not permission to begin all phases. Review
the uploaded workflow and UI reference first, then confirm the final
sequence with the user.

1.  **Discovery and project inspection** --- inspect the Velour folder,
    reference project structure, current dependencies, environment
    variable names, existing Supabase integration, and supplied
    documents. Do not change files.
2.  **Project foundation** --- establish or refine the folder structure,
    shared configuration, design tokens, base layout, and reusable
    primitives.
3.  **Public-facing pages** --- implement the approved public/landing
    experience.
4.  **Authentication and account foundation** --- Clerk Discord OAuth
    and profile/session integration.
5.  **Authenticated application shell** --- navigation, responsive
    layout, and dashboard foundation.
6.  **Broker verification** --- implement and test Bitunix, Errante, and
    FPG as separate verification paths.
7.  **Learning materials** --- free/premium library and secure access
    enforcement.
8.  **Premium purchase** --- PayMongo checkout, webhook verification,
    idempotent processing, and premium access grant.
9.  **Admin area** --- approved user, UID, materials, purchase, and
    audit workflows.
10. **Hardening and release preparation** --- security review,
    integration testing, responsive QA, error handling, and deployment
    preparation.

The user may change the order or split phases further. Do not combine
phases merely to finish faster.

------------------------------------------------------------------------

## 12. Required response format when working with the user

At the beginning of a new phase, respond with: - **Current phase** -
**What you inspected** - **What you found** - **Proposed scope** -
**Questions/blockers**, if any - **What needs approval**

After a phase, report: - **Completed** - **Files changed** - **Checks
run and their actual results** - **Known issues or incomplete work** -
**Next phase**, without starting it

Keep reports concise but specific. Do not repeat the entire project plan
in every response.

------------------------------------------------------------------------

## 13. First task for Claude Code

When this instruction file is first provided:

1.  Read this entire document.
2.  Do not start coding, install packages, edit files, or modify
    Supabase.
3.  Ask the user for the pending Velour workflow document and the UI
    reference file if they have not yet been provided.
4.  Inspect the existing Velour project directory and the specified JJs
    Sportswear POS & IMS directory for structural conventions, without
    modifying either project.
5.  Confirm whether the `.env.local` file exists and whether the
    required Supabase variable names are present, but do not print their
    values.
6.  Check the current Git status and `.gitignore` without initializing a
    repository or adding a remote.
7.  Summarize findings and ask the user to confirm the first
    implementation phase.

**Do not begin implementation until the user has reviewed the discovery
findings and explicitly approved the first phase.**

------------------------------------------------------------------------

## 14. Project decision log

Keep this section updated as decisions are confirmed. Do not overwrite a
confirmed decision without asking.

  -----------------------------------------------------------------------------------------------------------------------
  Topic                               Current decision / status
  ----------------------------------- -----------------------------------------------------------------------------------
  Product                             Velour

  Frontend framework                  Next.js App Router

  Language                            TypeScript

  Styling                             Tailwind CSS

  UI components                       shadcn/ui where appropriate

  Backend                             Existing Supabase project

  Supabase environment                Already connected in `.env.local`

  Authentication                      Supabase Auth with Discord OAuth (confirmed 2026-12-07; replaces Clerk, per
                                      the Velour Flows PDF). No email/password sign-in.

  Broker paths                        Bitunix, Errante, and FPG, each a separate path (confirmed 2026-12-07; FPG is
                                      in scope even though the PDF shows only two)

  First build scope                   Brief scope first: dashboard, broker linking, free/premium materials,
                                      PayMongo, admin. The reference's 10-week program, Quiz Arcade, Weekly
                                      Outlook and Journal are deferred (confirmed 2026-12-07)

  Free-material eligibility           OPEN: PDF says every authenticated account; this brief says eligible
                                      linked accounts. Ask before Phase 7. Since the broker gate, everyone past
                                      sign-in except admins has a verified link, which may settle it

  Bitunix activity data source        Bitunix linking waits for the official Bitunix API (credentials and docs still
                                      to be supplied). The Brokers page shows Bitunix as "not open yet"; the
                                      admin-approved list (claim_bitunix_uid) is not used (decided 2026-12-07)

  Broker linking (Phase 6)            Errante and FPG use the Discord bot's link_errante_uid / link_fpg_uid from the
                                      server, so one verification counts for the website and Discord; the Discord ID
                                      comes from the member's profile, the server ID from DISCORD_GUILD_ID. Links are
                                      mirrored into broker_accounts and logged in qualification_history and
                                      audit_logs. One live account per broker per member; 10 failed tries per hour
                                      pause the form (decided 2026-12-07)

  Broker gate (before Phase 7)        Reverses the brief/PDF rule "broker verification decides eligibility, not
                                      sign-in". Every member except admins must hold a verified broker link (Errante
                                      or FPG; Bitunix is locked out until its API) before any member page opens.
                                      Without one they land on /link (requireLinkedMember in features/app/brokers/
                                      gate.ts). On /link a member gets 3 failed checks an hour; the third signs them
                                      out to /sign-in?error=unverified. "Not now, sign out" goes to
                                      /sign-in?error=unlinked. Both warnings say to register through Velour's IB
                                      link and to ask the team on Discord for it, until the IB links are supplied.
                                      Paused or removed links don't pass. The 14 bot-linked members pass
                                      automatically (approved by the client 2026-12-07)

  Broker schema change (Phase 6)      Applied 2026-12-07 with approval, migration broker_accounts_fpg_and_unique_links:
                                      'fpg' allowed in broker_accounts and qualification_history; unique indexes on
                                      live (broker, broker_uid) and live (profile_id, broker). No functions, policies
                                      or triggers changed

  Landing page (Phase 3)              Ledger layout, chosen on the Impeccable decision page (2026-12-07). One
                                      action: Sign in with Discord (disabled until Phase 4). No Discord invite
                                      button, broker names without referral links, premium mentioned without a
                                      price. Copy stays neutral on free-material eligibility until it is decided

  Auth implementation (Phase 4)       Supabase Auth with Discord (identify, email). proxy.ts refreshes the session;
                                      features/shared/auth/data.ts is the one trusted current-user check. After
                                      sign-in members land on /dashboard (confirmed 2026-12-07)

  Discord profile fields              Synced after each sign-in by the server using SUPABASE_SECRET_KEY, from the
                                      Supabase identity (not user_metadata), in the server-only lib/supabase/admin.ts
                                      (approved 2026-12-07). display_name is only filled when empty

  Disabled accounts                   Signed out and shown "This account has been disabled" on /sign-in; no member
                                      page opens (confirmed 2026-12-07)

  Member area layout (Phase 5)        One centred column under a tab row (Dashboard, Brokers, Library, Premium,
                                      Settings, plus Admin for admins). Sections not built yet open a page that
                                      says so plainly (confirmed 2026-12-07)

  Dashboard (Phase 5)                 Three live status rows read through RLS: broker account, library, premium.
                                      The library row takes no side on free-library eligibility (confirmed 2026-12-07)

  Settings (Phase 5)                  Members can change their display name (2 to 32 characters), saved through RLS;
                                      Discord fields are read-only (confirmed 2026-12-07)

  Landing redesign (pre-Phase 6)      "Lesson stack": a centred bold headline and the Discord button over a fanned
                                      stack of drawn study sheets, the cat climbing the stack (chosen 2026-12-07).
                                      The client's study sheet is a style reference only and is never shown

  Type system                         Manrope 800 for headlines and the "Velour" wordmark (smooth and bold, picked
                                      over Instrument Serif and Newsreader), Instrument Sans text, Caveat for
                                      handwritten chart notes only, Geist Mono data; the pixel cat is the only
                                      pixel element left (2026-12-07)

  Theme switch                        Light/dark toggle in every header; follows the system until picked, saved
                                      per device; switching reveals the new theme as a circle from the button,
                                      modelled on ruwinsjumaoas.vercel.app; instant under reduced motion (2026-12-07)

  Colour                              Black and white plus one red from the study sheets, for chart marks and chart
                                      notes only (2026-12-07)

  Landing copy to confirm             Footer disclaimer ("educational community, not financial advice, trading
                                      carries risk"); Discord invite link, broker sign-up links and premium price
                                      still to be supplied

  Payments                            PayMongo, one-time purchase

  Premium activation                  Verified server-side webhook

  UI direction                        First draft is black and white only. Clean SaaS layout in the manner of
                                      bryllim.com and adrianabelarde.com; Geist + Geist Mono, with Geist Pixel
                                      as an accent only (wordmark, display, small labels). Pixel cat mascot
                                      (source: velour-logo.jpg) is required. Color pass comes later, informed
                                      by the purple pixel reference (velour_final_jusko.html)

  Design skills                       /impeccable, /apple-design, /design-taste-frontend (taste-skill)

  Workflow reference                  `Velour Flows.pdf` (Updated flow, Supabase Auth), received 2026-12-07

  Folder-structure reference          `/Users/roincejumoa-as/Documents/Freelance Project/CCDI/JJs Sportswear POS & IMS`

  GitHub repository                   A remote `origin` already points at github.com/itsruwins/velour-academy.
                                      Nothing has been pushed; confirm with the user before any push

  `.env.local`                        Must be in `.gitignore`; never commit secrets
  -----------------------------------------------------------------------------------------------------------------------
