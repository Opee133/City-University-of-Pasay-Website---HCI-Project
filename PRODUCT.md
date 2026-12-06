# Product

<!-- impeccable:product-schema 1 -->

> Facts come from the harvested current site (`.bunshin/harvest/facts.md`) and the user's answers
> on 2026-12-06. Lines marked **(inferred)** were not confirmed by the user, who was away when this
> was written; they are confirmed or corrected at the direction gate.

## Platform

web

## Stack

Astro (static output), chosen by the user ("if I need to install packages I'm good with it as long
as it's safe and if it makes the website better"). Frontend only: no backend, forms send nothing.

## Users

1. **Prospective students and their parents**, mostly Pasay City residents **(inferred)**, arriving
   on a phone, most often from the university's Facebook page in Facebook's in-app browser
   **(inferred)**. Job: find out what they can study, whether they qualify, how to apply and whom to
   contact, then start the admission test form.
2. **Current students**. Job: find the right office (Registrar, Guidance, OSA, Library, Clinic),
   its contact, and the forms or links they need.
3. **Alumni, partners and the public** (CHED, TESDA, UniFAST, ALCUCOA, the city). Job: verify that
   CUP is a real, established institution and reach the right person.

## Product Purpose

The public website of City University of Pasay (CUP), formerly Pamantasan ng Lungsod ng Pasay,
rebuilt as a UI/UX redesign prototype for an HCI class. It replaces a Google Site where the only
admission path is a QR code, the home page carries no information, and text breaks on phones.
Success: an applicant on a phone can understand the offer and start the admission test form in
under a minute; a student can reach any office's email or phone in two taps; every fault listed in
`FAULTS.md` has a visible fix.

## Positioning

A city-funded university created by Pasay City ordinance on May 26, 1994 to give quality education
at minimal cost to less privileged but deserving students of the city. It is Pasay's own
university: that civic origin, not prestige or rankings, is the claim no neighbouring school can
copy.

## Operating Context

- Admission runs through a College Admission Test Form (2025-2026) and a Graduate Studies
  Admission Test form, today reachable only by QR code (bit.ly short links).
- The Office of Student Affairs, Admissions and Scholarships handles admissions and scholarships
  (osa@cup.edu.ph); the Registrar handles records (registrar@cup.edu.ph).
- Facebook is the university's active channel; the Central Student Council has its own page.
- Offer: 5 colleges, a School of Law, a Graduate School and TESDA short courses (full list in
  `.bunshin/harvest/facts.md`).

## Capabilities and Constraints

- Static site, English only, 7 pages: Home, Academics, Admissions, Student services, Student life,
  About, Contact.
- No backend: the contact form is a front-end prototype (validation and states, no sending). The
  admission test forms link out to the university's existing forms.
- **Undecided facts, never invented:** admission requirements, steps and dates; tuition and fees;
  scholarship criteria; office hours and rooms; news; the academic calendar; enrollment figures.
  Each appears as a labelled placeholder that names the office to ask.
- College names vary across the current site; one name per college is used, from the college's
  own page, and the variants are flagged.

## Brand Commitments

- Name: City University of Pasay (CUP); "formerly Pamantasan ng Lungsod ng Pasay (PLP)" kept as a
  secondary line.
- The seal (green and gold, "Pandayan ng Karunungan", 1994) is the identity. The user asked to
  keep the seal's green and gold, for a "proud civic institution" mood: calm, credible, warm, no
  script fonts.
- The CUP Hymn (Filipino lyrics) and the core values (Commitment to Excellence, Unity in Diversity,
  Professionalism and Integrity) are official text and are quoted exactly.

## Evidence on Hand

- History, vision, mission, core values, hymn, programs with descriptions, officials and office
  staff, contacts: `.bunshin/harvest/text/` and `facts.md`.
- Images (`.bunshin/harvest/img/`, provenance in `sources.json`): the seal, one aerial photograph of
  the campus building, college crests, office logos, partner logos.
- **Absent, must not be fabricated:** photographs of students and campus life, testimonials,
  news items, statistics beyond the 1994 founding figures (384 students, 11 faculty), rankings,
  accreditation levels, board-exam results.

## Product Principles

1. **Apply is never more than one tap away**, on every page and every screen size.
2. **Say what is true, and say what is not known yet.** A labelled placeholder that names the office
   to ask beats an invented number.
3. **Phone first, in a slow in-app browser.** Light pages, real text, no embeds that hijack scroll.
4. **Plain words over office names.** "Get your records" before "Registrar's Office"; full college
   names before acronyms.
5. **Pasay's own university.** The civic origin carries the identity; no stock-photo campus life.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast at least 4.5:1, one H1 per page, alt text on every meaningful image,
visible focus, no text in images, reflow at 320 px, reduced-motion respected. Many visitors are on
low-end Android phones on mobile data **(inferred)**: page weight is an accessibility concern.

## Content decisions (owner, 2026-12-07)
- The redesign carries the current site's content in full; only UI/UX changes. Plain-English rewording is allowed, but no fact is dropped, changed or added.
- No "not published / ask the office" boxes: pages show only what the current site has.
