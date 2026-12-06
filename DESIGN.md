---
name: City University of Pasay (student redesign prototype)
description: Every program is a destination on Pasay's own route board; applying is the ride you board.
colors:
  board-green: "#0e4d2b"
  board-green-deep: "#08331c"
  sign-gold: "#f4c21b"
  sign-gold-hover: "#ffd23f"
  white: "#ffffff"
  ink: "#111613"
  ink-soft: "#3c4a41"
  paper: "#eef1ec"
  paper-well: "#e2e8e1"
  mint: "#cfe3d5"
  rule: "#b9c6bc"
  alert-red: "#c8102e"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3rem, calc(100cqi / (var(--chars) * 0.5)), 6rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 1.7rem + 2.6vw, 3.75rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "0.01em"
  section:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.75rem, 1.45rem + 1.4vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "0.01em"
  board-name:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.4rem, 1.25rem + 0.7vw, 1.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  title:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.12rem + 0.3vw, 1.3125rem)"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem)"
    fontWeight: 400
    lineHeight: 1.4
  sign-label:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)"
    fontWeight: 800
    letterSpacing: "0.03em"
rounded:
  tag: "4px"
  inner: "6px"
  button: "6px"
  board: "10px"
spacing:
  3xs: "0.25rem"
  2xs: "0.5rem"
  xs: "0.75rem"
  s: "1rem"
  m: "1.5rem"
  l: "2rem"
  xl: "3rem"
  2xl: "clamp(3rem, 2rem + 4vw, 5.5rem)"
  gutter: "clamp(1rem, 0.5rem + 2.5vw, 3rem)"
  board-gap: "clamp(0.75rem, 0.5rem + 1vw, 1.25rem)"
  wrap: "82rem"
  tap: "44px"
components:
  button-sign:
    backgroundColor: "{colors.sign-gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.75em 1.25em"
    height: "44px"
  button-sign-hover:
    backgroundColor: "{colors.sign-gold-hover}"
    textColor: "{colors.ink}"
  button-green:
    backgroundColor: "{colors.board-green}"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    padding: "0.75em 1.25em"
    height: "44px"
  button-green-hover:
    backgroundColor: "{colors.board-green-deep}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.board-green}"
    rounded: "{rounded.button}"
    padding: "0.75em 1.25em"
    height: "44px"
  button-on-green:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
    padding: "0.75em 1.25em"
    height: "44px"
  signboard:
    backgroundColor: "{colors.board-green}"
    textColor: "{colors.white}"
    rounded: "{rounded.board}"
    padding: "clamp(6px, 0.4rem + 0.3vw, 10px)"
  signboard-deep:
    backgroundColor: "{colors.board-green-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.board}"
  destination-board:
    backgroundColor: "{colors.board-green-deep}"
    textColor: "{colors.sign-gold}"
    typography: "{typography.board-name}"
    rounded: "{rounded.inner}"
    padding: "0.625rem 1.125rem"
    height: "44px"
  destination-board-hover:
    backgroundColor: "{colors.board-green}"
  paper-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    padding: "1rem 1.25rem 1.125rem"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inner}"
    padding: "0.625rem 0.75rem"
    height: "44px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.mint}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "0.125rem 0.5rem"
  top-bar:
    backgroundColor: "{colors.board-green-deep}"
    textColor: "{colors.white}"
    height: "60px"
---

# Design System: City University of Pasay (student redesign prototype)

## Overview

**Creative North Star: "The Route Board"**

The site is Pasay's painted enamel route signage turned into a university website. Every college, office and admission form is a destination, and each destination gets a board: deep civic green, a white pinstripe, a thin gold inner rule, and its name in sign-writer capitals. The page ground is a cool green-gray paper; boards sit on it as hard, slightly rounded plates separated by deep gaps. One enormous destination word per screen (the page title on its signboard) carries the page; everything else is small, plain and legible.

The system is built for a phone-first applicant and for low-vision reading. Text is Atkinson Hyperlegible Next at a 1rem-plus base with 1.6 line height; every tap target is at least 44px; every color pair used for text clears WCAG AA, most clear AAA. Facts are tabular and exact. Ornament is limited to what a real sign painter would put on a board: pinstripe, inset rule, crest plate, numbered stop.

Boards are still. Motion is a short, single arrival (lists slide in once with a 40ms stagger) and small hover answers on fine pointers. Nothing loops, nothing parallaxes, and reduced motion shows the same page static.

**Key Characteristics:**
- Deep green signboards with white pinstripe and gold inset rule; gold display capitals on green.
- Big Shoulders Display (uppercase, 800/900) for every sign; Atkinson Hyperlegible Next for every sentence.
- Green is rationed: hero signboard, one emphasis block, and destination boards. Everything else sits on paper.
- Paper cards carry a gold top rule instead of a fill.
- One gold button is the primary action on a screen.
- Red exists only for errors.

