# DESIGN_SPEC.md — Agilesh S ("SILENT ORBIT")

## 1. Core Identity & Design Philosophy
- **Subject:** Agilesh S — B.Tech AI & Machine Learning student at Manakula Vinayagar Institute of Technology (MVIT), Puducherry (Class of 2027, CGPA: 8.86).
- **Aesthetic Concept:** "Silent Orbit" — a calm fusion of a hand-drawn graphite proportion sketchbook and a deep-space star chart.
- **Audience Priority:** Recruiters and hiring engineers first (instant scan, verified links, 1-click resume, zero clutter), creative builders on X/Twitter second (tactile craft, interactive mini-demos, authentic sketchbook).
- **Strict Anti-Generic Rules:**
  - NO purple-blue AI gradients, NO glassmorphic neon cards, NO floating 3D blobs, NO skill percentage bars (`80% React`).
  - NO unverified claims: for MVIT CODE, do NOT claim AI-based monitoring, automated recommendations, or unbuilt institutional analytics. For NFC Smart Restaurant Menu, label 30% speed and 80% miscommunication reductions explicitly as estimated workflow impact.
  - NO personal phone number anywhere in the UI, metadata, or contact links.

## 2. Color Tokens (Dual Theme: Orbit Dark Default ↔ Sketch Light Toggle)

### Orbit Dark Mode (Default)
- `--bg-canvas`: `#0B0D13` (Deep observatory charcoal-indigo, never pure `#000000`)
- `--bg-surface`: `#121620` (Elevated card surface)
- `--bg-surface-hover`: `#181E2B`
- `--grid-line`: `rgba(232, 236, 244, 0.045)` (Faint 32px artist proportion grid)
- `--border-subtle`: `rgba(232, 236, 244, 0.10)`
- `--border-strong`: `rgba(232, 185, 73, 0.45)`
- `--text-primary`: `#ECEFF4` (Soft starlight white)
- `--text-secondary`: `#9AA4B2`
- `--text-muted`: `#7A8698`
- `--accent-gold`: `#E8B949` (Primary highlight: constellation nodes, active states, verified metrics)
- `--accent-ink`: `#5B88F3` (Secondary accent inspired by blue ballpoint ink cross-hatching)

### Sketch Light Mode ("Pondy Paper")
- `--bg-canvas`: `#F4F0E6` (Warm textured sketchbook paper)
- `--bg-surface`: `#FAF7F0`
- `--bg-surface-hover`: `#EFE9DB`
- `--grid-line`: `rgba(28, 30, 36, 0.06)` (Light pencil grid)
- `--border-subtle`: `rgba(28, 30, 36, 0.12)`
- `--border-strong`: `rgba(28, 30, 36, 0.35)`
- `--text-primary`: `#1A1D24` (Deep graphite lead)
- `--text-secondary`: `#4E5563`
- `--text-muted`: `#5F6775`
- `--accent-gold`: `#7F5B0E` (Dark ochre for text and lines, 4.5:1 on light paper)
- `--gold-fill`: `#B8861B` (Ochre for solid fills under dark text)
- `--accent-ink`: `#2653C2` (Classic blue ballpoint ink)

## 3. Typography & Bilingual Micro-Headers
- **Display / Headings:** `Space Grotesk` (weights 500, 600, 700, tight tracking `-0.025em`)
- **Body Copy:** `Inter` (weights 400, 500, crisp line-height `1.65`)
- **Telemetry / Tags / Code:** `JetBrains Mono` (weights 400, 500, uppercase micro-labels)
- **Tamil Script Pairing:** `Noto Sans Tamil` (subtle, low-opacity bilingual section markers next to English titles: e.g., `01 · SHIPPED WORK / படைப்புகள்`, `02 · ML LAB / ஆய்வகம்`, `03 · JOURNEY / பயணம்`, `04 · SKETCHBOOK / ஓவியங்கள்`, `05 · SIGNAL / தொடர்பு`)

## 4. Signature Visual Elements & Motion Rules
- **Background Proportion Grid:** Subtle 32px × 32px CSS grid background across the canvas with sparse, slow-drifting star dots (canvas or lightweight SVG, `prefers-reduced-motion` compliant, zero lag on low-end laptops).
- **Hero Silhouette Treatment (`hero-silhouette.webp`):**
  - Framed inside a clean 1px bordered viewport with tiny corner crosshairs (`+`).
  - CSS Filter (Orbit Dark): `grayscale(100%) contrast(1.22) brightness(0.82)` combined with a warm radial gold glow (`rgba(232, 185, 73, 0.16)`) and subtle indigo tint overlay so the neon green cast disappears completely and reads like an editorial night-window frame.
  - CSS Filter (Sketch Light): `grayscale(100%) contrast(1.3) brightness(1.02)` with `mix-blend-mode: multiply` over `#F4F0E6` so it looks like a graphite charcoal study on paper.
- **Handwritten Signature Mark:** Minimal SVG stroke-draw animation replicating the `S. Agilesh` pen signature from his artwork (used in navbar mark and footer sign-off).
- **Subtle Rajinikanth Tribute (2 Restraint-First Touches):**
  1. First-visit intro (session-stored, max 0.9s, instant skip on click/scroll): a sparse monochrome-to-gold dot-matrix constellation briefly aligns into `AGILESH S` before fading seamlessly into the hero.
  2. Easter Egg: Clicking a tiny 4-point gold star in the footer OR typing `superstar` in the `⌘K` palette triggers a crisp 1.5s golden star-field flash and reveals a minimal tribute note (*"Quiet presence. Loud craft."*).

