# City University of Pasay website: UI/UX faults and fixes

**Site audited:** https://sites.google.com/cup.edu.ph/city-university-of-pasay/home (Google Sites), 7 top-level pages and 24 sub-pages.
**Audited on:** 6 December 2026, in Chrome at 1440 px desktop and 390 px / 375 px mobile.
**Evidence:** screenshots in [`docs/faults/`](docs/faults/). Measurements came from the live DOM and the network panel.
**Method:** each fault is mapped to one of Nielsen's 10 usability heuristics (H1 to H10) and/or a WCAG 2.2 success criterion.
**Severity** uses Nielsen's scale:
- **4 (catastrophe):** blocks a core task.
- **3 (major):** high priority.
- **2 (minor):** low priority.
- **1 (cosmetic):** fix if time allows.

> The **"How we fixed it"** column describes what the finished prototype does. **Status** says whether the fault is fully fixed, or only partly because the university hasn't published the missing fact (the prototype shows the current site's content in full and never invents any). Before/after screenshots are at the end of this file.

## Summary

| Severity | Count |
|---|---|
| 4 (catastrophe) | 5 |
| 3 (major) | 12 |
| 2 (minor) | 10 |
| 1 (cosmetic) | 3 |
| **Total** | **30** |

The three biggest problems:
1. **You cannot apply from the website.** The only admission path is a QR code, and you cannot scan a QR code that is on your own phone's screen.
2. **The home page answers none of a visitor's first questions:** what can I study, how do I get in, what does it cost, who do I contact.
3. **Text is broken on phones**, which is where most visitors arrive from Facebook. Titles are clipped off the screen and set in an unreadable script font.

---

## A. Task failures: admissions and finding information

| # | Fault | Evidence | Heuristic / WCAG | Sev. | How we fixed it | Status |
|---|---|---|---|---|---|---|
| A1 | **The admission forms exist only as QR codes.** On a phone, which is how most applicants arrive, you cannot scan a code shown on your own screen. There is no tappable link and no text URL. | `current-admissions-desktop.png`; the page has 2 QR images and 0 links | H7 Flexibility and efficiency, H2 Match with the real world | 4 | The forms are still reached by QR code, because the current site publishes no web address for them. Each form now has its own large board on the Admissions page with its name, school year and a readable QR code at every screen size, and the Admissions office (OSA) email sits right beside them. The moment the university adds a form's web address (one field in `src/data/site.ts`), a big **"Start the … Form"** button appears, and the build warns until it does. | Partly |
| A2 | **There is no admissions information**: no steps, requirements, schedule, fees or scholarships. The page holds only two QR codes and "(Scan the QR code)". | `online-admission-services` page text | H10 Help and documentation, H6 Recognition over recall | 4 | A dedicated **Admissions** page holds everything the current site publishes: the two admission test forms for school year 2025–2026, the Admissions office (its dean and email), and call and email buttons. No steps, fees or dates are invented, and there are no "to be announced" boxes: those facts are listed in the report as questions for the university. | Partly |
| A3 | **Admissions is hidden.** On laptop-width screens it sits under a "More" dropdown, next to "Student Mandated Organization". It never appears on the home page. | `current-home-desktop.png` (nav: HOME, About Us, OFFERED COURSES, More) | H6 Recognition over recall, H8 Aesthetic and minimalist design | 4 | **Admissions** is a top-level menu item. A gold **Apply** button sits in the header, and on phones in a bottom action bar beside **Call**. Home opens with an **Admission test forms** button in the hero and an "Online admission services" card linking to each form. | Fixed |
| A4 | **The home page has no content about the university.** It shows a welcome banner, a "News and Events" carousel with no news (two program flyers), a video file link, a holiday calendar and four unlabeled seal icons. | `current-home-desktop-full.png` | H8 Aesthetic and minimalist design, H2 Match with the real world | 4 | Home is built around what visitors came for: a hero with the campus photo, what CUP is and the admission action; the admission forms; a signboard for each of the 7 colleges; "Already at CUP?" cards for each office and the student council; key facts since 1994; news and events; and social media and email. | Fixed |
| A5 | **Program details are hidden** inside collapsed accordions on each college page, below a full-screen banner. On mobile the BSBA page is about 70% empty space. | `current-cobm-mobile.png` | H6 Recognition over recall, H8 | 3 | One **Academics** page lists all 7 colleges and 12 programs with every major and description visible, no accordions. A jump list at the top sends you to each college, and each board links back to it and to the admission forms. | Fixed |
| A6 | **The "Offered Courses" summary is an image of text** (a flyer in the home carousel). It can't be searched, zoomed cleanly, read by a screen reader, or copied. | `08-home.png`, `09-home.png` in harvest | WCAG 1.4.5 Images of Text, 1.1.1 | 3 | All program information is real, searchable HTML text. The two flyers are kept on Home as news items with a text caption and full alt text listing every program. | Fixed |
| A7 | **The four "Social Media & Email" icons are all the same seal**, with no visible labels. You can't tell which one is Facebook, Guidance, Registrar or Inquiry without clicking. | `current-home-desktop-full.png`; alt text is "Email" × 3 | H6 Recognition over recall, WCAG 2.4.4 Link purpose | 3 | Labelled links everywhere: Home's "Already at CUP?" cards name each office, its head and its email; the Contact page lists every email by office; social links say "City University of Pasay on Facebook". | Fixed |
| A8 | **"Calendar" shows Philippine public holidays**, not the academic calendar (enrolment, classes, exams). | `current-home-desktop-full.png`; embed source is `en.philippines#holiday` | H2 Match with the real world | 3 | The holiday calendar was **removed** (owner decision): it showed public holidays, not school dates, and the university hasn't published an academic calendar to replace it. | Fixed (removed) |
| A9 | **The site search covers Google Sites pages**, but most content is in images, so searching "nursing" or "tuition" finds little. | — | H7, H9 Help users recover | 2 | Pages are now real text, so the browser's own find and search engines can read them. The Academics jump list gets you to any college in one tap. A site search is out of scope for a static prototype. | Partly |

