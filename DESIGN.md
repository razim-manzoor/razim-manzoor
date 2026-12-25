---
name: Razim Manzoor portfolio
description: Emerald and Geist design system for the multi-route hiring portfolio, consulting services page, and static analytical case studies.
colors:
  background: "#f8fafc"
  foreground: "#09090b"
  primary: "#047857"
  primary-hover: "#065f46"
  on-primary: "#ffffff"
  accent: "#047857"
  primary-glow: "rgba(5, 150, 105, 0.15)"
  surface: "#ffffff"
  surface-hover: "#f1f5f9"
  border: "rgba(15, 23, 42, 0.08)"
  control-border: "#77869b"
  muted: "#526176"
  feature: "#063d2f"
  feature-ink: "#f3faf6"
  feature-muted: "#c3dece"
  viz-surface: "#ffffff"
  viz-surface-alt: "#f3f7f5"
  viz-border: "rgba(15, 23, 42, 0.1)"
  viz-grid: "rgba(15, 23, 42, 0.08)"
  viz-ink: "#0f172a"
  viz-muted: "#526176"
  viz-emerald: "#047857"
  viz-teal: "#0e6f8c"
  viz-amber: "#b45309"
  viz-plum: "#7e22ce"
  hero-glow: "rgba(4, 120, 87, 0.07)"
  hero-grid: "rgba(15, 23, 42, 0.055)"
  dark-background: "#09090b"
  dark-foreground: "#f8fafc"
  dark-accent: "#6ee7b7"
  dark-primary-glow: "rgba(16, 185, 129, 0.2)"
  dark-surface: "#121215"
  dark-surface-hover: "#1a1a20"
  dark-border: "rgba(255, 255, 255, 0.08)"
  dark-control-border: "#64748b"
  dark-muted: "#94a3b8"
  dark-viz-surface: "#0e1311"
  dark-viz-surface-alt: "#141c19"
  dark-viz-border: "rgba(255, 255, 255, 0.1)"
  dark-viz-grid: "rgba(255, 255, 255, 0.08)"
  dark-viz-ink: "#f1f5f9"
  dark-viz-muted: "#94a3b8"
  dark-viz-emerald: "#34d399"
  dark-viz-teal: "#38bdf8"
  dark-viz-amber: "#fbbf24"
  dark-viz-plum: "#c084fc"
  dark-hero-glow: "rgba(16, 185, 129, 0.12)"
  dark-hero-grid: "rgba(255, 255, 255, 0.045)"
typography:
  editorial-name:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(56px, 7.15vw, 96px)"
    fontWeight: 550
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  editorial-headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.2vw, 56px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  editorial-statement:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.3vw, 44px)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  editorial-service-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 550
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  editorial-work-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 550
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  editorial-contact-heading:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 5vw, 68px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  body-compact:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.65
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.5
  mono-meta:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "11.5px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  scope: "4px"
  action: "5px"
  control: "8px"
  media: "8px"
spacing:
  tight: "8px"
  related: "16px"
  grid: "24px"
  work-grid: "32px"
  section: "80px"
  section-phone: "56px"
  matte: "12px"
  matte-phone: "10px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.action}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.action}"
    padding: "12px 20px"
  scope-add:
    textColor: "{colors.foreground}"
    rounded: "{rounded.scope}"
    padding: "9px 14px"
    height: "44px"
  specimen-plate:
    backgroundColor: "{colors.viz-surface}"
    textColor: "{colors.viz-ink}"
    rounded: "{rounded.media}"
  contact-footer:
    backgroundColor: "{colors.feature}"
    textColor: "{colors.feature-ink}"
---

# Design System: Razim Manzoor Portfolio

Canonical visual reference synced to the live codebase on 2026-12-25. Product scope and boundaries live in [PRODUCT.md](PRODUCT.md), source ownership in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and maintenance checks in [docs/MAINTENANCE.md](docs/MAINTENANCE.md). Live CSS values are defined in [app/globals.css](app/globals.css) and [app/editorial.css](app/editorial.css).

## Route Map

| Route | View Component | Composition |
| --- | --- | --- |
| `/` | `EditorialPortfolio.jsx` | Hero section (`Opening`) -> `Selected work` (`2 × 2` featured showcase + 2 AI prototype rows) -> `Background` (`Experience`, `Education`, `Certificates`) -> `Tools & stack` (`SkillsGrid`) -> `ContactFooter`. Legacy `/?view=client` redirects to `/services`. |
| `/services` | `ServicesPageView.tsx` | 5 business-need categories (`14` ruled scopes), `handover-guarantees`, `TurnkeyStudio` (project brief form + `Time-value estimate` calculator), and `ContactFooter`. |
| `/work/direct-mail-audit` | `CaseStudyView.tsx` | Static deep-dive with interactive `DirectMailArtifact` SVG exhibit, cohort isolation bars, cost anatomy, channel mix, break-even table, anonymized `Account A–F` LTV table, and 50-check audit matrix. |
| `/work/olist-delivery-bi` | `CaseStudyView.tsx` | Static deep-dive with interactive `OlistArtifact` SVG exhibit, stage tail bars, review timing confound bars, star-schema summary, and 102-check DAX-vs-SQL validation breakdown. |

