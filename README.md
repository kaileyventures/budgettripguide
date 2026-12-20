# BudgetTripGuide

Budget first travel planner for India and international cities. Next.js and TypeScript, SEO first: static city pages, sitemap, robots, metadata and structured data.

Run: npm install, then npm run dev. Build: npm run build.

## Local updates, daily sync
Home and city pages fetch official GOV.UK foreign travel advice Atom feeds on the server (`lib/updates.ts`), one per covered country, with `revalidate: 86400`. Source and date show next to every update. Nothing is invented; if a feed fails, that country is skipped and the section says so.

## Deploy on Cloudflare
Prepared with the OpenNext Cloudflare adapter.
1. Create the R2 bucket once: `npx wrangler r2 bucket create budgettripguide-cache`
2. Deploy: `npm run deploy` (builds with OpenNext, then deploys the Worker).
3. Local preview of the Worker build: `npm run preview`.
The R2 incremental cache is what lets daily ISR revalidation run on Cloudflare.
