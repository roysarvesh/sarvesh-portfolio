<p align="center">
  <img src="./public/animated-profile-card.svg" alt="Sarvesh Kumar Roy — Animated Engineering Profile Card" width="100%" />
</p>

# Sarvesh Kumar Roy — Interactive Systems & Creative-Coding Portfolio

An interactive engineering portfolio and browser-native creative-coding workbench showcasing **Agentic AI**, **Data Engineering & Process Mining (Celonis / Alteryx / GCP)**, and **Real-Time Computer Vision (OpenCV / YOLO / MediaPipe)**.

---

## Design & Animation Architecture

### Visual & UX Direction
Synthesizes dark-mode engineering layouts and interactive portfolio craftsmanship inspired by *Making Software*, *Bao To*, *Arthur Chen*, *Sagar Ghosh*, *Janus Tiu*, *Urja Studio*, *Danilo De Marco*, *Seb Neil*, *Quang Dinh*, *Lanternwick*, and *Julia Alvarenga*:
- **3 Switchable Film Grades (`Obsidian`, `Blueprint`, `Phosphor`)** driven by CSS custom properties (`data-grade`) with phosphor scanline mode.
- **Zero-Re-Render Pointer Radial Spotlight Cards** paired with `1px` hairline structural borders and editorial figure numbering (`FIG_001`–`FIG_006`).
- **Command Console (`/` or `⌘K`)** & **`SYSTEMS EXPLORED` ASCII HUD** tracking visitor exploration across interactive sections.
- **IST Live Clock** (`Asia/Kolkata`) and **Kinetic Milestone Marquee**.

### Browser-Native Motion & Simulation Workbench (`#workbench`)
Four 60fps HTML5 Canvas 2D & WebAudio exhibits inspired by open-source animation and MCP creative-coding ecosystems—with zero desktop software installs required:

| Exhibit | Inspiration | Interactive Features |
| :--- | :--- | :--- |
| **01 · Manim Vector Engine** | `ManimCommunity/manim`, `makingsoftware.com` | Fourier square-wave epicycles (`N = 1..9`), Lissajous phase + tangent vector, and De Casteljau cubic Bézier handles |
| **02 · PixelFX Dither Matrix** | `patch-gg/pixelfx`, `baothiento.com` | 4×4 Bayer ordered-dither shader with click-to-drop concentric ripples, plasma interference, and pixel grid controls |
| **03 · Librosa Spectral DSP** | `librosa/librosa`, `AudioInsight` | Dual time-domain oscilloscope + 44-bin Mel spectrum peak-hold analyzer with opt-in WebAudio Cmaj9 chord trigger |
| **04 · 3D Physics + MCP Bridge** | `pmndrs/react-three-rapier`, `ahujasid/mcp-for-blender`, `video-shotcraft` | 10-node 3D bounding lattice with elastic collisions, orbital/gravity toggle, camera cuts, and live JSON-RPC MCP call log |

---

## Core Sections

1. **Hero & Live Agentic Pipeline Visualizer (`#top`)** — Interactive 3-mode SVG DAG (`Agentic MCP Flow`, `Celonis Process Mining`, `OpenCV Vision Pipeline`) with animated packets and per-node transformation telemetry.
2. **Creative-Coding Workbench (`#workbench`)** — Interactive HTML5 Canvas exhibits (`01`–`04`).
3. **Technical Architecture Bento Grid (`#pillars`)** — Filterable stack across **Agentic AI & GenAI**, **Data Engineering & Process Mining**, and **AI/ML & Computer Vision** (zero skill percentage bars).
4. **Interactive Architecture Case Studies (`#projects`)** — 6 flagship systems opening a slide-over **System Blueprint Drawer** with toggleable SVG node graphs and monospace ASCII architecture diagrams.
5. **Verified Qualifications Ledger (`#qualifications`)** — Google Skills (**Diamond League · 27,029 pts · 43 badges**), Google Developer Program (**Premium Tier · Gemini Agent Ready · 38 badges**), Celonis Rising Star, OCI 2025 GenAI & Data Science Pro, Alteryx Core, HackerRank 5-Star SQL, Codeforces `@roysarvesh`, and IJISIE ECC cryptography research paper.
6. **Live GitHub Repository Explorer (`#repositories`)** — Hydrates public repos dynamically from `api.github.com/users/roysarvesh/repos` with curated README fallback.

---

## Embed the Animated Card on Your GitHub Profile (`roysarvesh/roysarvesh`)

Once pushed, you can embed the animated vector banner anywhere in Markdown (including your `roysarvesh/roysarvesh` profile `README.md`):

```markdown
![Sarvesh Kumar Roy Animated Card](https://raw.githubusercontent.com/roysarvesh/sarvesh-portfolio/main/public/animated-profile-card.svg)
```

---

## Local Development

```bash
npm install
npm run dev
```

Run lint and production build verification:

```bash
npm run lint && npm run build
```

## GitHub Pages & CI Deployment

This repository includes:
- `.github/workflows/deploy-pages.yml` — Automatically lints, builds `dist/`, and deploys to **GitHub Pages** on every push to `main`.
- `.github/workflows/codebase-delta-eval.yml` & `.agents/skills/codebase-delta-evaluator/` — Automated post-push codebase delta evaluator.

To serve live on GitHub Pages, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
