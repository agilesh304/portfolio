# Agilesh S — Silent Orbit Portfolio

https://agilesh-portfolio.pages.dev

Personal engineering & creative portfolio for **Agilesh S** (B.Tech AI & Machine Learning, MVIT Puducherry · Class of 2027).

## Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (Orbit Dark & Sketch Light dual-theme design tokens)
- **Motion & Icons:** Framer Motion + Lucide React
- **Hosting:** Cloudflare Pages (`public/_headers` for security & asset caching)

## Project Structure

```text
├── index.html                  # Fonts, theme boot script, Open Graph & Twitter meta tags
├── public/
│   ├── _headers                # Cloudflare Pages security & immutable cache rules
│   ├── favicon.svg             # Silent Orbit SVG favicon
│   ├── og-card.png             # 1200×630 static social preview card
│   └── assets/                 # Resume, hero photo, sketches, project clips and screenshots (work/)
└── src/
    ├── App.tsx                 # Root shell, theme state, Command Palette & overlays
    ├── index.css               # Dual-theme CSS variables, proportion grid, duotone filters
    ├── data/                   # Typed datasets (projects, previews, campus map, ML Lab, journey, sketchbook)
    ├── hooks/                  # Dialog focus handling
    └── components/             # Navbar, MobileDock, Hero, ShippedWork, MlLab, Journey, Sketchbook, Footer
```

## Local Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
