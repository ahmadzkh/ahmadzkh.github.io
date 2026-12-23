# DESIGN.md: Sumi-Ink Manga Editorial + Motion V2

> **Design Read**: Engineer case-study portfolio for technical recruiters and engineering leads. Sumi-Ink Manga Editorial visual language, dial `ENERGY 3 / RHYTHM 3 / MOTION 5`.

## 1. Visual Identity & Style Override (`R-37`)

- **Identity**: Japanese *tankobon* editorial print layout paired with tactile ink motion and a brief, once-per-session intro.
- **Explicit `R-37` Override**: Bold ink panel borders (`2px solid var(--ink-primary)`) and hard-offset cel-shaded drop shadows (`4px 4px 0 var(--ink-shadow)`) are approved as core manga-editorial visual grammar.
- **Restraint Rules**:
  - Zero neon glows, zero gradient text (`bg-clip-text`), zero Aurora background canvases, zero decorative emojis, zero em-dashes.
  - Halftone screentone dot texture is strictly restricted to small focal accent panels (never page-wide).
  - GSAP and Lenis may choreograph scroll and interaction. OGL is optional and must be lazy loaded. Every effect respects reduced motion and leaves content visible without animation JavaScript.

## 2. Color Tokens (WCAG AA/AAA Verified)

| Semantic Token | Tankobon Paper (Light Default) | Night Ink (Dark Mode) | Role & Purpose (`R-31`) |
| :--- | :--- | :--- | :--- |
| `--surface-paper` | `#FAF9F5` | `#121215` | Primary warm manga paper / matte ink canvas |
| `--surface-panel` | `#FFFFFF` | `#1A1A20` | Elevated editorial panel surface |
| `--surface-subtle` | `#F1EFE8` | `#23232B` | Screentone & ledger secondary band |
| `--ink-primary` | `#111114` | `#F5F4EF` | Headlines, panel rules, high-contrast body (>= 14:1 Light, >= 13:1 Dark) |
| `--ink-muted` | `#4A4A54` | `#B2B0BC` | Supporting metadata and secondary copy (>= 7:1 Light, >= 7:1 Dark) |
| `--accent-vermilion` | `#DC2626` | `#EF4444` | Hanko seal accent reserved strictly for primary CTAs, active markers, and `Internal Enterprise` tags |
| `--accent-ink` | `#FFFFFF` | `#111114` | High-contrast label text on vermilion controls |
| `--ink-shadow` | `#111114` | `#000000` | Hard-offset cel shadow color |

### Panel hierarchy
- `panel-hero`: 3px ink border and 8px hard shadow for a single focal spread.
- `panel`: 2px ink border and 4px hard shadow for project cards.
- `panel-quiet`: hairline rule and no shadow for ledgers, education, and skills.
- Vermilion remains reserved for primary actions, active states, and seals.

## 3. Typography System (3 Families, 3 Body Steps)

- **Display (`Anybody Variable`)**:
  - Hero Display `<h1>`: `clamp(2.6rem, 7vw, 5.75rem)`, `font-weight: 800`, italic, `font-stretch: 100%` to `115%`, `line-height: .95`.
  - Section Heading `<h2>`: display family with distinct scale and editorial hierarchy.
- **Primary Sans (`Plus Jakarta Sans`)**:
  - Body Copy: `1rem` (`text-base`), `line-height: 1.65`, `max-w-[65ch]`, `text-wrap: pretty`.
  - Secondary / UI Meta: `0.875rem` (`text-sm`).
- **Technical Mono (`JetBrains Mono`)**:
  - Reserved strictly for dates, page counters (`PAGE 01 / 04`), stack tags, and status badges (`tabular-nums`, `0.8125rem` / `13px` minimum above the fold; `12px` allowed only for 1-2 word status tags below the fold).

## 4. Layout Rhythm & Interactive Standards

- **Dial**: `ENERGY 3 / RHYTHM 3 / MOTION 5`.
- **Composition Variety**:
  1. Asymmetric 12-column Hero Spread (8-col thesis + 4-col active PT GBC status panel with subtle halftone).
  2. Tiered Project Showcase: 4 Featured Case Studies (large editorial spreads with 16:10 media stage) + 2 Selected Works (compact side-by-side panels).
  3. Split Experience Timeline & 4-Domain Capability Matrix (zero arbitrary percentage bars).
  4. Hybrid Credentials: Visual WebP gallery for major certificates + structured text-only ledger for Progate 2020 & BNSP records.
  5. Direct Contact Panel with clipboard toast + verified social links (`>= 44x44px` tap targets).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables decorative animation. Content remains visible and controls remain usable.
- **Assets**: Screenshots and portraits use `.webp`; the 1200x630 Open Graph cover may use `.jpg`.