## Colors

A two-green civic signage palette with one sign gold, white and a near-black green ink on a cool paper ground. Values are defined once in `src/styles/global.css:46-56`.

### Primary
- **Board Green** (board-green): the signboard fill (`.board`, `global.css:197-202`), the link color (`global.css:62,146`), `.h-section` headings on paper (`global.css:228`), the stop line on About's history route, the green button. White on it is 9.93:1; it reads 8.71:1 on paper and 9.93:1 on white as text.
- **Board Green Deep** (board-green-deep): destination boards (`index.astro:295`, `academics.astro:136`, `contact.astro:121`), the alternate board in long walls (`.board--deep`, `global.css:212`; every other college and office board), the top bar (`Header.astro:72`), footer and phone action bar. White on it is 13.99:1.

### Secondary
- **Sign Gold** (sign-gold): display words on green (5.95:1 on board green, 8.38:1 on deep), the inset rule inside every board (`global.css:206`), the gold top rule on paper cards, the bar borders of header, footer and mobile bar, the primary button fill with ink text (10.96:1), selection and the focus ring (`global.css:63-64,143`). **Gold is never text on paper or white** (1.47:1 and 1.67:1).
- **Sign Gold Hover** (sign-gold-hover): the gold button's hover fill only (`global.css:253`), ink on it 12.67:1.

### Tertiary
- **Alert Red** (alert-red): form error borders and error text only (`AskForm.astro:198,204`). 5.88:1 on white, 5.16:1 on paper.

### Neutral
- **Ink** (ink): all body text on paper and white (16.05:1 on paper, 18.29:1 on white) and button borders.
- **Ink Soft** (ink-soft): secondary text, hints, captions and input borders (8.20:1 on paper, 9.34:1 on white, 7.50:1 on the paper well).
- **Paper** (paper): the page ground (`global.css:59,130`).
- **Paper Well** (paper-well): quiet notice boxes (the Admissions office card, the prototype notice in the contact form) and image placeholders.
- **White** (white): pinstripes, paper cards, inputs, text on green.
- **Mint** (mint): secondary text on green (7.38:1 on board green, 10.40:1 on deep): fact labels, short names, roles, tags, the QR caption.
- **Rule** (rule): hairlines and paper-card side borders on paper (1.77:1 on white: decorative dividers only, never the sole boundary of a control).
- **Translucent white rule** (`rgb(255 255 255 / 0.22)`): hairlines between rows inside boards (`index.astro:388`, `CollegeBoard.astro:165,206`, `OfficeBoard.astro:109,121`).

### Named Rules
**The Gold Lives On Green Rule.** Sign gold is text or a thin line only on green; on paper it appears as a rule, a button fill with ink text, or a focus ring, never as text.

**The Green Ration Rule.** A page gets its title signboard, at most one green emphasis block, and destination boards. Every other block sits on paper. On Home that is the hero, the college destination boards and "Since 1994"; office cards and social links are paper.

**The Red Means Wrong Rule.** Alert red marks an error and nothing else.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow, sans-serif), self-hosted variable WOFF2, weights 700-900 (`global.css:2-17`)
**Body Font:** Atkinson Hyperlegible Next (with Segoe UI, system-ui, sans-serif), self-hosted variable WOFF2, weights 400-700, roman and italic (`global.css:18-41`)

**Character:** A condensed, signage-born uppercase face that fits long college names on a phone board, against a text face drawn for low-vision legibility. The display face only ever shouts names; the text face says everything else.

### Hierarchy
The scale is a fluid clamp ramp, `--step--1` to `--step-5` (`global.css:69-75`); measure is 68ch (`global.css:76`).
- **Display** (900, fitted to board width, 3rem to 6rem, line-height 0.92, uppercase, +0.01em): the page's destination word on its signboard. Size is computed from the longest word so it fills the board on phones: `clamp(3rem, calc(100cqi / (var(--chars) * 0.5)), 6rem)` (`PageHeader.astro:23`, `index.astro:189`; `.display` in `global.css:214-220`). On the home hero at 64rem+ it shares the board with the photo and fits its column (`index.astro:214`).
- **Headline** (900, `--step-4`, 2.25rem to 3.75rem): board titles: college names, office names, "Since 1994", "Still unsure?", "Call or visit", the president's name.
- **Section** (800, `--step-3`, 1.75rem to 2.5rem, uppercase, board green): `.h-section` heads on paper (`global.css:222-229`).
- **Board name** (800, `--step-2`, line-height 1, uppercase): names on destination boards (`index.astro:304-311`); `--step-1` on the smaller Academics jump boards.
- **Sign label** (800, `--step-0` or `--step-1`, uppercase, +0.03em): small display labels inside boards: "Majors", staff list heads, "Call" / "Visit", footer heads.
- **Title** (700, `--step-1`, line-height 1.25, sentence case): text-face titles on paper: form titles, office card names, program names (`--step-2` on college boards).
- **Body** (400, `--step-0`, line-height 1.6): all running text, max 62-68ch.
- **Label** (400 or 700, `--step--1`): fact labels, hints, captions, tags, emails.

