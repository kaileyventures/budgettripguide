# BudgetTripGuide



Budget first travel planner for India and international cities. Next.js and TypeScript, SEO first: static city pages, sitemap, robots, metadata and structured data.

Run: npm install, then npm run dev. Build: npm run build.

## Local updates, daily sync
The browser fetches `/api/updates`, which reads official GOV.UK foreign travel advice Atom feeds (`lib/updates.ts`) and is cached at the edge for a day (`s-maxage=86400`). No R2, no card needed. Source and date show next to every update. Nothing is invented; if a feed fails, that country is skipped and the section says so.

## Deploy on Cloudflare
Prepared with the OpenNext Cloudflare adapter.
1. Deploy: `npm run deploy` (builds with OpenNext, then deploys the Worker). Free plan, no R2 bucket, no card.
2. Local preview of the Worker build: `npm run preview`.
Live: https://budgettripguide.pages.dev
