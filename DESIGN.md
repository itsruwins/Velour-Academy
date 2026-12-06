---
name: Velour
description: A black-and-white community key, with a pixel cat and 1-bit dither as its only ornament.
colors:
  canvas: "light-dark(#fafafa, #0a0a0a)"
  surface: "light-dark(#ffffff, #121212)"
  raised: "light-dark(#f2f2f2, #1a1a1a)"
  sunken: "light-dark(#ededed, #050505)"
  ink: "light-dark(#111111, #ededed)"
  ink-2: "light-dark(#4a4a4a, #b4b4b4)"
  muted: "light-dark(#6b6b6b, #8f8f8f)"
  faint: "light-dark(#a3a3a3, #5c5c5c)"
  line: "light-dark(#e6e6e6, #232323)"
  line-strong: "light-dark(#cfcfcf, #363636)"
  action: "light-dark(#111111, #ededed)"
  action-ink: "light-dark(#fafafa, #0a0a0a)"
  danger: "light-dark(#111111, #ededed)"
  success: "light-dark(#111111, #ededed)"
typography:
  display-pixel:
    fontFamily: "Geist Pixel, Geist Mono, ui-monospace, monospace"
    fontSize: "4rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  display-pixel-sm:
    fontFamily: "Geist Pixel, Geist Mono, ui-monospace, monospace"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  pixel-close:
    fontFamily: "Geist Pixel, Geist Mono, ui-monospace, monospace"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0em"
  pixel-head:
    fontFamily: "Geist Pixel, Geist Mono, ui-monospace, monospace"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  wordmark:
    fontFamily: "Geist Pixel, Geist Mono, ui-monospace, monospace"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  panel-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  secondary:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  data:
    fontFamily: "Geist Mono, ui-monospace, SF Mono, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
spacing:
  field-gap: "8px"
  stack: "16px"
  panel-y: "20px"
  panel-x: "24px"
  gutter-mobile: "16px"
  gutter: "32px"
  block: "40px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.raised}"
  button-quiet:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
  button-pending:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "44px"
  button-sm:
    typography: "{typography.secondary}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
  button-icon:
    rounded: "{rounded.md}"
    size: "44px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "48px"
  input-disabled:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.muted}"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "20px 24px"
  badge-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 8px"
    height: "24px"
  badge-outline:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 8px"
    height: "24px"
  badge-dither:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 8px"
    height: "24px"
---

# Design System: Velour

## Overview

**Creative North Star: "The 1-Bit Membership Card"**

Velour is a key, not a storefront: a member arrives from Discord, proves who they are, and goes back. The visual world is built to match that errand. It is grayscale, flat and quiet, set in Geist on a near-white or near-black ground that follows the visitor's system theme. Hairlines do the structural work; there is one container, one button pair and one floating shadow. Density is calm but not sparse, closer to a spec sheet than to a marketing page.

The personality lives in two bitmap devices, plus a handful of pixel icons, and nowhere else. The white pixel cat, traced to its own 29 by 32 grid, is the brand's face. The 1-bit Bayer dither, the way monochrome pixel art made its grays, stands in for every gradient and marks anything that is waiting or locked. Geist Pixel speaks for the brand at display size, with smoothing turned off so its square edges stay square. Everything else is plain, legible UI.

This is a black-and-white first draft by the user's instruction. Semantic color roles already exist so a later color pass changes values, not components. Rejected outright in this world: eyebrow or kicker labels above headings, gradient text, hard offset shadows, and glass.

**Key Characteristics:**
- Grayscale only; meaning is carried by fill, icon and wording, never by color.
- Theme follows the system; `data-theme="light|dark"` forces it on the page or any subtree.
- Hairline structure, one container style, one float shadow for overlays only.
- Sharp radius family (4/6/8px).
- Pixel accents only: the mascot, the dither, Geist Pixel at 32px and up, and a small set of pixel icons where the pixel world speaks.
- Geist Mono for data only (UIDs, dates, numbers, tabular figures).

## Colors

A two-ended grayscale with four grounds, four inks and two lines, each defined once as a light/dark pair.

### Primary
- **Ink Black / Paper White** (`action`, currently equal to `ink`): the single filled button in a view, the focus ring, and links. In light mode it is near-black on paper; in dark mode it inverts. Its text partner is **Action Ink** (`action-ink`, equal to `canvas`).

