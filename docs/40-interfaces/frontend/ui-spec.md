---
title: Frontend Interface & Kinetic Motion Specification
status: active
owner: Ahmad Zaky Humami
last_verified: 2026-12-25
code_paths:
  - src/index.css
  - src/lib/motion.ts
  - src/components/Navbar.tsx
  - src/components/SakugaPreloader.tsx
  - src/components/HeroSpread.tsx
  - src/components/AchievementStrip.tsx
  - src/components/AboutLanyard.tsx
  - src/components/TableOfContents.tsx
  - src/components/ProjectShowcase.tsx
  - src/components/ProjectDetailModal.tsx
  - src/components/ExperienceAndStack.tsx
  - src/components/CredentialsLedger.tsx
  - src/components/MomentsGallery.tsx
  - src/components/InteractiveLightbox.tsx
  - src/components/ContactFooter.tsx
---

# Frontend Interface Specification

## 1. Navigation & Responsive Shell
- Floating manga pill header (`rounded-full`, `2px` ink border, hard-offset shadow) with direct smooth-scroll anchors (`About`, `Contents`, `Projects`, `Experience`, `Certificates`, `Moments`, `Contact`), live scroll percentage badge (`00%..100%`), Language (`EN`/`ID`), Theme (`Paper`/`Night Ink`), and `CV` download action.
- Accessible mobile drawer sheet below `1024px` (`Escape` closable, centralized `lockScroll()`/`unlockScroll()`, `>= 40-44px` tap targets) plus sticky mobile bottom quick-action bar (`< 768px`).

## 2. Kinetic Motion Choreography (`GSAP` + `ScrollTrigger` + `Lenis`)
- **Once-per-Session Intro (`SakugaPreloader`)**: Terminal card + giant vermilion percentage counter + bounded Sumi-Ink cursor swarm + `<sakuga-progress>`, gated by `sessionStorage` (`azh-intro-v2`) and skipped immediately under `prefers-reduced-motion`.
- **Hero Collage Reveal (`HeroSpread`)**: Transparent Sumi-Ink manga cutout (`zaky-manga-hero.webp`) layered over giant `PORTFOLIO` type. On desktop (`>= 1024px`), GSAP ScrollTrigger pins the hero briefly and expands a 3x2 real-photo collage behind the subject; on mobile, displays a clean non-pinned 3x2 mosaic.
- **Horizontal Milestone Track (`AchievementStrip`)**: Anchored header (never clips) above a pinned desktop horizontal scrub (`01 / 06` .. `06 / 06`) and native horizontal snap scroller on mobile.
- **3D Perspective Coverflow (`CredentialsLedger`)**: 6 verified certificates arranged along `rotateY` + `translateZ` depth with keyboard arrow support, clickable side cards, progress bar, and Lightbox zoom.
- **Scroll Safety**: Centralized ref-counted `lockScroll()`/`unlockScroll()` pauses Lenis whenever `ProjectDetailModal`, `InteractiveLightbox`, `SakugaPreloader`, or mobile drawer is active.

## 3. Accessible Case-Study & Lightbox Modals
- `ProjectDetailModal` presents **Business Understanding**, **Architecture & Key Execution**, role, period, stack tags, and zoomable (`1x`/`1.75x`) screenshots.
- `InteractiveLightbox` handles multi-slide photo inspection with `ArrowLeft`/`ArrowRight`/`Escape`, focus restoration, and NDA watermark protection if an internal project is enabled.

## 4. 4-State UI Resilience
- **Loading**: Aspect-locked skeleton placeholder preventing CLS.
- **Error**: Honest ink-framed error fallback with retry trigger.
- **Empty / Filtered**: Clear message and one-click filter reset.
- **Success**: Full keyboard and pointer parity across Light and Dark modes and EN/ID locales.