## 5. Verified Content & Links
- **Name:** Agilesh S
- **Headline:** Quiet observer. Real-world builder.
- **Subhead:** B.Tech AI & ML student at MVIT, Puducherry (Class of 2027). I sketch ideas on paper and build practical software & ML systems through code and AI.
- **Key Proof Strip:** `8.86 CGPA` · `Class of 2027` · `UIP 17 Shortlisted` · `Puducherry, IN`
- **Coordinates:** `11.94°N · 79.80°E`
- **Public Links (NO phone number):**
  - Email: `agilesh304@gmail.com` (1-click copy + mailto)
  - GitHub: `https://github.com/agilesh304`
  - LinkedIn: `https://www.linkedin.com/in/agilesh-s-252b5a290`
  - LeetCode: `https://leetcode.com/u/agilesh304/`
  - CodeChef: `https://www.codechef.com/users/agilesh304`
  - HackerRank: `https://www.hackerrank.com/profile/agilesh304`

### Section 01: Shipped Work (`படைப்புகள்`)
1. **MVIT CODE — Campus Coding Performance Platform (Flagship)**
   - Role: Project Lead / Developer (ByteBreakers)
   - Live URL: `https://bb-campus-platform.vercel.app/`
   - Stack: `React`, `Python`, `FastAPI`, `Supabase` (migrated from earlier `Firebase/Firestore`)
   - Verified Capabilities: Coding activity tracking workflows, student performance dashboards, department-wise rankings, leaderboards, student profile management/search, coding platform integration, institutional monitoring.
   - Interactive Mini-Widget: Embedded filterable mini-leaderboard preview (filter by `All`, `AI & ML`, `CSE`, `IT` using clearly labeled sample UI data) + "Read Case Study" slide-over drawer.
2. **NFC Smart Restaurant Menu Ordering System**
   - Role: Team Leader (Mar–Apr 2025)
   - Stack: `React`, `Firebase`, `NFC`
   - Impact (explicitly labeled as estimated workflow impact): ~30% faster order processing, ~80% reduction in kitchen miscommunication.
   - Interactive Mini-Widget: 4-step clickable flow (`1. Tap NFC` → `2. Digital Menu` → `3. Order Placed` → `4. Kitchen Synced`) showing real-time state transition.

### Section 02: Machine Learning Lab (`ஆய்வகம்`)
1. **Gold Price Prediction** — Microsoft / Edunet Foundation / AICTE
   - Pipeline: `EDA` → `Feature Eng` → `Random Forest` → `Hyperparameter Tuning`
   - Metric: Reported $R^2 = 0.98$
   - Stack: `Python`, `Pandas`, `NumPy`, `Scikit-learn`
   - Repo: `https://github.com/agilesh304/Gold-Price-Prediction`
2. **Air Quality Index (AQI) Prediction** — Shell India / Edunet Foundation / AICTE
   - Pipeline: `Environmental EDA` → `Preprocessing` → `PM2.5 / PM10 / NO₂ Modeling`
   - Stack: `Python`, `Pandas`, `NumPy`, `Scikit-learn`
   - Repo: `https://github.com/agilesh304/AICTE-AQI-Model-Project-Assignment`

### Section 03: Journey, Recognition & Stack (`பயணம்`)
- **Milestones (Chronological):**
  - `2026` — Shortlisted, **Unisys Innovation Program (UIP 17)** (National-level innovation challenge)
  - `Feb 2026` — **SCIMIT '26** 16th Project EXPO, MVIT Puducherry (*Automated Students Coding Activity Tracker*)
  - `Jan 2026` — **AI IGNITE** National Level 36-Hour Hackathon, SMVEC (*"Research to Real-World Impact!"*)
  - `Sep 2025` — **Technovation 2K25**, Mailam Engineering College — **Consolidated Prize** (Paper Presentation)
  - `Certifications` — **AWS Academy Graduate (Machine Learning Foundations)** · **HackerRank Python (Basic)**
- **Categorized Tech Stack (No percentage bars):**
  - Languages: `Python`, `SQL`, `Java (Learning)`
  - ML & Data: `Scikit-learn`, `Pandas`, `NumPy`, `Random Forest`, `PySpark (Fundamentals)`
  - Web & Backend: `React`, `FastAPI`, `REST APIs`, `HTML/CSS`
  - Databases: `Supabase`, `Firebase / Firestore`, `MySQL`
  - Workflow & Tools: `Git`, `GitHub`, `VS Code`, `Jupyter`, `Cursor`, `Antigravity IDE`
- **Live Coding Footprint:** Clean GitHub contribution calendar (`agilesh304`) + direct profile pills (LeetCode, CodeChef, HackerRank).

### Section 04: The Sketchbook (`ஓவியங்கள்`)
- Horizontal gallery / masonry strip with 6 curated pieces:
  1. `Radha & Krishna` — Graphite on grid paper
  2. `Dr. A.P.J. Abdul Kalam` — Graphite study + Tamil quote (*"நீ எண்ணுவது விண்ணாக இருந்தாலும், உன் உழைப்பால் உன்னை வந்து சேரும்"* — *"Even if what you dream is the sky, your effort brings it to you"*)
  3. `Superstar Rajinikanth` — Graphite portrait (`Sep 2021`)
  4. `Starboy` — Blue ballpoint pen cross-hatching
  5. `Peacock` — Color & brush study
  6. `Portrait Study` (Spider-Man or SK) — Graphite on grid paper
- Lightbox zoom on click with medium tag and caption.

### Section 05: Command Palette (`⌘K`) & Footer (`தொடர்பு`)
- `⌘K` opens quick jump menu: Sections, Open Live MVIT CODE, Copy Email, Download Resume, Toggle Orbit/Sketch Mode, Open GitHub/LinkedIn, and hidden `superstar` trigger.
- Footer: Direct email copy button, social/coding links, Pondicherry live IST clock, traced `S. Agilesh` signature, tiny clickable gold star Easter egg.