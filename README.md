<p align="center">
  <img src="banner.svg" alt="BudgetTripGuide - Travel far. Spend like you mean it." width="100%">
</p>

<p align="center">
  <strong>Budget first travel planning for India and the world.</strong><br>
  Day by day plans, honest estimated costs, live currency rates and solo traveller help.<br>
  Luxury sits next to budget, never above it.
</p>

<p align="center">
  <a href="https://budgettripguide.pages.dev"><img src="https://img.shields.io/badge/Live-budgettripguide.pages.dev-b4451f?style=for-the-badge" alt="Live site"></a>
  <img src="https://img.shields.io/badge/Next.js-16-1d2735?style=for-the-badge&logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-7-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Cloudflare-Pages-1d2735?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare Pages">
</p>

<p align="center">
  <a href="https://budgettripguide.pages.dev"><strong>Open the live site</strong></a>
  &nbsp;·&nbsp; <a href="#cities">Cities</a>
  &nbsp;·&nbsp; <a href="#what-it-does">Features</a>
  &nbsp;·&nbsp; <a href="#run-it-locally">Run locally</a>
  &nbsp;·&nbsp; <a href="#deploy">Deploy</a>
</p>

---

## Why this exists

Most travel sites plan for people with money. This one plans for everyone else,
especially solo travellers: what a day really costs, where to stay, which taxi
quote is a scam, and what changed locally since the guide you read was written.

Every price is a **planning estimate, labelled as one**. No fake reviews, no
invented hotel names. Visa and fee rules change, so confirm them on the
official source before you travel.

## What it does

| | |
|---|---|
| **Itinerary maker** | Pick a city, 1 to 14 days, Budget / Comfort / Luxury, travellers and interests. Morning, afternoon and evening for each day, with transport, food and a stay / food / travel / activities cost break-up. Copy it or download it as text. |
| **Hidden gems** | Smaller places most guides skip, planned with the same care as the big cities. |
| **Stay search** | Hostels, guesthouses and hotels as area + type + realistic price range, with search links to Hostelworld, Booking.com and Agoda. Tip: filter for pay at property so you are not charged before you arrive. |
| **Free places** | Optional places that cost nothing to visit, marked clearly in each plan. |
| **Live currency** | Daily rates, a labelled saved rate fallback, and what ₹1,000 actually buys in each place. |
| **Solo traveller help** | Safety, eating alone, single room pricing, money backup, meeting people, plus a tick-off checklist. |
| **Scam alerts** | The known traps per city, from gem shop tuk tuks in Bangkok to scooter damage claims in Goa. |
| **Before you go** | Visa checklist for Indian passports, airport to city options with prices, SIM and eSIM, transport passes, packing notes, real emergency numbers. |
| **Daily local updates** | Official travel advice from the UK, US and Canada, fetched per country, cached at the edge for a day, shown with source and date. Nothing is written by us. |
| **Luxury, honestly** | Luxury per day prices sit next to budget ones, so the upgrade is a choice with a number on it. |

## Cities

28 cities in all. Hidden gems are marked with ◆.

**India:** Jaipur · Goa · Manali · Agra · Bundi ◆ · Orchha ◆ · Majuli ◆ · Ziro ◆

**International:** Bangkok · Hanoi · Bali · Kathmandu · Dubai · Singapore ·
Kuala Lumpur · Colombo · Pai ◆ · Kampot ◆ · Ninh Binh ◆ · Ella ◆ ·
Luang Prabang ◆ · Yogyakarta ◆ · Da Lat ◆ · Pokhara ◆ · Sigiriya ◆ ·
Tbilisi ◆ · Almaty ◆ · Chefchaouen ◆

Each city has its own page, for example
[budgettripguide.pages.dev/cities/bangkok](https://budgettripguide.pages.dev/cities/bangkok),
with per day costs, best months, a detailed plan and practical details.

## Built to be found

- Next.js App Router, static generation for every city page
- Per page metadata, Open Graph, canonical title template
- `sitemap.xml` and `robots.txt` generated from the city data
- `TouristDestination` structured data on city pages
- Semantic HTML throughout
- Real photographs only, no AI images, every URL verified

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16, React 19, App Router |
| Language | TypeScript, TSX components |
| Fonts | Fraunces for headings, Inter for body, self-hosted at build |
| Currency | Live daily rates with a labelled saved rate fallback |
| Updates | UK, US and Canada travel advice feeds via `/api/updates`, edge cached 1 day |
| Hosting | Cloudflare Pages, OpenNext adapter |
| Design | Editorial guide style. Paper `#faf5ec`, ink navy `#1d2735`, terracotta `#b4451f`, saffron `#e9b44c`, sand `#f6e7cf`. Solid colours, dark and light themes |

## Run it locally

```bash
npm install
npm run dev
```

Then open the local address Next.js prints. Production build: `npm run build`,
then `npm run start`.

## Deploy

Cloudflare Pages with the OpenNext adapter:

```bash
npm run deploy    # builds with OpenNext, then deploys
npm run preview   # local preview of the Worker build
```

`/api/updates` reads the official feeds and the response is cached at the edge
for a day (`s-maxage=86400`).

## Project layout

```text
app/          pages, city pages, sitemap, robots, /api/updates
components/   Planner, Currency, Updates, site chrome
lib/          cities, detailed itineraries, practical info, updates feed
banner.svg    this README banner
```

## Honest limits

- Day costs and lodging ranges are planning estimates, not live prices.
- Visa notes reflect recent policy and must be confirmed on the official source.
- If an updates feed fails, that country is skipped and the section says so.

---

<p align="center">
  Developed by <a href="https://yallahhabibi.is-a.dev/">Yallah Habibi</a>
</p>