## Colors & Dark Mode

Light and dark themes switch via `.dark` on the document root (`next-themes` `ThemeProvider`). Always reference CSS custom properties rather than hardcoded hex values:

- **Core theme tokens** (`app/globals.css`): `--background`, `--foreground`, `--primary`, `--primary-hover`, `--on-primary`, `--accent` (`#047857` light / `#6ee7b7` dark), `--primary-glow`, `--surface`, `--surface-hover`, `--border`, `--control-border`, `--muted`.
- **Deep-green feature band**: `--feature` (`#063d2f`), `--feature-ink` (`#f3faf6`), and `--feature-muted` (`#c3dece`) stay constant in both themes for the portrait matte and `ContactFooter`.
- **Data visualization tokens (`--viz-*`)**: `--viz-surface`, `--viz-surface-alt`, `--viz-border`, `--viz-grid`, `--viz-ink`, `--viz-muted`, `--viz-emerald`, `--viz-teal`, `--viz-amber`, and `--viz-plum`. Dark mode shifts `--viz-emerald` (`#34d399`), `--viz-teal` (`#38bdf8`), `--viz-amber` (`#fbbf24`), and `--viz-plum` (`#c084fc`) so chart bars, SVG labels, and breakdown tracks pass WCAG contrast against `#0e1311` and `#1a1a20`.
- **Hero atmosphere tokens**: `--hero-glow` and `--hero-grid` power the subtle radial glow and masked dot-grid texture behind `.editorial-opening::before`.

## Typography

- `Geist` (`--font-geist-sans`) handles display, headings, body copy, and controls via `next/font/google` in [app/layout.tsx](app/layout.tsx). `fontWeight: 550` uses the variable font axis.
- `Geist Mono` (`--font-geist-mono`) is reserved for compact chart metadata (`11.5px` tabular figures inside `SpecimenPlate`) and code/data labels.
- Numeric metrics use `tabular-nums`. Headings use `text-wrap: balance`; paragraph prose uses `text-wrap: pretty`.
- Minimum prose/caption size across mobile and tablet UI is `12px` (`11px` is permitted only for secondary SVG axis ticks inside scalable charts).

## Layout & Breakpoints

- Container `.site-wrap`: `min(1200px, calc(100% - 96px))` on desktop, `calc(100% - 64px)` at `<= 1100px`, and `calc(100% - 40px)` at `<= 700px`.
- Fixed header `.site-header`: `76px` desktop, `64px` at `<= 700px`. Root `scroll-padding-top` is `96px` desktop / `84px` at `<= 700px`; section `scroll-margin-top` is `92px` desktop / `76px` at `<= 700px`.
- Hero (`.editorial-opening`): `126px` top / `44px` bottom padding desktop; `96px` top / `24px` bottom at `<= 700px`. Grid is `1.25fr / 0.75fr` (`9%` gap), adjusting to `1.2fr / 0.8fr` (`5%` gap) at `<= 1100px`, stacking to 1 column at `<= 700px`. Portrait cap is `344px` desktop, `320px` at `<= 1100px`, and `280px` at `<= 700px`, centered with `4:5` crop and outside caption.
- Sections (`.portfolio-section`): `80px` vertical padding desktop, `56px` at `<= 700px`.
- `Selected work`: `.work-grid` and `.work-secondary-list` render 2 equal columns above `960px` and stack to 1 column at `<= 960px` so interactive SVG exhibits stay wide and legible on tablets and phones.
- `/services`: 29% category sidebar + flexible scope list (`7%` gap), wrapping into horizontal chips at `<= 700px`. `.handover-guarantees` uses 3 columns desktop, stacking at `<= 700px`.
- `Background`: `.career-layout` uses `0.8fr / 1.2fr` (`9%` gap desktop, `6%` at `<= 1100px`, stacked at `<= 700px`). Date/detail rows use `110px + 1fr` above `1100px` and stack at `<= 1100px`.
- `ContactFooter`: 2-column `.editorial-contact-links` grid desktop, stacked at `<= 700px`.

## Components

