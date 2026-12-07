# Application architecture

Source reference checked 2026-12-07. The editorial portfolio defaults to `"recruiter"` (`For hiring teams`) when `?view=` is omitted so Dubai hiring managers landing from the résumé see availability, **Selected Work**, and career experience immediately, while `?view=client` and `?view=all` remain full-featured routes.

## Runtime

Next.js App Router renders `/` (`force-dynamic` via `searchParams`), statically generated deep-dive case studies (`/work/direct-mail-audit`, `/work/olist-delivery-bi`), metadata/image routes (`/icon`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`), and `/api/contact`. `app/layout.tsx` attaches Geist Sans/Mono font CSS variables on `html`, configures `ThemeProvider`, mounts `@vercel/analytics` + `@vercel/speed-insights`, and loads `globals.css` -> `editorial.css`. `app/page.tsx` resolves `initialMode` (`recruiter` default, `client`, or `all`) and renders `AudiencePageLayout` -> `EditorialPortfolio.jsx`.

```text
RootLayout → ThemeProvider + Analytics + SpeedInsights
Home(searchParams) → AudiencePageLayout(initialMode) → EditorialPortfolio
CaseStudyPage(/work/[slug]) → CaseStudyView → SpecimenPlate + Audit/Schema Tables
```

## Source ownership

| File | Responsibility |
| --- | --- |
| `app/globals.css` | Semantic light/dark CSS variables, base focus/accessibility rules, layout shell (`.site-wrap`, `.site-header`, `.audience-bar`, `.audience-toggle`), and tactile button primitives. |
| `app/editorial.css` | Editorial namespace, GPU-safe `.disclosure-grid`, `.work-grid` (`16:10` visual showcase), ruled service/career layouts, planner grid (`.planner-layout`), responsive breakpoints, and reduced-motion rules. |
| `lib/data.ts` | Personal identity, Dubai availability, career timeline, education, certifications, and verified `projects` (Olist BI, Wide World 8, De Organica, Dubai campaign reconciliation, LiquidityAI, Local RAG). |
| `lib/services.ts` | Five business needs, fourteen stable service scopes, handover guarantees, and sprint definitions with Lucide icon mappings. |
| `lib/audience.ts` | URL-derived audience state (`recruiter` default, `client`, `all`), history updates, and section navigation helpers. |
| `lib/project-planner.ts` | Browser custom event connecting service row selections to the mounted planner. |
| `lib/contact.ts`, `lib/contact-payload.ts`, `app/api/contact/route.ts` | Résumé path, WhatsApp/email URL builders, payload sanitization/HTML escaping, and Resend transactional inquiry API. |
| `lib/estimate.ts` | Pure time-value arithmetic covered by `tests/estimate.test.mjs`. |
| `components/composite/EditorialPortfolio.jsx` | Opening, SelectedWork (case-note disclosures + secondary schematics), ServiceIndex, Hiring, Delivery, Contact, audience switching, IntersectionObserver nav tracking, keyboard/reduced-motion state, and brief selection state. |
| `components/SpecimenPlate.tsx`, `OlistArtifact.tsx`, `DirectMailArtifact.tsx` | Shared interactive `16:10` tabbed specimen plate and dataset configs (`Overview / Reviews / Model` for Olist BI; `Cohorts / Hurdles / Audit` for anonymized Direct-Mail P/L Audit). |
| `lib/case-studies.ts`, `components/CaseStudyView.tsx`, `app/work/[slug]/page.tsx` | Statically generated case-study routes (`/work/direct-mail-audit`, `/work/olist-delivery-bi`) with verified breakdowns, star-schema summary, anonymized LTV ledger (`Account A–F`), and audit scorecards. |
| `lib/telemetry.ts`, `components/Disclosure.tsx` | Best-effort `@vercel/analytics` event tracking wrapper (`trackPortfolioEvent`) and shared CSS grid `Disclosure` (`0fr -> 1fr`, `inert` collapsed panel). |
| `components/NavBar.tsx`, `ThemeToggle.tsx`, `SkillsGrid.tsx` | Pathname-aware navigation drawer (`/` vs `/work/[slug]` anchors, scroll-tracked active state), spring-animated theme switch, and shared toolkit disclosure. |

## State and event boundaries

`useAudienceMode(initialMode)` subscribes via `useSyncExternalStore` to `popstate`, `hashchange`, and `portfolio:navigate`. `view=all` overrides anchors; otherwise `#services` / `#studio` resolve to `client` and `#dossier` resolves to `recruiter`; missing/unknown queries default to `recruiter`. Both audience regions and `#studio` stay mounted under `[hidden]` so unsent notes, checked services, and calculator inputs survive mode and theme switches.