Numbers that are data (years, counts, abbreviations, phone numbers) use tabular numerals: `.num, time, table` (`global.css:163`).

### Named Rules
**The Signage Only Rule.** Big Shoulders Display sets names and section heads in uppercase and nothing longer. Sentences, card titles on paper and buttons stay in Atkinson Hyperlegible Next.

**The Fit The Board Rule.** The destination word never drops below the size that fills its board on a phone (3rem floor, width-fitted via container query units on `.board__inner`, `global.css:209-210`).

## Layout

One centered column, `min(100% - 2 * gutter, 82rem)` (`global.css:188-191`), with a fluid gutter of 1rem to 3rem. Boards stack with a tight board gap (0.75rem to 1.25rem, `global.css:96`); major page sections are separated by the large `--space-2xl` step (3rem to 5.5rem). The rhythm is "tight within a route, wide between routes."

Breakpoints are declared steps, not fluid redesigns:
- **64rem**: two-column compositions appear: the home hero puts the campus photo on its right half; the admission card and destination boards sit side by side with the card sticky (`index.astro:206-233`); "Already at CUP?" goes to 3 columns; About's seal sits sticky beside the history.
- **40rem**: card grids go to 2 columns (`index.astro:334`).
- **48rem (below 47.99rem)**: phones. Destination boards stack name over summary, college crests shrink to 64px, the header Apply button moves into a fixed bottom action bar (gold Apply plus Call, `MobileBar.astro`), and scroll padding clears that bar (`global.css:122-124`).

Academics keeps source order: multi-program colleges take a full-width board; single-program colleges use a full-width "single-wide" board with the program beside the name (`CollegeBoard.astro:211-222`). No paired columns that stretch boards.

## Elevation & Depth

The system is flat. Depth is made by material, not light: green plates on paper, the white pinstripe and gold inset rule inside each plate, and deep gaps between plates. There are no drop shadows anywhere in the build.

### Shadow Vocabulary
- **Focus ring** (`box-shadow: 0 0 0 3px var(--ink), 0 0 0 6px var(--sign)`, `global.css:64,152-158`): the only system box-shadow; a double ring, ink then gold, with a transparent outline that forced-colors mode draws.
- **Hover ring on flyers** (`box-shadow: 0 0 0 2px var(--sign)`, `index.astro:412`): a gold ring, not a shadow.

### Named Rules
**The Plates Not Clouds Rule.** Boards and cards never float. Separation comes from fill, pinstripe, rule and gap; a soft drop shadow breaks the world.

## Shapes

Small, hard radii. The outer signboard is 10px; everything inside a board (the pinstripe frame, photos, destination boards, inputs, buttons) is 6px; tags are 4px. Crest plates and route-stop dots are full circles. Paper cards with a gold top rule are square-cornered, which keeps them reading as printed notices rather than plates.

The board frame is a fixed construction (`global.css:196-212`): the green outer plate with 6-10px padding, a 3px white pinstripe border inside it at 6px radius, and a 2px gold outline set `-(3px + 7px)` inward so it runs as an inset rule inside the pinstripe. Destination boards compress it: 2px white border plus a 1px gold outline at `-6px`.

## Components

### Buttons
Sturdy, ink-bordered plates; one gold button per screen is the primary action.
- **Shape:** 6px radius, 3px ink border, min-height 44px, padding 0.75em 1.25em, weight 700, sentence case (`global.css:232-246`).
- **Sign (primary):** gold fill, ink text. Hover lightens to sign-gold-hover.
- **Green:** board green fill and border, white text; hover goes deep.
- **Ghost:** transparent, green text and border; hover underlines.
- **On-green:** transparent, white text and border, used inside boards and the mobile bar; hover underlines.
- **Arrow:** drawn with a CSS mask, never typed (`global.css:257-274`); it nudges 3px right on fine-pointer hover over 160ms. An out-arrow variant marks external links.
- **Active:** presses down 1px.

