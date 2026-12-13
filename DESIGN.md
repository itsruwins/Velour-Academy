---
name: Velour
description: A black-and-white community key, set in a heavy sans over a light one, with drawn study sheets, one chart red, and a pixel cat.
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
  accent: "light-dark(#d4372a, #f0604f)"
  paper: "light-dark(#fbfaf7, #141414)"
  paper-line: "light-dark(#ebe7df, #242424)"
typography:
  display-xl:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  display-lg:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  display-md:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  display-sm:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  wordmark:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  row-title:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  panel-title:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  secondary:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  data:
    fontFamily: "Geist Mono, ui-monospace, SF Mono, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  hand-lg:
    fontFamily: "Caveat, Bradley Hand, cursive"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1
  hand-md:
    fontFamily: "Caveat, Bradley Hand, cursive"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1
  note-lg:
    fontFamily: "Caveat, Bradley Hand, cursive"
    fontSize: "1.625rem"
    fontWeight: 600
  note:
    fontFamily: "Caveat, Bradley Hand, cursive"
    fontSize: "1.3125rem"
    fontWeight: 600
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  sheet: "12px"
  sheet-lg: "16px"
spacing:
  field-gap: "8px"
  stack: "16px"
  panel-y: "20px"
  panel-x: "24px"
  gutter-mobile: "16px"
  gutter: "32px"
  block: "40px"
  section: "64px"
  landing-section: "80px"
  landing-section-lg: "112px"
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
  study-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "20px 24px 24px"
  closing-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet-lg}"
    padding: "48px 24px 176px"
---

# Design System: Velour

## Overview

**Creative North Star: "The 1-Bit Membership Card"**

Velour is a key, not a storefront: a member arrives from Discord, proves who they are, and goes back. The visual world is built to match that errand. The interface is grayscale, flat and quiet, on a near-white or near-black ground that follows the visitor's system theme. Headlines and the wordmark are set in Manrope at 800, tight and confident, and everything people read or press is set in Instrument Sans. Hairlines do the structural work: there is one UI container, one button pair and one floating shadow. Density is calm but not sparse, closer to a spec sheet than to a marketing page.

The personality comes from two materials, and each has its own job. The **pixel world** is the brand's face and its sense of waiting: the white pixel cat, traced to its own 29 by 32 grid, is the brand's face and its only pixel brand element; the name beside it is plain Manrope. The 1-bit Bayer dither marks anything that is pending or locked and builds stepped fades. A few pixel icons sit where that world speaks. The **study sheet** is the material members actually study: a drawn chart on graph paper, inked in black, with one red for the key level and handwritten notes in Caveat. It is the client's own study-sheet style, used as illustration and never as page chrome. Everything else is plain, legible UI.

The interface is still black and white by the user's instruction. Semantic color roles already exist, so a later color pass changes values, not components. The one red is not UI color: it belongs to the drawings. Rejected outright in this world: eyebrow or kicker labels above headings, gradient text, hard offset shadows, and glass.

**Key Characteristics:**
- Grayscale interface; meaning is carried by fill, icon and wording, never by color. The one red lives only inside drawn charts.
- Theme follows the system; `data-theme="light|dark"` forces it on the page or any subtree.
- Manrope 800 for headlines (36px and up) and the wordmark, Instrument Sans for all text and UI, Geist Mono for data, Caveat only inside study sheets. No pixel type in product UI.
- Hairline structure, one UI container style, one float shadow for overlays only.
- Sharp radius family for UI (4/6/8px); study sheets are softer paper (12/16px).
- Two ornament materials with separate jobs: pixel (the mascot, dither for pending or locked, pixel icons) and graph paper (study sheets only).

## Colors

A two-ended grayscale with four grounds, four inks and two lines, each defined once as a light/dark pair, plus one illustration red and the two tones of graph paper.

### Primary
- **Ink Black / Paper White** (`action`, currently equal to `ink`): the single filled button in a view, the focus ring, and links. In light mode it is near-black on paper; in dark mode it inverts. Its text partner is **Action Ink** (`action-ink`, equal to `canvas`).

### Secondary
- **Study-Sheet Red** (`accent`): the red pen from the client's study sheets, lightened in dark mode. It marks the key level in a drawn chart (the point-of-control bar and line, a retest dot, the highlighted candle or release bar, the closing sheet's baseline) and colors the handwritten notes that name it. It is never used on buttons, links, focus rings, badges, borders or UI text.