### Neutral
- **Paper Ground** (`canvas`): the page background, and the browser chrome color (theme-color matches it in both schemes).
- **Card Stock** (`surface`): panels, fields, secondary buttons.
- **Lifted Gray** (`raised`): hover fills, disabled fields, skeleton placeholders.
- **Recessed Gray** (`sunken`): wells set below the ground.
- **Ink** (`ink`): headings, body text, solid badges, selection fill.
- **Second Ink** (`ink-2`): body copy that sits under a heading, quiet button labels, outline badge text.
- **Muted Graphite** (`muted`): labels, hints, detail-row keys, meta.
- **Faint Graphite** (`faint`): decoration only. Not for text people need to read.
- **Hairline** (`line`): panel borders, dividers, section rules.
- **Control Line** (`line-strong`): borders on fields, secondary buttons, outline and dither badges; scrollbar thumb.

### Semantic (grayscale in this draft)
- **Danger** and **Success** (`danger`, `success`): both currently equal `ink`. Components already use them (field error ring and text), so the color pass can give them hues without touching markup.

### Named Rules
**The Monochrome Meaning Rule.** No state is told by color alone. Confirmed is a solid fill with an icon, waiting or locked is dither with an icon, error is a stronger border plus an alert icon and a sentence. This holds after color arrives.

**The Swap-Not-Rewrite Rule.** Components reference `action`, `danger` and `success`, never a literal gray, so the planned color pass is a token change. That pass draws on the user's purple pixel-arcade reference; the taste skill installed in this project bans violet and lavender as a page's own color, so resolve that conflict with the user before the pass starts.

**The Declared-Where-Resolved Rule.** Color tokens are declared on `:root` and again on every `[data-theme]` element, because `light-dark()` resolves where the property is declared. Any new color token follows the same pattern.

## Typography

**Display Font:** Geist Pixel (with Geist Mono, ui-monospace fallback)
**Body Font:** Geist (with ui-sans-serif, system-ui)
**Label/Mono Font:** Geist Mono (with ui-monospace, SF Mono), data only

**Character:** One family in three voices. Geist does the reading and the UI with Apple-style optics: tracking tightens as size grows and line height loosens as it shrinks. Geist Pixel is the brand speaking: uppercase for the wordmark, mixed case for section heads, step numerals and closing lines. Geist Mono is the ledger.

### Hierarchy
- **Display Pixel** (400, 48px below 640px rising to 64px, line-height 1, uppercase): the hero wordmark "VELOUR" set as the first line of the page h1. Rendered with font smoothing off, no kerning, zero tracking.
- **Pixel Close** (400, 40px, line-height 1.1, mixed case): a page's closing line; 32px below 640px. Capped near 18ch.
- **Pixel Head** (400, 32px, line-height 1, mixed case): section heads in the ledger's left column ("What is Velour?", "Questions") and step numerals in ordered ledgers.
- **Wordmark** (Geist Pixel 400, 16 / 20 / 32px, uppercase): "VELOUR", optionally beside the mascot at the matching size. The 32px step shares the Pixel Head token.
- **Headline** (Geist 600, 48px / 40px on small screens, line-height 1.05 to 1.1, tracking -0.03em to -0.025em): page headlines. Balanced wrapping.
- **Title** (600, 24px to 32px, line-height 1.3 to 1.15): section headings.
- **Panel Title** (600, 18px, tight leading, -0.01em): the heading inside a panel header.
- **Lead** (400, 18px, 1.55): the sentence under a headline.
- **Body** (400, 16px, 1.6): all reading text, capped around 52 to 62ch. Pretty wrapping.
- **Secondary** (400, 14px, 1.5): field labels, hints, error lines, panel descriptions, detail-row keys.
- **Label** (500, 13px, 1.4): badges and meta. Sentence case; never uppercase-tracked.
- **Data** (Geist Mono 400, 16px or 13px, tabular figures): UIDs, timestamps, amounts, counts.

### Named Rules
**The Sixteen Floor Rule.** Text people read is 16px or larger. 14px and 13px are for labels and meta only.

**The Pixel Restraint Rule.** Geist Pixel appears at 20px or more, on whole-pixel 4px steps, always through the pixel utility (smoothing off), with zero tracking. The one exception is the small 16px wordmark. The ladder is closed: 16 / 20 / 32px for the wordmark, 32 / 40 / 48 / 64px for display (pixel sm / md / lg / xl). The wordmark is uppercase; heads, numerals and closing lines at 32px or more are mixed case. Never set body, labels or controls in it.

