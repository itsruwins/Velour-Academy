---
version: 1
slug: "app-member-shell"
primary_target: "app/(member)/layout.tsx"
related_targets: ["features/app/shell", "features/app/dashboard", "features/app/settings", "app/(member)"]
---

## Scope

Signed-in member area (Operate): /dashboard, /brokers, /library, /premium, /settings, and /admin for admins. Members are traders who signed in with Discord; the job is to see at a glance what they can open and the next step to open more. Brokers, Library, Premium and Admin are built in Phases 6 to 9; until then each opens a real page that says plainly it is not open yet. Every status shown is read live from Supabase through row-level security; nothing is invented.

## Direction contract

THESIS: One centred column under a tab row; the dashboard reads like the landing page's membership terms, now filled in with your own status. Refuses the dashboard of stat cards and charts with nothing real to chart.

OWN-WORLD: Grayscale canvas, hairline-ruled label and value rows, Geist Pixel only for the wordmark, the pixel cat beside the greeting, dither badges for anything waiting or locked, solid badges for confirmed.

STORY: The member lands, sees their Discord name, reads three rows (broker account, library, premium) with a badge and a next step each, and moves between sections with the tabs.

FIRST VIEWPORT: Top bar inside a 56rem column: wordmark left, @username and Sign out right. Under it an underlined tab row on the same edges (Dashboard, Brokers, Library, Premium, Settings, Admin for admins). Then the cat at 64px beside "Hello, {name}" at 40px and one muted line, then three ruled status rows: label, one sentence, badge, secondary action. Mobile: the same column at a 16px gutter; the tab row scrolls sideways inside itself, never the page; status rows stack label, sentence, then badge and action on one line.

FORM: Single column, dealt (index 7 of my ordered list), seed:3116d3421e23700b, sketch .impeccable/mocks/decision/shell-column.html. Signature move: the status ledger, the landing page's rows reused as the member's own record, with dither marking every waiting state. Motion: tab underline and press feedback only, 150ms; no entrance animation on a working screen.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md.

## Open

- Free-library eligibility (every signed-in account, or only linked broker accounts) is still open in docs/claude.md; the Library row takes no side.
