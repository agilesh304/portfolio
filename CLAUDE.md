# CLAUDE.md: Agilesh S portfolio ("Silent Orbit")

Live: https://agilesh-portfolio.pages.dev · Repo: https://github.com/agilesh304/portfolio (public)

Read `HANDOFF.md` first for current state. Update it before ending any work session.
`DESIGN_SPEC.md` is the original brief. Where it conflicts with this file (footer clock, coordinates, 0.9s intro, phone number on the resume), this file wins.

## Stack

- React 19, TypeScript (strict), Vite 8
- Tailwind CSS v4 through `@tailwindcss/postcss`. Theme values are CSS variables in `src/index.css`.
- Framer Motion, Lucide React
- Cloudflare Pages, deployed by hand with Wrangler (`npx`, not a dependency). Do not assume a push to `main` deploys; run the command below.

## Commands

```bash
npm run dev
npm run typecheck
npm run build

# Deploy (production)
npm run typecheck && npm run build && npx wrangler pages deploy dist --project-name=agilesh-portfolio --branch=main
```

`&&` does not work in Windows PowerShell 5.1. Use Git Bash, or run the three commands one at a time.

## Layout of the code

- `src/App.tsx`: shell, theme state, toast, and all overlay state (drawer, lightbox, palette, tribute)
- `src/data/*.ts`: all project, journey, ML and sketch content. Change copy here first.
- `src/data/previews.ts`: the project clips and screenshots, with captions and alt text
- `src/data/profile.ts`: live app links and the resume switch (`RESUME_URL`)
- `src/components/`: one file per section, plus the interactive widgets
- `src/lazyOverlay.ts`, `src/hooks/useDialogFocus.ts`: every full-screen overlay is lazy-loaded; the drawer, palette and lightbox also trap focus. Do the same for new ones.
- `public/assets/`: resume PDF, hero image, sketches. Project clips and screenshots are in `public/assets/work/`.
- `public/_headers`: security and cache rules. `public/404.html`: the not-found page

Places that repeat project facts, so update them together: `src/data/projects.ts`, `ShippedWork.tsx`, `CommandPalette.tsx`, `Hero.tsx`, `index.html` meta tags.
The MVIT World map in `src/data/campusMap.ts` is redrawn from that repo's `docs/CAMPUS_BLUEPRINT.md` and `src/core/world/layout.ts`.
`JourneySection.tsx` matches its mobile stack filters to `TECH_STACK` by the exact category label. Renaming a category breaks its filter.

## Design system

Two themes. Orbit Dark is the default; Sketch Light is `data-theme="sketch"` on `<html>`, stored in `localStorage` as `silent-orbit-theme`.

| Token | Orbit Dark | Sketch Light |
| --- | --- | --- |
| `--bg-canvas` | `#0B0D13` | `#F4F0E6` |
| `--bg-surface` | `#121620` | `#FAF7F0` |
| `--text-primary` | `#ECEFF4` | `#1A1D24` |
| `--text-muted` | `#7A8698` | `#5F6775` |
| `--accent-gold` (text, icons, lines) | `#E8B949` | `#7F5B0E` |
| `--gold-fill` (solid fills, dark text on top) | `#E8B949` | `#B8861B` |
| `--accent-ink` | `#5B88F3` | `#2653C2` |
| `--chart-gold` (chart marks only) | `#C49226` | `#AD7D16` |

- Use the variables, never raw hex, except in overlays that are always dark (intro, lightbox, tribute) and text sitting on a photo or clip (`.media-scrim`).
- Small text must reach 4.5:1 contrast on every surface it sits on, including `--gold-wash`. Do not use `--gold-fill` for text.
- Type: Space Grotesk (headings), Inter (body), JetBrains Mono (labels), Noto Sans Tamil (section subtitles).
- Motion is short and quiet. Every animation respects `prefers-reduced-motion`.

## Responsive rules

- `lg` (1024px) and up: split card layouts, clip thumbnails beside the MVIT World stage, five-column sketch grid.
- Below `lg`: each card stacks with its preview on top, and the sketchbook is a horizontal snap-scroll rail.
- Below `sm` (640px): the three "More work" cards are a snap-scroll rail too.
- Below `md` (768px): `MobileDock` shows and the full navbar is hidden. From 768 to 1023px the navbar shows with the stacked cards.
- 375px is the reference phone width. No horizontal overflow, and nothing hidden behind the dock.

## Guardrails (not negotiable)

1. **No AI slop.** No fake live telemetry (including invented latency or player counts), no `FIG. 00 //` HUD bars, no GPS coordinates, no ticking clocks, no purple-blue gradients, no glowing glass cards, no skill percentage bars.
2. **No unverified claims.** Never present a roadmap idea as shipped. Check the live app or its source before writing about a project, even when a brief supplies the wording. Label sample data as sample and estimates as estimates.
3. **Phone number only on the resume.** The owner chose to show it in `public/assets/Agilesh_S_Resume.pdf`. Keep it out of the site UI, code, page metadata, docs, commit messages and every other file.
4. **Human commits.** Short, natural, accurate messages.
5. **Stay light.** No Three.js or WebGL here. Project previews are real captures: short silent clips and WebP screenshots, loaded only when needed. Never show real students' names in one.

## Assets

- Resize before committing: longest useful width about 1600px for the hero and 1400px for sketches, WebP around quality 80.
- Strip all metadata (EXIF, XMP) from photos.
- Clips: H.264, `yuv420p`, no audio, 1.5 MB at most, with a WebP poster. Cloudflare Pages ignores byte ranges, which stops Safari streaming video, so `WorldStage.tsx` fetches each clip whole and plays it from memory. A plain `<video src>` will not play on iPhones.
- Charts plot saved results from the notebooks. Never invent a curve.
- `/assets/*` is cached as immutable for a year. When a file's content changes, give it a new name. The resume PDF is the exception (one hour).
- Keep `public/404.html`. Without it Cloudflare answers a missing file with the home page and the year-long cache, so a visit during a deploy can leave a browser with a broken site.

## Before shipping

1. `npm run typecheck` and `npm run build` pass.
2. Check 1280px and 375px in both themes: each tab state, drawer, palette, lightbox.
3. Check the console and every link you touched.
4. Update `HANDOFF.md`, commit, push `main`, deploy, then load the live site.