### Neutral
- **Paper Ground** (`canvas`): the page background, and the browser chrome color (theme-color matches it in both schemes).
- **Card Stock** (`surface`): panels, fields, secondary buttons.
- **Lifted Gray** (`raised`): hover fills, disabled fields, skeleton placeholders.
- **Recessed Gray** (`sunken`): wells set below the ground.
- **Ink** (`ink`): headings, body text, solid badges, selection fill, and the ink of drawn charts.
- **Second Ink** (`ink-2`): body copy that sits under a heading, quiet button labels, outline badge text.
- **Muted Graphite** (`muted`): labels, hints, detail-row keys, meta.
- **Faint Graphite** (`faint`): decoration only. Not for text people need to read.
- **Hairline** (`line`): panel borders, dividers, section rules.
- **Control Line** (`line-strong`): borders on fields, secondary buttons, outline and dither badges; scrollbar thumb.
- **Graph Paper** (`paper`) and **Graph Rule** (`paper-line`): the warm off-white ground of a study sheet and its 24px grid lines and edge. Sheets only.

### Semantic (grayscale in this draft)
- **Danger** and **Success** (`danger`, `success`): both currently equal `ink`. Components already use them (field error ring and text), so the color pass can give them hues without touching markup. The study-sheet red is not a danger color and must not stand in for one.

### Named Rules
**The Monochrome Meaning Rule.** No UI state is told by color alone. Confirmed is a solid fill with an icon, waiting or locked is dither with an icon, error is a stronger border plus an alert icon and a sentence. This holds after color arrives.

**The Red Pen Rule.** `accent` is ink on a drawing, not paint on the interface. If the element is not a mark or a handwritten note inside a study sheet, it is not red. Use one red mark (plus its note) per chart: the level the lesson is about.

**The Swap-Not-Rewrite Rule.** Components reference `action`, `danger` and `success`, never a literal gray, so the planned color pass is a token change. That pass draws on the user's purple pixel-arcade reference; the taste skill installed in this project bans violet and lavender as a page's own color, so resolve that conflict with the user before the pass starts.

**The Declared-Where-Resolved Rule.** Color tokens are declared on `:root` and again on every `[data-theme]` element, because `light-dark()` resolves where the property is declared. Any new color token follows the same pattern.

## Typography

**Display Font:** Manrope 800 (with ui-sans-serif, system-ui)
**Body Font:** Instrument Sans (with ui-sans-serif, system-ui)
**Label/Mono Font:** Geist Mono (with ui-monospace, SF Mono), data only
**Wordmark:** Manrope 800, mixed case "Velour"
**Hand:** Caveat 600 (with Bradley Hand, cursive), study sheets only

**Character:** A heavy geometric sans leading a light, warm one. Manrope at 800 reads loose at display size, so its tracking tightens as size grows (-0.02em at 36px to -0.035em at 72px) and line height closes toward 1. Instrument Sans does all reading and UI, with Apple-style optics: line height loosens as size shrinks. Mono is the ledger, and Caveat is the hand that annotates a chart.

