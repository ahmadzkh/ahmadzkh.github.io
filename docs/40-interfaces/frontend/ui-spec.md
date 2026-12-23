---
title: Frontend Interface & Interactive Lightbox Specification
status: active
owner: Ahmad Zaky Humami
last_verified: 2026-12-23
code_paths:
  - src/index.css
  - src/components/Navbar.tsx
  - src/components/SakugaPreloader.tsx
  - src/components/CompanyWatermark.tsx
  - src/components/ProjectShowcase.tsx
  - src/components/InteractiveLightbox.tsx
---

# Frontend Interface Specification

## 1. Navigation & Responsive Shell
- Single-row desktop header (`h-16`) with direct anchors to existing sections (`Projects`, `Experience`, `Credentials`, `Contact`) and Sakuga toggles for Language (`EN`/`ID`) and Theme (`Paper`/`Night Ink`).
- Accessible mobile drawer sheet below `768px` (`Escape` closable, focusable controls, `>= 44x44px` tap targets) with a 450ms close transition, plus a compact bottom quick-action bar.
- The chosen language persists under `azh-lang`; when absent, Indonesian browsers default to ID. With no saved theme, the page follows the system color preference.

## 2. Interactive Screenshot Lightbox
- Accessible modal dialog (`role="dialog"`, `aria-modal="true"`) supporting multi-slide project inspection.
- Controls: Previous/Next buttons, keyboard `ArrowLeft`/`ArrowRight`/`Escape`, click-to-zoom (`1x` <-> `1.75x`), manga page counter (`PAGE 01 / 04`), and per-slide technical captions.
- Confidentiality guard: Projects marked `internal-enterprise` stamp a tiled diagonal corporate watermark over both thumbnail and zoomed Lightbox stages, disable right-click/drag/save shortcuts, veil the stage on window blur, display a concise single-line NDA label, and hide all external demo/repository links.
- Page-load preloader: `SakugaPreloader` runs `<sakuga-progress>` on every page load/refresh before lifting smoothly to trigger the Hero staggered entrance.

## 3. 4-State UI Resilience
- **Loading**: Paper-tone aspect-locked skeleton placeholder preventing Cumulative Layout Shift (CLS).
- **Error**: Honest ink-framed error fallback with slide title (never substituting an unrelated project's screenshot).
- **Empty / Filtered**: Accurate item count feedback and one-click filter reset.
- **Success**: Full interactive keyboard and pointer parity across Light and Dark modes.
- Featured project media retains a 16:10 frame on desktop. On screens narrower than 640px, Progate records appear as a collapsed list rather than a wide table.
