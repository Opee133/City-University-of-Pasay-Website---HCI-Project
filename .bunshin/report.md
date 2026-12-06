# Final report: City University of Pasay redesign prototype

Pipeline: genjutsu bunshin, standard tier. Date: 2026-12-07.

## 1. Built

Seven static pages, English only, in Astro: `/`, `/academics/`, `/admissions/`,
`/student-services/`, `/student-life/`, `/about/`, `/contact/`.

- **Facts:** all in `src/data/site.ts`, with page-local lists in `src/components/academics/programs.ts`
  and `src/components/about/about-facts.ts`. The content is the current CUP Google Site's
  content in full. The owner's rule is the same facts in clearer words, with no placeholder boxes.
- **Design system:** `src/styles/global.css` holds the tokens and primitives. It is described in
  `DESIGN.md` and `.impeccable/design.json`, both derived from the shipped code.
- **Direction contract:** `.bunshin/direction/contract.md`, direction "Route Board" (proud civic
  institution). The round-2 art-director decisions are in `.bunshin/review/round-2.decisions.md`.
- **Faults and fixes:** `FAULTS.md` lists 30 faults. 26 are fixed and 4 are partly fixed, waiting on
  university facts or out of scope. Before and after screenshots are in `docs/faults/`.
- **Maintenance:** `AGENTS.md`, with `CLAUDE.md` pointing to it.
- **Launch guard:** `launch-guard.mjs`. Every build lists the facts still missing.
  `CUP_STRICT=1` fails the build.

## 2. Verified, with evidence

- **Build:** `astro build` exits 0 with 7 pages. A strict build exits 1 while facts are missing,
  which is the intended behavior.
- **Impeccable detector:** `impeccable detect --json src` returns `[]` (0 findings).
- **Tells audit:** `audit.py --group tells` found nothing in 18 checks.
- **Captures:** `.bunshin/captures/all/*` covers 1440 and 390 full pages, and
  `.bunshin/captures/first/*` covers 1280×720 and 390×664 first screens. All 7 pages have no
  horizontal overflow and no console errors.
- **One h1 per page:** checked in the dist HTML.
- **Contrast, computed from the tokens:**

  | Pair | Ratio |
  |---|---|
  | ink on paper | 16.1:1 |
  | ink-soft on paper | 8.2:1 |
  | ink-soft on white | 9.3:1 |
  | green on white | 9.9:1 |
  | sign on green-deep | 8.4:1 |
  | sign on green | 5.9:1 |
  | white on green | 9.9:1 |
  | mint on green-deep | 10.4:1 |
  | ink on sign | 11.0:1 |

- **Focus:** a global `:focus-visible` ring with a forced-colors fallback. The only
  `outline: none` is `main:focus` (`src/layouts/Base.astro:81`), the skip-link target, which is
  not interactive.
- **Reduced motion:** 4 `prefers-reduced-motion` blocks. No transitions on layout properties
  (checked with grep).
- **Home weight:** at most about 0.43 MB in about 12 files, against 3.3 MB in 47 requests on the
  current site.
- **Verdicts:**
  - Round 1 finish verdict: `fix`. 29 of 30 fixes were resolved. One partial fix and three P2
    regressions remained.
  - Cold eyes: `fix`. 8 points; 6 accepted in full or in part, 2 rejected to keep the signature.
  - Round 2 applied all of them. Recorded in `.bunshin/review/round-2.json`.

## 3. Not verified (UNVERIFIED, hand-over)

| What to run | Pass condition |
|---|---|
| Chrome DevTools > Performance, across the menu and the form | no frame over 16.7 ms |
| The pages at 375, 768 and 1024 px (only 390, 1280 and 1440 were captured) | no horizontal scroll, no clipped content |
| The OS "reduce motion" setting on | the static path runs |
| A real phone in Facebook's in-app browser | the bottom bar, the menu and the QR codes work |
| A screen reader (NVDA or VoiceOver) through Home and Admissions | every link and image reads sensibly |

No reviewer ran a verdict after round 2. Its changes were checked by captures, the detector and
the audit only.

## 4. Left (minor)

- **Home:** the admission card is shorter than the column of college boards beside it. It is
  sticky on desktop, so the gap only shows in a static full-page view.
- **Academics:** single-program colleges are full-width boards with one program, which leaves
  some empty green on wide screens.
- **Where the build differs from the contract** (found by the documenter, recorded in DESIGN.md):
  - Home has no numbered admission route. It was removed because the current site publishes no steps (owner content rule).
  - The hero button reads "Admission test forms", following the owner's copy rule.
  - The "stop lifts 2px" hover was not built.
- **About uses more green than the round-2 rule allows:** the Vision board, the core-value boards and the President board.
- **About craft nits:**
  - The typed "+" and "−" glyphs on the leadership toggle.
  - The mint role label set above the President's name.
- **Deferred:** move `about-facts.ts` and `programs.ts` into `site.ts`. Add a canonical URL and a
  sitemap once there is a domain.

## 5. For the client (questions for the university)

1. The web address of each admission test form. Today they are reachable by QR code only.
2. The official college names, where the current site uses two.
3. The hymn lyrics' spelling.
4. "Redo" in "Ellain Redo, LPT, MAEd": is the spelling correct?
5. Atty. Severo C. Madrona Jr.'s dean posts: the site lists him for both Law and Business.
6. CUP-TESDA TVI contact details.
7. Not published, so not shown:
   - admission steps, requirements, fees and dates
   - each office's services, hours and location
   - an academic calendar
8. The domain, for the canonical URL and the sitemap.

## 6. Cost

- **Tier:** standard. 2 refine rounds: round 1 by page-owner clones from a 5-lens review, and
  round 2 applied by the art director from the verdict and cold eyes.
- **Agents:**
  - research
  - 6 page clones
  - 5 review lenses
  - round-1 refine owners
  - finish verdict and cold eyes
  - documenter
- **Tokens:** the host did not report a total for the run, so none is given.

## 7. Assumptions

- The owner's content decisions (`PRODUCT.md`, "Content decisions"):
  - the video is a poster only
  - the calendar is left out
  - Oresco's title follows each page
  - "Social Studies" everywhere
- American spelling, except the Filipino hymn and motto.

## 8. Modules

```
Modules loaded: orchestration, motion-principles, mobile-principles, desktop-principles, design-audit, tells
Modules not loaded: css-native (not requested; the site uses plain CSS transitions only)
```

How did it come out? One minute, and plain or wrong counts as much as good:
https://github.com/AThevon/genjutsu/issues/new?template=1-output.yml&title=%5Boutput%5D+bunshin&version=4.2.1&host=Claude+Code+plugin&model=claude-opus-5-5