### Hierarchy
- **Display XL** (Manrope 800, 72px, line-height 1.04, -0.035em): the landing hero h1 and the /sign-in h1 from 640px. Centred on the landing hero, capped near 18ch (14ch on phones).
- **Display LG** (800, 52px, line-height 1.06, -0.03em): the same h1s on phones.
- **Display MD** (800, 48px, line-height 1.05, -0.025em): section heads on the landing, member page titles (page heading, dashboard greeting) and the closing line from 640px.
- **Display SM** (800, 36px, line-height 1.1, -0.02em): the same heads on phones, the large wordmark, and step numerals in the "how to get in" ledger at every width.
- **Row Title** (Instrument Sans 600, 20px, line-height 1.4): the name of a row in a label-and-rows section (Library, Sign in with Discord), and settings section titles.
- **Panel Title** (600, 18px, tight leading, -0.01em): the heading inside a panel header.
- **Lead** (400, 18px, 1.55; 20px on the landing hero from 640px): the sentence under a headline.
- **Body** (400, 16px, 1.6): all reading text, capped around 36rem to 62ch. Pretty wrapping.
- **Secondary** (400, 14px, 1.5): field labels, hints, error lines, panel descriptions, detail-row keys, header links.
- **Label** (500, 13px, 1.4): badges and meta. Sentence case; never uppercase-tracked.
- **Data** (Geist Mono 400, 16px or 13px, tabular figures): UIDs, timestamps, amounts, counts.
- **Wordmark** (Manrope 800, -0.03em, mixed case "Velour"): 16 / 20 / 36px, beside the pixel cat at 16 / 20 / 32px (the name runs a step larger than the cat, since lowercase sits shorter than the cat's full height). 20px in every header.
- **Hand** (Caveat 600): sheet titles at 36px (32px on phones and on side sheets), chart notes at 21px in chart units (26px on phones, where the sheet is drawn small).

### Named Rules
**The Sixteen Floor Rule.** Text people read is 16px or larger. 14px and 13px are for labels and meta only.

**The Heavy Display Rule.** Manrope 800 appears at 36px or more, only on the four display steps (36 / 48 / 52 / 72px), with tracking that tightens as size grows (-0.02em to -0.035em). The one exception is the wordmark at 16 and 20px. Below 36px a heading is Instrument Sans semibold, and body and UI always stay Instrument Sans.

**The One Pixel Cat Rule.** The cat is the only pixel element of the brand. No pixel type in product UI: no pixel wordmark, heads, numerals or labels. Pixel icons, dither and the spinner stay as functional devices for calls to action, disclosure, pending and locked states. Geist Pixel survives only as a specimen on the styleguide page and is not preloaded.

**The Hand-on-Paper Rule.** Caveat appears only inside a study sheet, as a title or a note on the drawing. It never sets UI text, headings outside a sheet, or anything people need to read to act.

**The Ledger Rule.** Geist Mono is for data, not decoration. If a value is not a number, ID or date, it is not mono.

## Layout

A single centered column capped at 72rem (1152px), with 16px gutters on mobile and 32px from the small breakpoint (640px). Vertical rhythm runs on a 4px base: 8px between a label and its control, 16px within a stack, 20px by 24px inside panels, and 40px between hero blocks. Member and utility pages separate sections by 64px; the public landing gives each section 80px of top and bottom padding (112px from 640px), with a hairline rule rather than a change of ground between sections. Label/value data uses a spec-sheet grid: a 10rem label column beside the value from 640px up, stacked below that. Pages take at least the dynamic viewport height. The signed-in member area uses the same 72rem column as the landing: header, tab row and content share its edges, and its sections use the Label-and-Rows layout.

**Landing composition.** The first viewport is centred: the display h1, one lead line capped at 34rem, and the Discord sign-in with its note, over a stage of three study sheets fanned at about -6, 0 and 6 degrees (side sheets at 92% scale, behind the front sheet). On phones the same stack keeps a narrower fan and a shorter stage, and the page clips the stack sideways rather than scrolling. Below the fold, "What is Velour?" opens with its head and two lead paragraphs, then the Market Lenses block across the same two columns. Every other section is label-and-rows: the display head in an 18rem left column from 1024px (stacked above the rows below that), and the content ruled into hairline rows on the right, each row a 10rem name column, a sentence capped at 36rem, and an optional badge. The page closes on a graph-paper sheet holding the closing line and the action again. Content outside the hero stays left-aligned.

**Utility pages (/sign-in).** An outer gutter wraps an inner 72rem column, so the content's left edge lines up with the header's wordmark (144px in from the window at 1440px, 16px at 390px). The text block inside caps at 36rem, and the dither ground with the 128px cat sits in normal flow at the bottom of the page.

## Elevation & Depth

Flat by default. Depth comes from tonal grounds (`canvas` under `surface`, `raised` for hover) and from hairlines, not from shadow. Interface layers have exactly one shadow, reserved for things that float above the page. Study sheets are drawn objects and may lie on one another.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.06), 0 12px 32px -12px rgb(0 0 0 / 0.22)`): menus, popovers, dialogs. Never on panels, cards or buttons.
- **Sheet** (`box-shadow: 0 1px 2px rgb(0 0 0 / 0.05), 0 24px 48px -24px rgb(0 0 0 / 0.28)`): soft and centred, never offset. Only on study sheets stacked over one another in the hero. A single sheet lying in the flow (the closing sheet) has its edge line and no shadow.

### Named Rules
**The Hairline-First Rule.** If a UI surface sits in the page flow, it gets a 1px line, not a shadow. A shadow means "this is floating over something": a menu over the page, or one sheet of paper over another.

**The Stepped Fade Rule.** Fades are built from whole dither bands (sparse to dense, levels 2 to 14 of 16), never from CSS gradients. The graph-paper grid is drawn with hard-stop gradient lines; that is ruling, not a fade, and is the only gradient in the system.

**The Two Materials Rule.** Dither is for the pixel world: pending and locked states, stepped fades, and the ground the large mascot stands on (as on /sign-in). Graph paper is for study sheets only: never a page, section or panel background. Do not mix them on one object.

## Shapes

A sharp family for the interface: 4px for badges and skeletons, 6px for buttons, fields and icon tiles, 8px for panels and specimen frames. Borders are always 1px. Study sheets are paper, a step softer: 12px on the hero sheets, 16px on the large closing sheet, each with a 1px graph-rule edge. Bitmap shapes (mascot, spinner, dither) render with crisp edges at whole-pixel cells: the dither cell is 2px by default, and the mascot stays sharp at heights that are multiples of 32. Dither layers clip to their parent's radius.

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
- **State:** solid ink fill = confirmed (verified, premium); dither over a control-line border = waiting or locked; control-line outline = neutral (free, draft, "On Discord"). Always pair the fill with an icon or explicit word.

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
- **Public header (landing):** 72px tall inside the page column, no closing hairline. The 20px wordmark (with its cat) as the home link, the section anchors right beside it, a quiet 36px theme toggle, and a small secondary Sign in button at the far right. Links are 14px medium second ink, 28px apart, no underline; hover goes to full ink in 150ms. Anchors hide below 640px, where the page is one scroll; Sign in stays.
- **Utility header (/sign-in):** 80px, the wordmark and the theme toggle at the far right, closed by a hairline.
- **Theme toggle:** a quiet 36px icon button in every header, just left of the sign-in or sign-out action (8px from it). It shows the pixel moon in light and the pixel sun in dark, and its label names the switch ("Switch to dark theme"). The site follows the system setting until someone picks; the choice is saved on that device and applied before first paint, so a dark-mode choice never flashes light. Switching plays a reveal: the new theme grows over the old page as a soft-edged circle from the click point (the button's centre on a keyboard press), clearing an 8px blur as it goes, over 2s on the expo-out curve so most of the sweep lands early; the icon turns in from -40deg. Clicks pass through while it runs. Under reduced motion the theme swaps instantly with no reveal or turn.
- **Skip link:** an ink pill (6px radius, canvas text) that appears top left on focus.
- **Member header (signed-in area):** the public header's shape: 64px (72px from 640px), the wordmark, then from 768px the member sections inline beside it like the landing anchors (14px medium second ink, 36px tall, 12px side padding; the current one goes to full ink with a 2px rounded ink underline just below), and at the right the @username in muted 14px (from 1024px), the theme toggle and a small secondary Sign out. Below 768px the sections drop to their own row under the header: 48px tall muted labels with 8px side padding, the current one in ink with a 2px underline, closed by a full-bleed hairline; the row scrolls sideways inside itself and keeps the current tab in view.
- **Link screen (/link):** the gate every member without a verified broker passes through before the member area (admins skip it), built like the landing hero. Header: wordmark, theme toggle, "Not now, sign out". Left column: the Display LG/XL h1 "Link your broker account" and an 18-20px lead, then three numbered steps (24px Manrope 800 numerals), a tries meter between hairlines (three 16px ink blocks, filled while unused, outlined once spent, with "N of 3 tries left this hour") and a locked State Notice about registering through Velour's IB link. Right column (34rem, below the lead on phones): a study sheet holding the form, the cat on its top edge at 64px, a Caveat title "Verify your account" with a red Caveat note, then the Broker Picker and the selected broker's form.
- **Broker Picker:** a radio group of three tiles (Errante, FPG, Bitunix): surface tile, 8px radius, the broker's official mark on its own app-icon tile (40px, 22% corner: white for Errante and FPG, black for Bitunix), name in semibold, a muted 12px status (Referral list, Paused, Removed, Opens soon). The picked tile gets an ink border and ring and a 20px ink check badge top right. Bitunix shows a dashed border, no fill and a 60% mark, and can't be picked. Arrow keys move between tiles as in any radio group; switching brokers starts a fresh form. Broker marks live in public/brokers and are the only full-colour images in the product.
- **Page heading (member area):** a Display SM/MD h1 (36px, 48px from 640px) with one 18px second-ink intro line capped at 40rem.
- **Dashboard hero:** the landing hero's voice. "Welcome back, {name}." in Display LG/XL, one 18-20px lead, a secondary "Manage brokers" button; beside it from 1024px (below it on smaller screens) the Membership Sheet, tilted 1.5 degrees.
- **Membership Sheet:** the member's own study sheet on the graph-paper material (`graphSheet`, shared with the landing sheets): a Caveat title "Your membership", a red Caveat "member since" line, then three ruled rows on `paper-line` (Broker, Library, Premium: muted 14px label, semibold value, the UID's last four in mono) with a red handwritten tick and word beside a confirmed value, and the @username in Caveat at the foot. The cat sits on its top edge at 64px. Facts stay in the text face; Caveat is only for the title and margin notes.
- **Status rows (member dashboard):** below the hero, Label-and-Rows sections ("Your brokers", "Next up"). Each row is a semibold name (8rem), one 16px second-ink sentence, a badge and an optional small secondary action, aligned across rows with a subgrid. Dither badge for waiting or locked, solid for confirmed, outline for neutral. Below 640px each row stacks name, sentence, then badge and action on one line.
- **Not-open sections:** a page heading, one intro line and a locked State Notice that says plainly the section opens in a later update. Never a fake preview.

### Label-and-Rows Section (signature)
Every landing section below the fold: a hairline rule across the column, the display head in the left column, and the content ruled into rows between hairlines on the right. A row is a 20px semibold name, a 16px second-ink sentence capped at 36rem, and an optional outline badge at the right. Ordered steps put a 36px display numeral (tabular) in the name column. Disclosure rows (questions) use the pixel plus and minus.

### Market Lenses (landing)
"One move, four ways to read it": one example gold (XAU/USD) session on a CPI day, read through the library's four subjects (macroeconomics, statistical data, orderflow, options flow). Left column (18rem from 1024px): a 24px Manrope 800 h3, one 16px line, then the lenses as a tab list, each a semibold name over a muted question, with a 6px square marker that turns accent when selected. The selected lens gets a full line-strong border on the surface ground. Below 1024px the four lenses sit in a 2x2 grid, each with a hairline border so it reads as a tap target. Right column: a study sheet holding a Caveat title and accent note for the lens, an outline "Example data" badge, and the session chart. The chart has the price line in ink, a strip under it (faint volume; delta bars in the orderflow lens; DXY and 10-year yield lines in the statistical lens), and the lens's own layer of accent marks and Caveat notes: the release line, the COT z-score gauge, absorption at the low, or the strike with its open-interest ladder. The COT gauge sits in the right margin, from −3 to +3, in five zones named the way Velour names COT positioning: extreme short exposure (below −2), short exposure (−2 to −1), neutral (−1 to +1), long exposure (+1 to +2) and extreme long exposure (above +2). The reading's zone is tinted in the accent and named in Caveat beside it. A pointer or arrow keys move a hairline crosshair across the 15-minute bars, and a mono readout line under the chart gives the time, price and the lens's reading (minutes after the release, DXY and the 10-year yield, delta, or distance to the strike). Under the sheet sit the lens's sentence (18px, 36rem) and an "In the library" list of three ruled topics. When the lens changes, its chart layer draws in from the left (700ms, clip-path, expo-out) and its words settle from a 4px blur (450ms). Under reduced motion both swap instantly. All numbers are made up, and the sheet always says so.

### Study Sheet (signature)
A drawn page from the client's study notes, used as illustration and always `aria-hidden`. Graph-paper ground (24px grid in `paper-line` on `paper`), a 1px graph-rule edge, a 12px corner, 20px by 24px padding (28px by 32px from 640px). It holds a Caveat title, an optional red Caveat subtitle, and one SVG chart drawn in ink: a price line (2.5px, round caps), volume or release bars in ink at 15%, a dashed level (1.5px, 7/6 dash), and exactly one red key level with its red handwritten note. In the hero, three sheets stack: the front sheet centred with the cat peering over its top edge at 64px, two side sheets behind at 92% scale, rotated about 6 degrees each way, showing only a titled strip (titles drop on phones). They carry the Sheet shadow.
- **Fan-in:** once on load the sheets open from a neat centred stack (`sheet-fan`: from translate -50% 1.5rem, rotate 0, scale 0.96 to each sheet's own transform) over 700ms on the expo ease-out, after a 120ms delay. The keyframe animates Tailwind's separate `translate`, `rotate` and `scale` properties and has no end frame, so each sheet ends on the transform written in its markup.
- **Hover:** from 640px, hovering the stage spreads the side sheets a little further (about 2 more degrees and a few percent outward) over 500ms.
- **Reduced motion:** the fan-in is motion-safe only; under reduced motion the sheets render already fanned.
- **Closing sheet:** the page's close is one large sheet (16px corner, no shadow) holding the Display SM/MD closing line and the sign-in action, with a rising ink price line over a red baseline in its lower right, ending under the cat at 64px.

### State Notice (signature)
The empty, locked, error and success states share one shape: a 40px icon tile (6px radius, control-line border; ink border for error; dither fill behind the icon for locked), a 16px semibold title, one or two sentences in second ink capped at 52ch, and up to two actions with the way forward first. Errors announce as alerts, other results as status.

### Mascot and Wordmark (signature)
The white pixel cat, drawn in currentColor from its 29 by 32 grid with crisp edges. The ladder runs on multiples of 32: 16 / 20 / 32px beside the wordmark; 64px when it climbs a study sheet (peering over the hero's front sheet, standing at the top of the closing sheet's line), with no dither ground; 128px on phones and on utility pages, 192px from 1024px and 256px from 1280px when it stands on a dither ground (a stepped ramp, dense at the bottom). Wherever it appears at 64px or more it may blink: the eyelids fill for about 0.2s every 7s. When it appears at 128px or more on a screen, the wordmark drops its own small cat.

### Pixel Icons (signature)
A small authored set (arrow right, plus, minus on a 9 by 9 grid; lock on a 7 by 7 grid), drawn as crisp-edged SVG in currentColor and sized so each cell lands on whole 2px blocks (18px and 14px). They appear only where the pixel world speaks: the call to action, disclosure rows (plus closed, minus open), and the locked dither badge. Lucide covers every other icon.

### Dither and Pixel Spinner (signature)
The dither is a 4x4 Bayer mask in currentColor, at levels 2 to 14 of 16, used as texture behind pending or locked content (pending button, dither badges, locked state tiles) and as a stepped ramp at the base of a utility page. The pixel spinner lights eight cells around a 3x3 ring in turn (800ms loop) and stops under reduced motion. A dither ground may rise into place once on load: four hard steps over 360ms, starting half drawn so the dense bands show on the first frame. It is off under reduced motion. Skeletons are raised blocks with a gentle pulse, sized to the content they replace.

## Do's and Don'ts

### Do:
- **Do** keep every view to one filled primary button; everything else is secondary or quiet.
- **Do** carry state with fill plus icon plus words (solid = confirmed, dither = waiting/locked, outline = neutral).
- **Do** set headlines in Manrope 800 on the display steps (36 / 48 / 52 / 72px) with tracking tightening as size grows, and everything else in Instrument Sans.
- **Do** keep the red to one key level and its note per drawn chart.
- **Do** use graph paper only as the ground of a study sheet, and dither only for pending, locked and stepped fades.
- **Do** use the dither ramp (levels 2 to 14, 2px cells) wherever a fade is wanted.
- **Do** set the mascot at heights that are multiples of 32 and the Manrope wordmark at 16 / 20 / 36px beside the cat at 16 / 20 / 32px.
- **Do** mark an action that is not open yet with the pending button plus a note that says when it opens, never with a faded button.
- **Do** put UIDs, dates and amounts in Geist Mono with tabular figures.
- **Do** declare new color tokens on `:root, [data-theme]` with `light-dark()` so forced themes work on subtrees.
- **Do** keep reading text at 16px or more and give every field a visible label.

### Don't:
- **Don't** put eyebrow or kicker labels above headings.
- **Don't** use gradient text or CSS gradient fades.
- **Don't** use hard offset shadows, or any shadow on in-flow UI surfaces; the float shadow is for overlays, the sheet shadow for stacked study sheets only.
- **Don't** use glass or backdrop blur.
- **Don't** nest panels.
- **Don't** use `accent` for UI chrome: buttons, links, focus, badges, borders, errors or UI text.
- **Don't** introduce other UI color in this draft; change token values in the color pass instead of adding literals to components.
- **Don't** set pixel type anywhere in product UI; the cat is the only pixel brand element.
- **Don't** use Caveat outside a study sheet, or graph paper as a page, section or panel background.
- **Don't** animate pixel devices smoothly; pixel motion moves in hard steps and stops under reduced motion.
- **Don't** use `faint` for text people need to read.
