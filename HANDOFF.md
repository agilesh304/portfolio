# Handoff

_Last updated: 2026-12-22. Update this file at the end of every session. This repo is public: keep private details out._

## Current production state

- https://agilesh-portfolio.pages.dev serves the 2026-12-22 build, with the regrouped tech stack and matching resume.
- Shipped Work: MVIT World and MVIT CODE as mirrored flagship cards, then NFC Menu and NEET Pace as compact cards.
- **The resume is live** at `/assets/Agilesh_S_Resume.pdf`: navbar (desktop and mobile), footer and ⌘K.
- `main` history was rewritten on 2026-12-22 to drop old asset files. Clones made before then should be deleted and cloned again, not pulled or pushed.
- The social card (`public/og-card.png`, 1200x630) shows MVIT World, MVIT CODE, B.Tech AI & ML and 8.86 CGPA, with no coordinates. It keeps the same URL, so LinkedIn, X and WhatsApp may show the old picture until they refetch the page.

## Updating the resume

1. Edit the owner's Canva design and export it as a one-page A4 PDF.
2. Check the text, every link target (including the phone link) and the PDF metadata. Canva copies the design name into the title, which browsers show in the tab, so set it to "Agilesh S - Resume".
3. Save it as `public/assets/Agilesh_S_Resume.pdf`, then build and deploy. Browsers may keep the old PDF for up to an hour.

The phone number on the resume is the owner's choice (guardrail 3 in `CLAUDE.md`). To hide the resume, set `RESUME_URL` to `null` in `src/data/profile.ts`.
Internship dates on it come from the certificates: Shell Feb–Mar 2025, Microsoft Apr–May 2025.

**The resume and the site tell the same story.** Both use four skill groups: Core Languages, ML & Data, Product & AI-Assisted Dev (Vibe Coding), Shipped Stack (AI-Assisted). Change `TECH_STACK` in `src/data/journey.ts`, the filters in `JourneySection.tsx` and the resume together.
- Only Python, SQL and the ML libraries carry the stronger `core` pill. Do not mark AI-assisted tools as core.
- PySpark and MySQL were dropped on purpose. Do not add them back.
- The owner's MVIT World role is "Creator & Product Lead".

## Recent changes

| Date | Commit | Change |
| --- | --- | --- |
| 2026-12-22 | `0367cd2` | Tech stack regrouped to match the resume, MVIT World role and focus areas reworded, resume updated |
| 2026-12-22 | `753e846` | New one-page resume, resume buttons back on |
| 2026-12-22 | `55e907d` | Social card redrawn: MVIT World added, coordinates removed |
| 2026-12-22 | `1205e71` | MVIT World and NEET Pace added, campus map, smaller images, contrast, focus handling, resume hidden |
| 2026-12-08 | `7a73872` | Resume PDF no longer cached as immutable |
| 2026-12-08 | `c0801d8` | Longer constellation intro, telemetry clutter removed |
| 2026-12-08 | `4780e50` | First launch |

What shipped on 2026-12-22:

- **Campus map** (`CampusMapWidget.tsx`): opens as a pencil blueprint in Sketch Light and a constellation in Orbit Dark. Visitors can switch views, tap places, or open the Network diagram.
- **Lightbox**: proportion grid toggle (button or `G`).
- **Images**: about 18 MB down to about 1.2 MB in total, all metadata removed, new filenames.
- **Contrast**: gold, muted and dark-theme ink text now reach 4.5:1.
- **Overlays**: lazy-loaded. The drawer, palette and lightbox trap focus and return it on close.
- **Small fixes**: invented NFC latency removed, "Sample Board" tab label, Gold Price stage stays in view on phones.
- **NFC simulator** now lives in the NFC case study drawer.

## Checks run (2026-12-22)

1280px and 375px, in both themes, in headless Chrome: page overflow, text contrast, image loading, every preview tab, drawer, palette, lightbox (also at 375x667), focus trap and return, theme toggle, console errors, resume file and links, the four stack groups and their phone filters. All passed.
Not tested: real phones, Safari, Firefox, screen readers.

## Verified links (2026-12-22)

HTTP 200: the portfolio, MVIT World, NEET Pace, MVIT CODE, the `neet-pace`, `Gold-Price-Prediction` and `AICTE-AQI-Model-Project-Assignment` repos, CodeChef, HackerRank.
LeetCode returned 403 to an automated request; check it in a browser. LinkedIn was not checked.

## Project facts checked against source (2026-12-22)

**MVIT World** (public repo `agilesh304/mvit-world`, commit `4d7196b`)
- Shipped: Durable Object campus room designed for about 50 players, PeerJS fallback, edge-cached `/api/votes` (5 minutes), Ground League in 4v4, 2v2 and 1v1, Bench Dodge 1v1.
- If a guest leaves a squad match, a bot takes the seat. If a player leaves a 1v1 duel, the match ends; no bot takes over.
- Built with React Three Fiber on Three.js.
- The move from PeerJS put everyone in one shared campus room. No lag measurement was found, so do not claim lower lag.
- Installable, but there is **no service worker**, so do not call it offline-ready. Its stale-app fix is a suggestion, not shipped.
- The global Bench Dodge scorecard was returning no rows in production (`supabase/002_nextgen.sql` pending). Recheck before claiming it.
- Supabase presence counts players on the PeerJS fallback path; the Durable Object room is the default path.

**NEET Pace** (public repo `agilesh304/neet-pace`)
- Plain HTML, CSS and vanilla JavaScript modules, `localStorage`, cache-first service worker. **Not** React, TypeScript or Vite.
- 72 chapters split into 227 chunks, 1-3-7-21 recall, no account or backend.

## Size

JS 484 kB on first load (151 kB gzip), plus about 40 kB of overlay code loaded later. React DOM and Framer Motion are most of it.
Section 01 at 375px is about 2,470px tall.

## Open polish

- The GitHub heatmap makes every day a Tab stop when it loads.
- The case study links for MVIT CODE and NFC Menu go to the GitHub profile, not to a project repo.

## Next steps

1. When the MVIT World global scorecard works in production, add it to the card and case study.
