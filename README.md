# Sarvesh Kumar Roy — Engineering Portfolio

Interactive dual-theme (Light Mode + Dark Mode) personal portfolio for **Sarvesh Kumar Roy**, **Junior AI/ML Engineer at ThirdEye AI (A JBM Group Company)** since **October 2026**, built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

- **Live Portfolio:** `https://roysarvesh.github.io/sarvesh-portfolio/`
- **GitHub:** [github.com/roysarvesh](https://github.com/roysarvesh)
- **LinkedIn:** [linkedin.com/in/sarveshkumarroy](https://www.linkedin.com/in/sarveshkumarroy/)
- **Google Skills:** [Cloud Skills Boost (Diamond League · 43 Badges)](https://www.skills.google/public_profiles/71184704-f99d-4cda-8cc3-6702b5f6c405)
- **Google Developer:** [Developer Profile (Premium Tier · 38 Badges)](https://me.developers.google.com/u/sarveshkumarroy_lingayasviydap)
- **Codeforces:** [@roysarvesh](https://codeforces.com/profile/roysarvesh)

![Animated Profile Card](./public/animated-profile-card.svg)

---

## Core Architecture & Audit Highlights

1. **First-Class Light Mode & Dark Mode:**
   - Instant zero-flash theme initialization in `index.html` respecting `prefers-color-scheme` and persisted under `localStorage` (`sarvesh-portfolio-theme`).
   - Full semantic token palette in `src/index.css` covering surfaces, borders, text contrast (`>= 4.5:1`), inline code pills, interactive SVGs, and canvas visualizations.
2. **Experience & Current Role Spotlight (`ExperienceSection.tsx`):**
   - Highlights **Junior AI/ML Engineer at ThirdEye AI (A JBM Group Company)** (**October 2026 – Present**) alongside AICTE Alteryx SparkED, Celonis Process Mining, Infosys Springboard, 1M1B (OPPO India), and Slash Mark IT internships.
3. **Code-Grounded Repository Descriptions (`portfolioData.ts`, `FlagshipProjectsGrid.tsx`, `ProjectArchitectureDrawer.tsx`):**
   - Every architecture note, file list, and API route for `SolvoGrid`, `EstateMind AI`, `TransitSplit`, `Multi-Agent RL Trading Simulation`, `SentinelIQ`, and `FaceVerify` is grounded strictly in repository files and verified code.
   - Public repository catalog indexes only open public repositories and honestly labels sparse scaffolds or docs-only repositories.
4. **Interactive Architecture & Math Views (`AgenticFlowVisualizer.tsx`, `CreativeAnimationLab.tsx`, `CommandPalette.tsx`):**
   - Animated SVG architecture topology diagrams, pure HTML5 Canvas math/physics workbench with `prefers-reduced-motion` support (`<MotionConfig reducedMotion="user">`), and `/` / `Ctrl+K` quick console.

---

## Local Development

```bash
npm install
npm run dev
npm run lint
npm run build
```
