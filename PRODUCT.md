# Razim Manzoor portfolio

Current application reference, checked against source on 2026-12-09. Built on the green and Geist editorial composition (`EditorialPortfolio.jsx`, `ServicesPageView.tsx`, `CaseStudyView.tsx`, and `app/editorial.css`), keeping `/` simple and focused for Dubai job hunting while separating consulting scopes and case studies cleanly across dedicated routes.

## Routes & visitor journeys

| Route | Purpose & current behavior |
| --- | --- |
| `/` (`Home`) | Direct portfolio and Dubai hiring profile (`Visit Visa · Immediate Joiner`), minimal 2-action intro (`Download résumé`, `Get in touch`), `Selected work` (`2 × 2` featured cards with interactive `Olist BI` and anonymized `Direct-Mail Audit` specimens plus `Wide World 8` and `De Organica`, above 2 concise `Applied AI prototypes`), `Background` (`Experience`, `Education`, `Certificates`), `Tools & stack`, and `Contact` (`ContactFooter`). Legacy `?view=client` redirects cleanly to `/services`. |
| `/services` (`ServicesPage`) | Client consulting page housing the 5 business-need categories (`14` ruled scopes), handover guarantees, direct project brief form, and interactive `Time-value estimate` calculator (`AED` / `USD`). |
| `/work/direct-mail-audit` | Statically generated deep-dive covering anonymized `16,637 × 166` direct-mail cohort maturation (`10.9%` matured vs `8.8%` blended ROI), cost anatomy, inbound channel shares, `4,641`-drop break-even hurdles, `Account A–F` LTV recovery, and the `50/50` accounting audit matrix. |
| `/work/olist-delivery-bi` | Statically generated Power BI deep-dive covering stage latency (`19.9d` Transit P90), customer review timing confound (`71.9%` pre-delivery on late), `10`-table star schema, and `102/102` DAX-vs-SQL validation checks. |

## Product boundaries

- Client engagement figures (`6` accounts, `16,637 × 166` rows, `50/50` audit checks, `10.9%` matured ROI) exclude client, agency, brand, file, and SKU names. Olist figures trace to `R:/Projects/Omnichannel Retail Control Tower/olist/evidence/`. Live site previews match `https://wideworld8.com` and `https://deorganica.am`.
- Direct inquiry delivery runs via `/api/contact` (Resend API with honeypot filtering and server-side sanitization), paired with WhatsApp and `mailto:` options in `ContactFooter` / `QuickMessageModal` / `TurnkeyStudio`.
- Vercel Analytics and Speed Insights run automatically when `process.env.VERCEL === "1"`. Keep private `.brain/` memory and credentials separate from public files.

Content and code ownership live in [Architecture](docs/ARCHITECTURE.md); visual rules are in [DESIGN.md](DESIGN.md); checks and publishing steps are in [Maintenance](docs/MAINTENANCE.md).