**The Ledger Rule.** Geist Mono is for data, not decoration. If a value is not a number, ID or date, it is not mono.

## Layout

A single centered column capped at 72rem (1152px), with 16px gutters on mobile and 32px from the small breakpoint (640px). Content inside the column is left-aligned; reading blocks cap at 52 to 62ch, and hero copy at about 34rem. Vertical rhythm runs on a 4px base: 8px between a label and its control, 16px within a stack, 20px by 24px inside panels, 40px between hero blocks, and 64px between page sections, which are divided by a hairline rather than by a change of ground. Label/value data uses a spec-sheet grid: a 10rem label column beside the value from 640px up, stacked below that. Paired comparisons (light and dark specimens) sit two-up from 1024px. Pages take at least the dynamic viewport height. The signed-in member area narrows the column to 56rem (896px): header, tab row and content share its edges.

## Elevation & Depth

Flat by default. Depth comes from tonal grounds (`canvas` under `surface`, `raised` for hover) and from hairlines, not from shadow. Exactly one shadow exists, reserved for layers that float above the page.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.06), 0 12px 32px -12px rgb(0 0 0 / 0.22)`): menus, popovers, dialogs. Never on panels, cards or buttons.

### Named Rules
**The Hairline-First Rule.** If a surface sits in the page flow, it gets a 1px line, not a shadow. A shadow means "this is floating over something".

**The Stepped Fade Rule.** Fades are built from whole dither bands (sparse to dense, levels 2 to 14 of 16), never from CSS gradients.

## Shapes

A sharp family: 4px for badges and skeletons, 6px for buttons, fields and icon tiles, 8px for panels and specimen frames. Borders are always 1px. Bitmap shapes (mascot, spinner, dither) render with crisp edges at whole-pixel cells: the dither cell is 2px by default, and the mascot stays sharp at heights that are multiples of 32. Dither layers clip to their parent's radius.

## Components

### Buttons
Plain and firm; the press is felt, not animated in.
- **Shape:** gently squared corners (6px), 44px tall (36px small), 24px side padding (14px small), medium weight.
- **Primary:** the action fill with action-ink text. The only filled action in a view. Hover softens the fill to 85%.
- **Secondary:** surface ground, control-line border, ink text. Hover darkens the border toward ink and lifts the ground to raised.
- **Quiet:** no ground or border, second-ink text; hover gives a raised fill and full ink. For toolbars and icon buttons only. Icon buttons are 44px square (36px small).
- **Press:** scales to 0.97 on pointer-down in 75ms; other transitions are 150ms on an expo ease-out.
- **Loading:** the label keeps its width but goes invisible, a pixel spinner sits centered, and the button stays at full contrast while blocking repeat submits. Only a truly disabled button fades (45% opacity).
- **Pending:** an action that exists but is not open yet. Control-line border, full-contrast ink label over a dither-4 fill (ink at 20%), same size and shape as the others. Always used with `disabled` and an `aria-describedby` note beside it saying when it opens. It never takes the 45% fade: waiting is dither plus words, not a faded slab. It may stand in for the view's primary action while that action is closed.
- **Icons:** 18px (1.125em) inside a button. A pixel icon goes on the call to action (see Pixel Icons for where else they appear); Lucide elsewhere.
- **Focus:** the global 2px action-colored outline, offset 2px.

### Chips (Badges)
- **Style:** 24px tall, 4px radius, 13px medium label, optional 14px leading icon.
- **State:** solid ink fill = confirmed (verified, premium); dither over a control-line border = waiting or locked; control-line outline = neutral (free, draft). Always pair the fill with an icon or explicit word.

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** surface.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px hairline.
- **Internal Padding:** 20px vertical by 24px horizontal. A panel header holds a title, an optional description, and at most one control; a hairline separates it from the body. Detail lists inside a panel divide rows with hairlines. Never nest panels.

### Inputs / Fields
- **Style:** 48px tall (textarea at least 112px), 6px radius, surface ground, control-line border, 14px side padding, 16px text. Label always visible above in 14px medium ink.
- **Focus:** border goes to ink with a 1px ink ring added outside it; no outline glow.
- **Error / Disabled:** error swaps the hint for a 14px medium line under the field, led by an alert icon, and gives the field a danger border and ring. Disabled fields take the raised ground and muted text.

### Navigation
- **Style:** an 80px header inside the page column, closed by a hairline: the 20px wordmark (with its cat) at left as the home link, section anchors at right.
- **Links:** 14px medium second ink, 32px apart, no underline; hover goes to full ink in 150ms. Hidden below 640px, where the page is one scroll.
- **Skip link:** an ink pill (6px radius, canvas text) that appears top left on focus.
- **Member tabs (signed-in area):** under a 64px header (80px from 640px) holding the wordmark, the @username in muted 14px and a small secondary Sign out. Tabs are 14px medium muted labels, 48px tall, 24px apart (32px from 640px), with 8px side padding so the focus ring sits inside the tab; the row is pulled out by that 8px so labels stay on the column edge. The current tab goes to full ink with a 2px ink underline under the label; a hairline closes the row (full-bleed on phones, column width above). On phones the row scrolls sideways inside itself and keeps the current tab in view; the page never scrolls sideways.
- **Status ledger (member dashboard):** the spec-sheet rows reused as the member's own record. Each row is label (10rem, muted 14px), one 16px sentence, a badge, and an optional small secondary action, aligned across rows with a subgrid; rows keep one height whether or not they have an action. Dither badge for waiting or locked, solid for confirmed, outline for neutral. Below 640px each row stacks label, sentence, then badge and action on one line.
- **Not-open sections:** a page heading, one intro line and a locked State Notice that says plainly the section opens in a later update. Never a fake preview.

### State Notice (signature)
The empty, locked, error and success states share one shape: a 40px icon tile (6px radius, control-line border; ink border for error; dither fill behind the icon for locked), a 16px semibold title, one or two sentences in second ink capped at 52ch, and up to two actions with the way forward first. Errors announce as alerts, other results as status.

### Mascot and Wordmark (signature)
The white pixel cat, drawn in currentColor from its 29 by 32 grid with crisp edges. The ladder runs on multiples of 32: 16 / 20 / 32px beside the wordmark, 128px on phones and in closing bands, 192px from 1024px and 256px from 1280px in a hero. At 128px and up it stands on a dither ground (a stepped ramp, dense at the bottom) and may blink: the eyelids fill for about 0.2s every 7s. When it appears large on a screen, the wordmark drops its own small cat.

### Pixel Icons (signature)
A small authored set (arrow right, plus, minus on a 9 by 9 grid; lock on a 7 by 7 grid), drawn as crisp-edged SVG in currentColor and sized so each cell lands on whole 2px blocks (18px and 14px). They appear only where the pixel world speaks: the call to action, disclosure rows (plus closed, minus open), and the locked dither badge. Lucide covers every other icon.

### Dither and Pixel Spinner (signature)
The dither is a 4x4 Bayer mask in currentColor, at levels 2 to 14 of 16, used as texture behind locked or pending content and as a stepped ramp at the base of a page. The pixel spinner lights eight cells around a 3x3 ring in turn (800ms loop) and stops under reduced motion. A dither ground may rise into place once on load: four hard steps over 360ms, starting half drawn so the dense bands show on the first frame. It is off under reduced motion. Skeletons are raised blocks with a gentle pulse, sized to the content they replace.

## Do's and Don'ts

### Do:
- **Do** keep every view to one filled primary button; everything else is secondary or quiet.
- **Do** carry state with fill plus icon plus words (solid = confirmed, dither = waiting/locked, outline = neutral).
- **Do** use the dither ramp (levels 2 to 14, 2px cells) wherever a fade is wanted.
- **Do** set the mascot at heights that are multiples of 32 and pixel type on the closed ladder (16 / 20 / 32 / 40 / 48 / 64px).
- **Do** mark an action that is not open yet with the pending button plus a note that says when it opens, never with a faded button.
- **Do** put UIDs, dates and amounts in Geist Mono with tabular figures.
- **Do** declare new color tokens on `:root, [data-theme]` with `light-dark()` so forced themes work on subtrees.
- **Do** keep reading text at 16px or more and give every field a visible label.

### Don't:
- **Don't** put eyebrow or kicker labels above headings.
- **Don't** use gradient text or CSS gradient fades.
- **Don't** use hard offset shadows, or any shadow on in-flow surfaces; the float shadow is for overlays only.
- **Don't** use glass or backdrop blur.
- **Don't** nest panels.
- **Don't** introduce color in this draft; change token values in the color pass instead of adding literals to components.
- **Don't** set body text, labels or controls in Geist Pixel, or render it with smoothing on.
- **Don't** animate pixel devices smoothly; motion moves in hard steps and stops under reduced motion.
- **Don't** use `faint` for text people need to read.
