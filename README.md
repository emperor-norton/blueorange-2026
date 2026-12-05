# blueorange.com (2026)

Static site. No build step: plain HTML, one stylesheet, one script.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `sgs-as.html` | Sutherland · Agent Success |
| `sortly.html` | Sortly |
| `sgs.html` | Sutherland Labs |
| `hired.html` | Hired |
| `tripadvisor.html` | Tripadvisor |
| `udemy.html` | Udemy |

File names match the old site, so existing links keep working. `mzuckman-resume.pdf` stays at the root for the same reason.

## Assets

- `assets/css/site.css`: tokens (colors, 8-based spacing, 2 radii, 3 typefaces) and every component.
- `assets/js/site.js`: smooth scroll, rise-in blocks, scroll-scrubbed figures, outcome count-up, fixed logo tiles (they step aside while the work list or cards pass under them), and the sentence highlight. Respects reduced motion.
- `assets/js/trail.js`: the pixel wake in the home hero. Listens on `#hero`, draws on `#fx`. Pointer devices only; off for touch and reduced motion. Homepage only, on purpose.
- `assets/img/objects/`: the clay objects, normalized to the same visual size on #238DD7.
- `assets/img/work/`, `assets/img/sgs-as/`: case study images as WebP.

## Type

Serif (Newsreader) for headlines, Inter for reading text and UI, IBM Plex Mono for labels. Display weight is 500; the home hero headline is 400. Labels (case-study eyebrows, work-row and card labels) are 14px; small source lines stay 12px.

## Editing

Copy lives in the HTML. The source of truth for copy is the copy deck in the Personal Portfolio project.

- Section: `<h2 class="m-rise">` inside `.prose`.
- Image block: `<figure class="figure m-settle">` with one image, or a `.row` (`r2`, `r3`, `r4`; add `stack` to stack on phones, `phones` to cap width for portrait screens), then a `<figcaption>`.
- Outcomes: `.outcomes` with `.stat` items; `data-to` drives the count-up.
- Home: hero, then `.work-list` (one `.wrow` per case study), then `.how` (How I work, five `.principle` items).
- The same six case studies appear in two places: the home `.wrow` list and the cards at the bottom of each case page. The cards are identical on every page except for the `here` class on the current page's card. The numbers 01 to 06 are the order of the list, and they also appear in each case page's eyebrow. To add, rename or reorder a case study, change `index.html`, all six case pages (eyebrow number and cards), and keep the numbers in step.

## Fonts and scripts

Newsreader 400/500, Inter 300/400/500/600, IBM Plex Mono 500 from Google Fonts. Lenis 1.1.13 from jsDelivr. GA4 tag `G-4ZLMVN0MZH`.

## Versions

The tag `v1-2026-11` marks the site as it was before the December 2026 redesign.