## B. Mobile and readability

| # | Fault | Evidence | Heuristic / WCAG | Sev. | How we fixed it | Status |
|---|---|---|---|---|---|---|
| B1 | **Titles are clipped off the right edge on phones** ("City Univers…", "College of Business an…", "(formerly Pamantasan ng Lungsod P…"). | `current-home-mobile.png`, `current-cobm-mobile.png` | WCAG 1.4.10 Reflow | 4 | A fluid type scale. Page titles size themselves to fit the board on any screen, and every page was checked at 390 px and 1440 px with no horizontal scrolling and no clipped text. | Fixed |
| B2 | **The display font is a decorative script (Great Vibes) in pure yellow #FFFF00 at 96 px over a photo.** Script lettering is hard to read, especially for long words and low-vision readers. | computed style of the hero heading | H8, WCAG 1.4.3 Contrast (varies over the photo) | 3 | No script fonts. Titles use Big Shoulders Display, a bold signage face, in gold on solid deep green (about 7 to 10:1 contrast). Text never sits on a photo. | Fixed |
| B3 | **Four typefaces** compete: Playfair Display, Great Vibes, Open Sans, and a monospace face for the contact details. | `current-contact-desktop.png`; font-family in page source | H4 Consistency and standards | 2 | Two typefaces with fixed roles: Big Shoulders Display for titles and section heads, Atkinson Hyperlegible Next (designed for low-vision readers) for everything else. Both are self-hosted. | Fixed |
| B4 | **Low-contrast text.** The QR captions are dark grey on dark green (about 1.9:1, against 4.5:1 required). The bright green "(formerly…)" line sits on a mid-tone photo. | `current-admissions-desktop.png` | WCAG 1.4.3 Contrast (Minimum) | 3 | Every text and background pair is computed from the color tokens and meets 4.5:1 for body text and 3:1 for large text and UI. The automated audit reports no contrast problems. | Fixed |
| B5 | **The home page is heavy for mobile data**: 3.3 MB transferred, 47 requests, one 1.45 MB PNG banner. | network panel, home page | Performance (H1, perceived speed) | 3 | Home now loads at most about **0.43 MB in about 12 files** (down from 3.3 MB and 47 requests): WebP images at responsive sizes, lazy-loaded below the fold, two font files and one stylesheet. | Fixed |
| B6 | **Large banners push content below the fold.** Every page starts with a full-width photo and a decorative title box that fills the first phone screen. | `current-home-mobile.png` | H8 | 2 | Compact signboard headers. On a 1280×720 laptop the Home hero, its photo and the main action all fit on the first screen; on phones every page shows its name and purpose first. | Fixed |

