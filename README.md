<p align="center">
  <img src="banner.svg" alt="BudgetTripGuide - Travel far. Spend like you mean it." width="100%">
</p>

<p align="center">
  <strong>Budget first travel planning for India and the world.</strong><br>
  Day by day itineraries, honest estimated costs, live currency rates,<br>
  solo traveller help and daily local updates. Luxury sits next to budget, never above it.
</p>

<p align="center">
  <a href="https://budgettripguide.pages.dev"><img src="https://img.shields.io/badge/Live-budgettripguide.pages.dev-0d2b26?style=for-the-badge" alt="Live site"></a>
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-7-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Cloudflare-Free%20plan-f38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare free plan">
</p>

<p align="center">
  <a href="https://budgettripguide.pages.dev"><strong>Open the live site</strong></a>
  &nbsp;·&nbsp;
  <a href="#cities">Cities</a>
  &nbsp;·&nbsp;
  <a href="#what-it-does">Features</a>
  &nbsp;·&nbsp;
  <a href="#run-it-locally">Run locally</a>
  &nbsp;·&nbsp;
  <a href="#deploy">Deploy</a>
</p>

---

## Why this exists

Most travel sites plan for people with money. BudgetTripGuide plans for everyone else,
especially solo travellers: what a day really costs, where to stay without getting
ripped off, which taxi quote is a scam, and what changed locally since the guide
you read was written.

Every price on the site is a **planning estimate, labelled as one**. No fake reviews,
no invented hotel names, no made up statistics. Visa and fee rules change, so the
site tells you to confirm them on the official source before you travel.

## What it does

| | |
|---|---|
| **Itinerary maker** | Pick a city, 1 to 14 days, Budget / Comfort / Luxury, travellers and interests. Get a detailed day by day plan with morning, afternoon and evening, real places, transport, food, and a stay / food / travel / activities cost break-up. Copy it or download it as text. |
| **Stay options** | Hostels, guesthouses, motels and hotels per city, given as area + type + realistic price range, so you know what to search for and what it should cost. |
| **Live currency** | Converter with daily rates and a saved rate fallback that says so plainly when it is used. Includes what ₹1,000 actually buys in each place. |
| **Solo traveller help** | Safety, eating alone, single room pricing, money backup, meeting people, plus a tick-off checklist. |
| **Scam alerts** | The known traps per city, from gem shop tuk tuks in Bangkok to scooter damage claims in Goa. |
| **Before you go** | Visa checklist for Indian passports, airport to city options with prices, local SIM and eSIM, transport passes, packing notes and real emergency numbers. |
| **Daily local updates** | Official GOV.UK foreign travel advice, fetched per country, cached at the edge for a day, shown with source and date. Nothing is written by us. |
| **Luxury, honestly** | Luxury per day prices sit next to budget ones, so the upgrade is a choice with a number on it. |

## Cities

**India:** Jaipur · Goa · Manali · Agra

**International:** Bangkok · Hanoi · Bali · Kathmandu · Dubai · Singapore · Kuala Lumpur · Colombo

Each city gets its own page, for example
[budgettripguide.pages.dev/cities/bangkok](https://budgettripguide.pages.dev/cities/bangkok),
with estimated per day costs, best months, a detailed plan and practical details.

## Built to be found

SEO is not an afterthought here, it is the point of the stack:

- Next.js App Router with static generation for every city page
- Per page metadata, Open Graph, canonical title template
- `sitemap.xml` and `robots.txt` generated from the city data
- `TouristDestination` structured data on city pages
- Semantic HTML: header, nav, main, section, article, table, footer
- Real photographs only, no AI images, every URL verified

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16, React 19, App Router |
| Language | TypeScript, TSX components |
| Fonts | Fraunces for headings, Inter for body, self-hosted at build |
| Currency | Live daily rates with a labelled saved rate fallback |
| Updates | GOV.UK travel advice Atom feeds via `/api/updates`, edge cached 1 day |
| Hosting | Cloudflare, free plan, OpenNext adapter. No R2, no card |
| Design | Editorial guide style, pine green and marigold, solid colours, dark and light themes |

## Run it locally

```bash
npm install
npm run dev
```

Then open the local address Next.js prints. Production build:

```bash
npm run build
npm run start
```

## Deploy

Prepared for Cloudflare with the OpenNext adapter, free plan only:

```bash
npm run deploy    # builds with OpenNext, then deploys
npm run preview   # local preview of the Worker build
```

Daily updates need no paid storage: `/api/updates` reads the official feeds and
the response is cached at the edge for a day (`s-maxage=86400`).

## Project layout

```text
app/          pages, city pages, sitemap, robots, /api/updates
components/   Planner, Currency, Updates, site chrome
lib/          cities, detailed itineraries, practical info, updates feed
banner.svg    this README banner
```

## Honest limits

- Day costs and lodging ranges are realistic planning estimates, not live prices.
- Visa notes reflect recent policy and must be confirmed on the official source.
- If an updates feed fails, that country is skipped and the section says so.
  An empty section is better than an invented update.

---

<p align="center">
  Developed by <a href="https://yallahhabibi.is-a.dev/">Yallah Habibi</a>
</p>
