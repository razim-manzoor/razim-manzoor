# Application architecture

Source reference checked 2026-12-09. Multi-route App Router composition separating the focused `/` portfolio & Dubai hiring showcase from dedicated `/services` consulting and `/work/[slug]` deep-dive case studies.

## Runtime

```text
RootLayout → ThemeProvider (+ Analytics & SpeedInsights when VERCEL === "1")
/          → EditorialPortfolio (Opening → SelectedWork → Hiring → SkillsGrid → ContactFooter)
/services  → ServicesPageView (ServiceCatalog + TurnkeyStudio + ContactFooter)
/work/[slug] → CaseStudyView (/work/direct-mail-audit, /work/olist-delivery-bi)
```

Legacy `/?view=client` requests on `app/page.tsx` redirect cleanly to `/services`. Metadata and backend routes cover `/api/contact`, `/icon`, `/opengraph-image`, `/robots.txt`, and `/sitemap.xml`.

## Source ownership

| File | Responsibility |
| --- | --- |
| `app/globals.css`, `app/editorial.css` | Emerald/Geist light & dark CSS variables, base focus/touch accessibility, minimal editorial section layouts, `.work-grid` (`2 × 2`), GPU `.disclosure-grid`, and `prefers-reduced-motion` rules. |
| `components/composite/EditorialPortfolio.jsx` | Simplified 4-section `/` homepage: `Opening`, `SelectedWork` (`2 × 2` visual grid + 2 AI prototype cards), `Hiring` (`Experience`, `Education`, `Certificates`), and `IntersectionObserver` scroll-tracked active nav. |
| `components/ServicesPageView.tsx`, `app/services/page.tsx` | Dedicated `/services` client portal routing interactive scope selections into `TurnkeyStudio`. |
| `components/SpecimenPlate.tsx`, `OlistArtifact.tsx`, `DirectMailArtifact.tsx` | Shared interactive `16:10` tabbed specimen plate and verified dataset views (`Olist BI`, anonymized `Direct-Mail Audit`). |
| `lib/case-studies.ts`, `components/CaseStudyView.tsx`, `app/work/[slug]/page.tsx` | SSG case-study pages (`/work/direct-mail-audit`, `/work/olist-delivery-bi`) with verified breakdowns, star-schema summary, anonymized `Account A–F` LTV table, and audit scorecards. |
| `components/ContactFooter.tsx`, `QuickMessageModal.jsx`, `TurnkeyStudio.tsx` | Shared deep-green footer CTA + accessible focus-trapped contact modal + consulting brief & ROI estimator. |
| `components/NavBar.tsx`, `ThemeToggle.tsx`, `SkillsGrid.tsx`, `Disclosure.tsx` | Minimal pathname-aware top navigation (`/`, `/services`, `/work/*`), accessible theme switch, collapsible `Tools & stack`, and GPU grid disclosure (`inert` when closed). |
| `lib/data.ts`, `lib/services.ts`, `lib/contact.ts`, `lib/contact-payload.ts`, `lib/estimate.ts`, `lib/telemetry.ts` | Verified portfolio records, consulting service catalogue, Resend payload sanitization, automation time-value model, and best-effort Vercel event tracking. |
