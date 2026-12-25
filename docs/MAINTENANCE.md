# Maintaining and publishing the portfolio

Synced to the live 4-route App Router codebase on 2026-12-25. Product scope lives in [PRODUCT.md](../PRODUCT.md), source ownership in [ARCHITECTURE.md](ARCHITECTURE.md), and visual tokens/rules in [DESIGN.md](../DESIGN.md).

## Develop and edit

Use Node.js 22.18 or later (developed on Node 24). Install locked dependencies with `npm ci` and start local development with `npm run dev`. Fonts (`Geist` and `Geist Mono`) load through `next/font/google` on `html` in `app/layout.tsx`.

Key ownership:
- Personal profile, roles, skills, experience, and project metadata: `lib/data.ts`
- Consulting scopes and handover catalog (`/services`): `lib/services.ts`
- Case-study datasets and caveats (`/work/[slug]`): `lib/case-studies.ts`
- Shared résumé URL and WhatsApp / `mailto:` draft helpers: `lib/contact.ts`
- Canonical analytics slugs and event tracking wrapper: `lib/telemetry.ts` (`olist-delivery-bi`, `direct-mail-audit`, `wideworld8`, `deorganica`, `liquidity-ai`, `local-rag`)
- Direct email delivery and payload validation: `lib/contact-payload.ts`, `app/api/contact/route.ts` (requires `RESEND_API_KEY`; optional `CONTACT_EMAIL` and `RESEND_FROM_EMAIL`)
- Active visual tokens and responsive styles: `app/globals.css`, `app/editorial.css`

Keep client engagement figures anonymized (`Account A–F`) and redact client, agency, brand, file, and SKU names from public case studies and assets. Keep `public/Razim_Manzoor_MBA_AI_Analytics.pdf` (active `RESUME_URL`) aligned with `lib/data.ts`.

## Verify a change

From the repository root:

```powershell
npx tsc --noEmit
npx eslint app components lib tests
npm test
npm run build:local
git diff --check
```

`npm test` runs `node --test tests/*.test.mjs` covering contact payload sanitization/formatting and automation ROI estimation. `npm run build:local` runs `next build --webpack` (10 routes including SSG `/work/direct-mail-audit` and `/work/olist-delivery-bi`).

When UI changes are made, start the built app and inspect Desktop (`1440×900` Light and Dark), Tablet (`768×1024`), and Mobile (`390×844`) for zero horizontal overflow, clean SVG chart rendering, readable contrast, accessible focus rings, working tab/disclosure controls, and zero console/network errors.

## Publish and verify

1. Check `git status` and review the exact diff. Stage only intended public files; exclude `.env*`, `.next`, private `.brain/` memory, and unrelated untracked planning drafts.
2. Commit and push to `origin/main` when authorized. Vercel builds and deploys `https://www.razim.work`.
3. Confirm the deployed site responds cleanly on `/`, `/services`, `/work/direct-mail-audit`, `/work/olist-delivery-bi`, `/robots.txt`, `/sitemap.xml`, and the résumé PDF.
