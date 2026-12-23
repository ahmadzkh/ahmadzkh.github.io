# AGENTS.md: Single Source of Truth (`ahmadzkh.github.io`)

## 1. Project Overview
Personal engineering portfolio for **Ahmad Zaky Humami**, deployed as a static SPA to GitHub Pages (`https://ahmadzkh.github.io`).

- **Branching & Deployment**: Source lives on `main`. Pushing to `main` triggers [deploy.yml](./.github/workflows/deploy.yml), which builds `dist/` and force-pushes static output to `master`.
- **Visual System**: Strictly governed by [DESIGN.md](./DESIGN.md) (**Sumi-Ink Manga Editorial + Motion V2**).
- **Documentation Hub**: Canonical architecture and specs live in [docs/00-index.md](./docs/00-index.md).

## 2. Tech Stack & Conventions
- **Framework**: Vite 8 + React 19 + TypeScript 6.
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with semantic CSS variables in `src/index.css`. Bootstrap is strictly forbidden.
- **Interactive Motion**: GSAP and Lenis are allowed. Optional OGL must be lazy loaded. Respect reduced motion and keep content visible without animation JavaScript.
- **Linter**: Oxlint (`npm run lint`).
- **Strict Copy & Data Hygiene**:
  - Zero em-dash characters anywhere in source code, UI strings, or documentation.
  - Projects of type `internal-enterprise` (such as `BudgetControl`) must NEVER expose external live or repository URLs and must clearly display simulated dummy-data confidentiality notices.
  - Every image asset must be `.webp` (except `.svg` icons, `.pdf` CV, and `.jpg` Open Graph cover), lowercase `kebab-case`, and rendered with explicit `width`, `height`, and anti-CLS aspect containers.

## 3. Verification Commands
```powershell
npm run lint
npm run build
npm run preview
```

## 4. Task & Commit Discipline
- Track execution strictly against [TASK.md](./TASK.md).
- Commit atomically per completed ticket using Conventional Commits (`feat(scope): ... (T-XX)`).