## C. Navigation and information architecture

| # | Fault | Evidence | Heuristic / WCAG | Sev. | How we fixed it | Status |
|---|---|---|---|---|---|---|
| C1 | **Navigation labels are inconsistent**: "HOME", "About Us", "OFFERED COURSES", "More" mix all-caps and title case. | header | H4 Consistency and standards | 2 | Short sentence-case labels: Academics, Admissions, Student services, Student life, About, Contact. The current page is underlined in gold. | Fixed |
| C2 | **Jargon in the menu:** COACS, CAS, CONM, COEd and CoBM appear as menu items with no explanation. | nav source | H2 Match with the real world | 3 | Full college names everywhere. Abbreviations (COACS, CoBM…) appear only as a "Short name" label. | Fixed |
| C3 | **The "About Us" page is a grid of 12 plain-text tiles** that look like labels rather than links. It also lists "Board of Regents", "Directors" and "Admission and Scholarship", which have no matching pages in the menu ("Directors and Deans" exists, Board of Regents doesn't). | `current-about-desktop.png`; nav vs tiles | H4, H6, H9 | 3 | One **About** page with real sections (History, The seal, Vision and mission, Core values, CUP Hymn, Leadership, CUP-TESDA TVI) and a row of buttons that jump to each. | Fixed |
| C4 | **Inconsistent college names across pages**: "College of Business Administration" (crest, flyer) vs "College of Business and Management" (college page), and "…Computer Technology" vs "…Computer Studies". | facts.md | H4 Consistency | 2 | One name per college, from a single data file. Where the current site uses a second name, the board says so ("Also called…"), and the report asks the university to confirm the official one. | Fixed |
| C5 | **Student services pages list staff names only**: no description of what the office does, no hours, location or contact. | `student-services__*.txt` | H10 Help and documentation | 3 | Each office on **Student services** shows its full name, head, staff and email (where one exists), clearly laid out. The current site publishes no description, hours or location for the offices, so none are invented; they are in the report's questions. | Partly |
| C6 | **"Student Mandated Organization"** is official jargon for a single item (the Central Student Council). | nav | H2 | 1 | "Student life" in the menu, with the Central Student Council ("Student Mandated Organization") and its Facebook page first. | Fixed |
| C7 | **External links on the Contact page point to a directory for Aurora** (`vymaps.com/PH/Aurora/...`), a different province from Pasay. | contact-us links | H5 Error prevention, credibility | 2 | Removed. The address has a single **Open in Google Maps** button. | Fixed |

## D. Accessibility and semantics

| # | Fault | Evidence | Heuristic / WCAG | Sev. | How we fixed it | Status |
|---|---|---|---|---|---|---|
| D1 | **Images have no alt text**: 3 of 7 on Home, 9 of 9 on Offered Courses, 7 of 7 on Student Services, 4 of 4 on Admissions (including the QR codes). | DOM count per page | WCAG 1.1.1 Non-text content | 3 | Every meaningful image has descriptive alt text (the flyers' alt text lists every program); decorative images have empty alt. | Fixed |
| D2 | **Broken heading structure**: Home has no H1, Admissions has two H1s, History has two H1s ("History", "University History"). | DOM count per page | WCAG 1.3.1, 2.4.6 | 2 | Exactly one H1 per page with headings in order, checked on all 7 pages. | Fixed |
| D3 | **The map embed hijacks scrolling** ("Use ctrl + scroll to zoom the map") and shows a street pin labelled "Pasadena", not the university. | `current-contact-desktop.png` | H3 User control and freedom | 2 | No map embed, so scrolling is never captured. The Contact page shows the full address and an **Open in Google Maps** button. | Fixed |
| D4 | **The contact form is an embedded Google Form** in a different visual style (purple header) that asks you to sign in to Google. | `current-contact-desktop.png` | H4 Consistency, H5 | 2 | A native **Message us** form in the site's own style, with labels, hints, inline validation and success and error states. It sends nothing (no backend); without JavaScript it falls back to an email link to cupinquiry@cup.edu.ph. | Fixed |
| D5 | **No visible focus styling or skip links in the content**, beyond Google's default. | keyboard pass | WCAG 2.4.7 Focus visible | 2 | A clear focus ring on every interactive element (also in Windows high-contrast mode) and a **Skip to content** link on every page. | Fixed |

## E. Visual design and trust

| # | Fault | Evidence | Heuristic / WCAG | Sev. | How we fixed it | Status |
|---|---|---|---|---|---|---|
| E1 | **It looks like a template.** The generic Google Sites theme, plus the same aerial photo reused as the banner of every single page, makes all pages look alike and you can't tell where you are. | captures of every page | H1 Visibility of system status (where am I?), H8 | 3 | A design system from CUP's own identity: the seal's green and gold, turned into destination **signboards** (green board, white pinstripe, gold rule). Each page opens with its own signboard and the current page is marked in the menu. | Fixed |
| E2 | **Decorative green-and-gold diagonal banners** separate every section. They take up space and say nothing. | `current-home-desktop-full.png` | H8 Aesthetic and minimalist design | 1 | The diagonal banners are gone. Sections are separated by space, headings and a thin gold rule; gold is kept for actions and signage. | Fixed |
| E3 | **A "Report abuse" Google footer and the Sites info button** show on every page, and there is no real footer (address, contacts, quick links). | page footer | H4, credibility | 1 | A real footer on every page: address, phone numbers, email, map link, every page, Facebook links, partners and a "not the official site" note. | Fixed |

---

## Before and after

| Page | Before (current site) | After (prototype) |
|---|---|---|
| Home, first screen | ![](docs/faults/current-home-desktop.png) | ![](docs/faults/new-home-desktop.png) |
| Home, full page | ![](docs/faults/current-home-desktop-full.png) | ![](docs/faults/new-home-desktop-full.png) |
| Home, phone | ![](docs/faults/current-home-mobile.png) | ![](docs/faults/new-home-mobile.png) |
| Admissions | ![](docs/faults/current-admissions-desktop.png) | ![](docs/faults/new-admissions-desktop.png) |
| Programs (Offered Courses → Academics) | ![](docs/faults/current-courses-desktop.png) | ![](docs/faults/new-academics-desktop.png) |
| A college on a phone (CoBM) | ![](docs/faults/current-cobm-mobile.png) | ![](docs/faults/new-academics-mobile.png) |
| About | ![](docs/faults/current-about-desktop.png) | ![](docs/faults/new-about-desktop.png) |
| Contact | ![](docs/faults/current-contact-desktop.png) | ![](docs/faults/new-contact-desktop.png) |
| Student services (new layout) | — | ![](docs/faults/new-student-services-desktop.png) |

## Status at a glance

- **Fixed:** 26 of 30 (one of them, A8, by removing the holiday calendar).
- **Partly fixed:** 4 (A1, A2, A9, C5). A1, A2 and C5 need facts only the university can give: the forms' web addresses, the admission steps, and each office's services and hours. A9, a full site search, is out of scope for a static prototype.

## What was not changed
- No backend: the Message us form is front-end only and sends nothing.
- The content is the current site's content in full: same facts, clearer words. Nothing the university hasn't published (fees, dates, requirements, hours, form web addresses) is invented, and there are no placeholder boxes. The missing facts are listed by the build's launch guard and in the final report as questions for the university.