### Signboard (signature)
The Route Board. Green plate, white pinstripe, gold inset rule, gold display capitals, white subline. Used for each page's title (`PageHeader.astro`), the home hero (with the campus photo inside it at 64rem+), and long walls of college and office boards that alternate green and deep green. College boards add a white circular crest plate with a 3px gold border, mint short-name and notes, programs under white top rules, abbreviation tags outlined in gold, and numbered majors.

### Destination Board
A compact one-line board that is itself a link: deep green, 2px white border, 1px gold rule inset 6px, 6px radius, gold display name with a white summary, min-height 44px (`index.astro:286-316`; also the Academics jump list and the Contact email boards). Hover (fine pointer) lifts the fill to board green and underlines the name.

### Cards / Containers (paper)
- **Paper card with gold top rule:** white fill, 1px rule border, 4px gold top border, square corners, padding 1rem 1.25rem 1.125rem (`index.astro:336-348`). The name is a bold sentence-case text-face title in green, underlined at rest at 45% strength and full on hover or focus; the head's name follows; the email is the last line. The admission card uses a heavier variant: 2px green border, 6px gold top, sticky at 64rem+ (`index.astro:225-234`).
- **Framed paper panel:** white fill, 2px green border, 10px radius, fluid padding; used for About's Mission and the Student life panels.
- **Notice well:** paper-well fill, 2px green border, 6px radius; for plain contact or "prototype" notices.

### Inputs / Fields
- **Style:** white, 2px ink-soft border (9.34:1 on white), 6px radius, min-height 44px, labels bold above the field, hints in ink-soft at `--step--1` (`AskForm.astro:181-205`).
- **Focus:** the system ink-and-gold focus ring.
- **Error:** border and a bold message in alert red; validated on leaving the field, then live.
- **Choices:** radio choices are 44px bordered chips; the checked one takes a green border.
- **Status:** a dashed green box that fades up 6px over 240ms when shown.

### Chips / Tags
Outlined labels inside boards: 1px mint border and mint text at 4px radius; the abbreviation tag uses gold border and text in bold (`CollegeBoard.astro:141-155`).

### Navigation
A sticky deep-green top bar with a 2px gold bottom border, the seal and name at left, bold white links at `--step--1`, and a gold Apply button (`Header.astro:68-123`). The current page is underlined in gold, 3px thick. Below 64rem a bordered Menu toggle opens a stacked list (bars morph into an X over 160ms; Escape and outside-click close it). On phones Apply leaves the header for the fixed bottom action bar.

### Route Stops
A vertical route: 44px gold dots with a 5px green ring on a 6px green line, dated in display capitals (About history, `about.astro:258-294`). Numbered circles (green with gold numerals) mark ordered lists such as the Mission.

### Motion
- **Tokens:** ease `cubic-bezier(0.2, 0.7, 0.2, 1)`, micro 160ms, UI 240ms, stagger 40ms (`global.css:99-102`).
- **Arrival:** list items slide in once from 12px left, 240ms, delayed 120ms plus 40ms per item (`index.astro:267-275`).
- **Hover:** color, underline and arrow nudges only, gated to `(hover: hover) and (pointer: fine)`.
- **Reduced motion:** all animation and transition durations collapse to 1ms (`global.css:280-286`); smooth scrolling only with no-preference.

## Do's and Don'ts

### Do:
- **Do** build every new destination (college, office, form, contact route) as a board: green or deep green plate, white pinstripe, gold inset rule, gold Big Shoulders Display name.
- **Do** keep green to the title signboard, one emphasis block and destination boards per page; put every other block on paper (paper card with a 4px gold top rule, or a framed paper panel).
- **Do** size the page's destination word to its board with the `--chars` fit so it never drops below 3rem on a phone.
- **Do** use one gold button with ink text as the screen's primary action; use on-green or ghost buttons for the rest.
- **Do** use mint for secondary text on green and ink-soft for secondary text on paper.
- **Do** set years, counts, phone numbers and abbreviations in tabular numerals.
- **Do** keep every tap target at 44px or more and gate hover effects to fine pointers.
- **Do** use 160ms or 240ms with `cubic-bezier(0.2, 0.7, 0.2, 1)`; arrivals run once with a 40ms stagger and collapse under reduced motion.
- **Do** draw arrows and icons as CSS masks or inline SVG.

### Don't:
- **Don't** set gold as text on paper or white (1.47:1).
- **Don't** add drop shadows, blur or floating cards; depth is plates, rules and gaps.
- **Don't** use alert red for anything but errors.
- **Don't** set sentences, buttons or paper-card titles in Big Shoulders Display.
- **Don't** put an eyebrow or kicker above a signboard title.
- **Don't** add parallax, scroll-jacking or looping motion.
- **Don't** pair boards in columns that stretch one to the other's height; keep source order and full-width boards.
