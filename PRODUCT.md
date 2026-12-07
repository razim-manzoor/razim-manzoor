# Razim Manzoor portfolio

Current application reference, checked against source on 2026-12-07. Built on the green and Geist editorial composition (`EditorialPortfolio.jsx` + `app/editorial.css`), centered around Dubai job-search priorities (Business Analysis, Power BI, Operations & Automation) while retaining the full client services planner and time-value estimator.

The site helps Dubai and international hiring teams review Razim's work evidence and background immediately on landing, and helps prospective clients explore scoped solutions or send a direct brief. Preserve the emerald green identity (`#047857` / `#063d2f`), Geist typography, and authentic portrait. Professional history and supplied client details remain owner-supplied records.

## Visitor journeys

| Journey | Current behavior |
| --- | --- |
| Hiring team (default `/`) | Immediate Dubai availability (`Visit Visa · Immediate Joiner`), résumé PDF download, **Selected Work** visual proof (`#work`), visible top career bullets plus optional deeper disclosures (`#dossier`), and role-focused work framing (`#pipeline`). |
| Client (`?view=client`) | Shared **Selected Work** (`#work`) above 5 business-need categories (`14` ruled scopes) with domain icons, explicit `Add`/`Added` brief buttons, scope disclosures, and client delivery steps (`#pipeline`). |
| Everything (`?view=all`) | Renders **Selected Work** once, followed by both Service Index and Background/Experience, shared Delivery, Planner/Estimator, Toolkit, and Contact. |
| Selected work (`#work`) | Always visible across all three modes: Olist Power BI & SQL case study (`99,441` orders, `102` DAX-vs-SQL checks on GitHub), live production sites (`wideworld8.com` and `deorganica.am`), anonymized Dubai reconciliation (`16,637` records across `6` accounts), and `LiquidityAI` / `Local RAG` prototypes. |
| Project inquiry (`#studio`) | Direct brief form (`Your project note`) appears immediately with optional goals/services/starting-point disclosures collapsed by default (`briefOpen = false`). Submits directly to Razim's inbox via `/api/contact` (Resend) or opens pre-filled WhatsApp / `mailto:` / manual clipboard copy. |
| Time-value estimate | Adjust weekly hours, hourly value, automation share, upfront cost, and monthly running cost (`AED` / `USD`). Results assume `52` weeks and constant automation; currency changes units without exchange conversion. Illustrative capacity model, not guaranteed savings or a quote. |
| Contact (`#contact`) | WhatsApp (`wa.me`) outbound link, in-page `QuickMessageModal` direct email submission (with focus trap, Escape/Cancel, and `mailto:` / clipboard copy fallbacks), phone link, and LinkedIn profile. |

Audience choice lives in `?view=recruiter` (default), `?view=client`, or `?view=all`. The home route reads `?view` on the server so direct client, hiring, and Everything URLs render the matching mode immediately. Hash navigation resolves in the browser (`#services` / `#studio` switch to `client`; `#dossier` switches to `recruiter` unless `view=all` is active). Both audience panels and `#studio` stay mounted under `[hidden]` so unsent notes, selected scopes, and slider values persist across audience, tool, and theme switches until page refresh.

## Product boundaries

- Direct inquiry delivery is live via `/api/contact` (Resend API with honeypot filtering and server-side payload sanitization); WhatsApp and `mailto:` drafts remain available as zero-dependency alternatives.
- Client engagement figures (`6` Dubai accounts, `16,637` direct-mail records) remain anonymized; Olist metrics trace directly to `R:/Projects/Omnichannel Retail Control Tower/olist/evidence/` (`102/102` DAX-vs-SQL checks passing); live site previews match `https://wideworld8.com` and `https://deorganica.am`.
- Keep optional form fields clear, keyboard focus trapping intact on dialogs, readable `12px+` supporting captions, and full `prefers-reduced-motion` support.
- Keep public assets and documentation separate from private `.brain/` memory and client credentials.

Content and behavior ownership is in [Architecture](docs/ARCHITECTURE.md); visual rules are in [DESIGN.md](DESIGN.md); checks and publishing steps are in [Maintenance](docs/MAINTENANCE.md).
