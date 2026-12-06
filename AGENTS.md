# AGENTS.md: maintaining the City University of Pasay site

This is a student redesign prototype of the City University of Pasay (CUP) website: seven static
pages built with Astro. It is not the official site. There is no backend: forms send nothing.

Read these first: `PRODUCT.md` (who the site is for, and the content rules), `DESIGN.md` (the
design system, derived from the code) and `FAULTS.md` (what was wrong with the current site and
how each fault was fixed).

## The content rule, above everything else

The site carries **the current CUP site's content in full, and nothing else**.

- Same facts, clearer words. Never drop, change or add a fact.
- No invented content: no fees, dates, requirements, hours, news or testimonials the university has
  not published.
- No placeholder boxes ("To be announced", "Ask the office"). A fact that is missing is simply not
  shown. `null` in the data means "not published": the component skips it.
- Name variants the university uses are kept and noted, never silently resolved
  (`nameNote` in `src/data/site.ts`).
- Spelling: American English, except the hymn and the motto, which stay in Filipino (`lang="fil"`).

## Where each kind of change is made

| Change | File |
|---|---|
| Any fact: names, emails, phones, address, colleges, programs, offices, staff, leadership heads | `src/data/site.ts` (the single source of facts) |
| Program descriptions, college extra facts | `src/components/academics/programs.ts` |
| History, hymn, leadership lists, TESDA TVI | `src/components/about/about-facts.ts` |
| Colors, type, spacing, radii, motion, shared primitives (`.board`, `.btn`, `.display`, `.h-section`, `.arrow`) | `src/styles/global.css` |
| Header, footer, phone action bar, page signboard | `src/components/Header.astro`, `Footer.astro`, `MobileBar.astro`, `PageHeader.astro` |
| Page layout and page-only styles | `src/pages/<page>.astro` |
| `<head>`, structured data, skip link | `src/layouts/Base.astro` |
| Images | `public/img/` (WebP), with a row in `public/img/PROVENANCE.md` for each |
| Launch checks | `launch-guard.mjs` |

When the university publishes an admission form's web address, set `url` on that form in
`src/data/site.ts`: the yellow "Start the … Form" button appears on its own, and the launch guard
stops warning about it.

## Design rules (short version; DESIGN.md has the full system)

- **The signature is the destination signboard**: deep green, white pinstripe, gold inner rule,
  name in Big Shoulders Display uppercase. Use the full green board for the page's signboard, the
  college and office destination boards, and at most one emphasis block per page. Everything else
  sits on paper (white cards with a gold top rule, or plain sections).
- Two typefaces only: Big Shoulders Display (page titles, section heads, board names) and
  Atkinson Hyperlegible Next (everything else, including card titles in bold sentence case).
  Both are self-hosted in `public/fonts/`.
- Use the tokens in `global.css`; no raw hex values or one-off spacing in pages.
- Gold (`--sign`) is for actions and signage accents, never for body text on paper.
- Motion is small and quick (160 ms micro, 240 ms UI, `--ease-out`), and every animation has a
  `prefers-reduced-motion` fallback. Never animate layout properties.
- Every tap target is at least 44 px (`--tap`). Every interactive element keeps the global
  `:focus-visible` ring.
- One `<h1>` per page. Meaningful images have descriptive alt text; decorative ones have `alt=""`.

## Commands

```
npm install
npm run dev        # local server at http://localhost:4321
npm run build      # static build into dist/, prints the launch guard's list
npm run preview    # serve dist/
CUP_STRICT=1 npm run build   # production build: fails while any fact is still missing
```

On Windows PowerShell, set the variable first: `$env:CUP_STRICT = '1'; npm run build`.

## Before you push

1. `npm run build` exits 0. Read the launch guard's list.
2. Check every page you touched at 390 px and 1440 px: no horizontal scroll, no clipped titles,
   the main action visible on the first screen.
3. Tab through the page: the focus ring is visible everywhere, and the menu opens, closes on
   Escape and on an outside click.
4. Any new fact traces back to the current CUP site, or to the university in writing.
5. Nothing is committed, pushed or deployed without the owner asking for it.
