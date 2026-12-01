---
title: System Overview & Data Architecture
status: active
owner: Ahmad Zaky Humami
last_verified: 2026-12-01
code_paths:
  - package.json
  - vite.config.ts
  - src/App.tsx
  - src/data/projects.ts
  - src/lib/sakuga/register.ts
---

# System Overview

## 1. Runtime Stack
- **Build Engine**: Vite 8 (`base: '/'`) + React 19 + TypeScript 6.
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with semantic tokens in `src/index.css`.
- **Motion & VFX**: 6 local zero-dependency Sakuga VFX Web Components (`button`, `tabs`, `toggle`, `toast`, `tooltip`, `progress`), replacing 21 legacy ReactBits components plus GSAP and Motion.

## 2. Compile-Time Visibility Separation
Project entries use a TypeScript discriminated union:
- `visibility: "internal-enterprise"` forbids `liveUrl` and `repoUrl` via `never` types and mandates `confidentialityNotice` plus dummy-data slide flags.
- `visibility: "public"` requires `liveUrl` and permits optional `repoUrl`.

## 3. Performance & Media Budget
- Target total media footprint under `1 MB` using `.webp` conversion, lowercase `kebab-case` paths, explicit `width`/`height` attributes, `loading="lazy"`, and adjacent-slide preloading in the Lightbox.
