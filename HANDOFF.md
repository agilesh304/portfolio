# Handoff

_Last updated: 2026-12-26. Update this file at the end of every session. This repo is public: keep private details out._

## Current production state

- https://agilesh-portfolio.pages.dev serves the 2026-12-26 redesign: real previews of every project, charts from the real notebooks, CGPA 8.85.
- **Shipped Work**: MVIT World with a stage that plays five clips, MVIT CODE with a screenshot and dated figures, then NEET Pace, UPI Intelligence and NFC Menu as smaller cards.
- **ML Lab**: gold price (actual against predicted for all 458 test days) and AQI (four models, and what tracks AQI).
- The campus map and the sample leaderboard moved into their case study drawers, beside the NFC flow.
- **The resume is live** at `/assets/Agilesh_S_Resume.pdf`: navbar (desktop and mobile), footer and ⌘K.
- `main` history was rewritten on 2026-12-22 to drop old asset files. Clones made before then should be deleted and cloned again, not pulled or pushed.
- The social card (`public/og-card.png`, 1200x630) shows the window photo, name, tagline and 8.85 CGPA. It keeps the same URL, so LinkedIn, X and WhatsApp may show the old picture until they refetch the page.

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
| 2026-12-26 | `49a4883` | Not-found page added, so a file missing during a deploy is no longer cached for a year |
| 2026-12-26 | `29e8e99` | NFC demo and case study now match the app: the customer types the table number and picks items, no quantities |
| 2026-12-26 | `0c8e644` | Redesign with real project previews, notebook charts, UPI Intelligence added, CGPA corrected to 8.85 |
| 2026-12-22 | `0367cd2` | Tech stack regrouped to match the resume, MVIT World role and focus areas reworded, resume updated |
| 2026-12-22 | `753e846` | New one-page resume, resume buttons back on |
| 2026-12-22 | `55e907d` | Social card redrawn: MVIT World added, coordinates removed |
| 2026-12-22 | `1205e71` | MVIT World and NEET Pace added, campus map, smaller images, contrast, focus handling, resume hidden |
| 2026-12-08 | `7a73872` | Resume PDF no longer cached as immutable |
| 2026-12-08 | `c0801d8` | Longer constellation intro, telemetry clutter removed |
| 2026-12-08 | `4780e50` | First launch |

## Checks run (2026-12-26)

Headless Chrome at 1280px and 375px in both themes: every clip plays, pauses, resumes and stops off-screen; chart by pointer and keyboard; all four drawers with focus return; palette, lightbox, theme toggle; text contrast; page overflow; console. Also layout at 768px and 1024px, reduced motion (no clip is downloaded), and a failed clip download (the poster stays). All passed.
Not tested: real phones, Safari, Firefox, screen readers.

## Verified links (2026-12-26)

HTTP 200: MVIT World, MVIT CODE, NEET Pace, and the `mvit-world`, `neet-pace`, `NFC-Restaurant-menu`, `Gold-Price-Prediction` and `AICTE-AQI-Model-Project-Assignment` repos.
LeetCode returned 403 to an automated request on 2026-12-22; check it in a browser. LinkedIn was not checked.

## Project facts checked against source

**MVIT CODE** (live site, 2026-12-26)
- 74 students ranked, 13 departments, 38,754 solved. They sit in `MVIT_FACTS` with their date. Update both together.
- The public ranks show real names, so do not use that page in a preview.

**UPI Intelligence** (prototype, not in a public repo)
- Order of checks: known payee, merchant code, keywords. It asks the user when nothing matches.
- The demo page runs on scripted sample messages, without the backend. Do not quote figures from it.

**ML notebooks** (public repos)
- Gold: 2,290 rows, 100 trees, 80/20 split with `random_state=2`, test R² 0.989, mean error $1.32 (worked out from the printed predictions).
- AQI: 24,850 rows, 26 cities, random forest test R² 0.845. KNN's 0.77 is worked out from its printed RMSE.

**MVIT World** (public repo `agilesh304/mvit-world`, commit `4d7196b`, 2026-12-22)
- Shipped: Durable Object campus room designed for about 50 players, PeerJS fallback, edge-cached `/api/votes` (5 minutes), Ground League in 4v4, 2v2 and 1v1, Bench Dodge 1v1.
- If a guest leaves a squad match, a bot takes the seat. If a player leaves a 1v1 duel, the match ends; no bot takes over.
- Built with React Three Fiber on Three.js.
- The move from PeerJS put everyone in one shared campus room. No lag measurement was found, so do not claim lower lag.
- Installable, but there is **no service worker**, so do not call it offline-ready. Its stale-app fix is a suggestion, not shipped.
- The global Bench Dodge scorecard was returning no rows in production (`supabase/002_nextgen.sql` pending). Recheck before claiming it.
- Supabase presence counts players on the PeerJS fallback path; the Durable Object room is the default path.

**NEET Pace** (public repo `agilesh304/neet-pace`, 2026-12-22)
- Plain HTML, CSS and vanilla JavaScript modules, `localStorage`, cache-first service worker. **Not** React, TypeScript or Vite.
- 72 chapters split into 227 chunks, 1-3-7-21 recall, no account or backend.

## Size

JS 480 kB on first load (153 kB gzip), plus about 56 kB of overlay code loaded later. React DOM and Framer Motion are most of it.
Clips are fetched one at a time, only while the stage is on screen. Section 01 at 375px is about 2,660px tall.

## Open polish

- The GitHub heatmap makes every day a Tab stop when it loads.

## Next steps

1. When the MVIT World global scorecard works in production, add it to the card and case study.