- **Navigation (`NavBar.tsx`)**: Fixed opaque header with lowercase `razim.` wordmark (`26px`, semibold, emerald period), pathname-aware active link underline, `IntersectionObserver` section tracking on `/`, `Résumé` link, `ThemeToggle`, and a `<= 1023px` drawer closed via Escape, outside pointer, link press, or resize.
- **Actions**: `.action-primary` and `.action-secondary` use `5px` radius, `48px` min height, `14px` semibold label, and `12px 20px` padding. Underlined `.editorial-link` triggers keep `44px` min height.
- **Interactive Analytical Exhibits (`SpecimenPlate.tsx`, `DirectMailArtifact.tsx`, `OlistArtifact.tsx`)**: Theme-native `var(--viz-surface)` cards with `8px` radius, a crisp header dot, accessible `role="tablist"` switcher (`ArrowLeft`/`ArrowRight` navigation, `40px` mobile min-height tab buttons), one primary metric callout, and custom responsive SVG charts:
  - `DirectMailArtifact`: P/L waterfall bridge (`Cohorts`), actual-vs-hurdle bullet chart + spend mix (`Hurdles`), and 50-check verification tile grid (`Audit`).
  - `OlistArtifact`: non-additive P90 stage-tail comparison against `24.1d` total (`Overview`), review timing confound bars (`Reviews`), and 10-table star-schema ER diagram (`Model`).
- **Case Study View (`CaseStudyView.tsx`)**: Breakdown bars driven by `--viz-*` CSS variables, anonymized `Account A–F` LTV table, break-even comparison cards, and audit scorecard groups.
- **Disclosures (`Disclosure.tsx`)**: Custom `<button aria-expanded>` trigger controlling CSS `grid-template-rows: 0fr -> 1fr` expansion with `inert` on closed content. Uses the global `:focus-visible` ring (`2px` background + `4px` `--primary` box-shadow).
- **Contact & Modal (`ContactFooter.tsx`, `QuickMessageModal.jsx`)**: Deep-green footer containing a WhatsApp `<a>` link and a `"Send a message"` `<button>` opening a focus-trapped modal backed by `/api/contact`. Validation errors use `text-rose-700 dark:text-rose-400` (`>= 4.5:1` contrast in both themes).
- **Services Scope Controls (`ServicesPageView.tsx`)**: Ruled rows with `Add`/`Added` toggle button (`44px` min height, `4px` radius, `9px 14px` desktop padding / `9px 12px` mobile). Shared state feeds `TurnkeyStudio` (project brief form + `Time-value estimate` calculator).

## Motion

Motion is bounded, purposeful, and honors `prefers-reduced-motion: reduce` (plus `MotionConfig reducedMotion="user"`):

- **Opening arrival (`EditorialPortfolio.jsx`)**: name slides `x: -10 -> 0` / `opacity: 0.85 -> 1` (`320ms`); portrait settles `y: 10 -> 0` / `opacity: 0.9 -> 1` (`360ms`); bottom frame rule draws `scaleX: 0.2 -> 1` (`420ms`), all using cubic-bezier `[0.16, 1, 0.3, 1]`. No word stagger, no clip-path reveal, and no looping effects.
- **Interactive exhibits (`SpecimenPlate.tsx`)**: active tab pill uses `motion` `layoutId` (`220ms`, `[0.16, 1, 0.3, 1]`); chart panels cross-fade with a `4px` vertical settle (`180ms`).
- **Micro-feedback**: `.disclosure-grid` expands over `220ms` (`opacity` `180ms`); disclosure chevrons rotate `180deg` over `200ms`; `.work-media img` scales to `1.025` on fine-pointer hover (`350ms`); footer/external arrows nudge `3px` right/up (`160ms`).
- **UI library springs (`lib/motion.ts`)**: `snappySpring` and `spatialSpring` power `NavBar` drawer/icon transitions, `ThemeToggle`, and `TurnkeyStudio` panel switches.
- **No gratuitous 3D/WebGL**: avoid Three.js, particle backgrounds, scroll-jacking, or KPI number tweening that obscures verified metrics or slows mobile WebViews.

## Do and Don't

### Do

- Keep both themes connected through CSS custom properties (`--viz-*`, `--accent`, `--surface`, `--muted`).
- Keep interactive exhibits wide (`<= 960px` single-column stack) and free of text clipping.
- Keep `>= 4.5:1` contrast on text/validation errors and `>= 3:1` contrast on chart fills in both themes.
- Label anonymized data (`Account A–F`) and distinguish non-additive P90 stage quantiles from additive totals.
- Use `prefers-reduced-motion` safe transitions that leave final states immediately usable.

### Don't

- Hardcode hex colors inside components when a semantic variable exists.
- Override `:focus-visible` with low-contrast translucent tokens such as `--primary-glow`.
- Introduce Three.js, ambient looping animations, or duplicated doc-level QA logs into `DESIGN.md`.
- Fabricate client metrics, chart data, or screenshots not grounded in verified project evidence.
