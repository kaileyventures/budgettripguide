<p align="center">
  <img src="banner.svg" alt="BudgetTripGuide - Travel far. Spend like you mean it." width="100%">
</p>

<p align="center">
  <strong>Budget first travel planning for India and the world.</strong><br>
  49 cities across India and the world, priced per day in your own currency.<br>
  Day by day plans, stay links, solo traveller help and city scam alerts.<br>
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
  &nbsp;·&nbsp; <a href="#what-it-does">Features</a>
  &nbsp;·&nbsp; <a href="#architecture">Architecture</a>
  &nbsp;·&nbsp; <a href="#how-a-plan-works">How a plan works</a>
  &nbsp;·&nbsp; <a href="#run-it-locally">Run locally</a>
  &nbsp;·&nbsp; <a href="#deploy">Deploy</a>
</p>

---

## Why this exists

Most travel sites plan for people with money. This one plans for everyone
else, especially solo travellers. The questions it answers are the practical
ones: what does a day in this city actually cost, where should I stay, which
taxi quote is a scam, and what changed locally since the guide I read was
written?

Every price is a **planning estimate, labelled as one**. There are no fake
reviews and no invented hotel names. Visa and entry rules change often, so
the site points you to the official source to confirm before you travel.

## What it does

| | |
|---|---|
| **Cost per day, up front** | Every city is priced per person per day, split into stay, food, local travel and activities. Totals for 2, 3 and 5 days sit next to the luxury price for the same trip. |
| **Itinerary maker** | Pick a city, 1 to 14 days, Budget / Comfort / Luxury, traveller count and interests. Each day has a morning, afternoon and evening plan with real places, transport, food and a cost estimate. Copy the plan or download it as text. |
| **Add extra places** | Six optional places per city as tap cards. Places that cost nothing come first, paid ones show an estimate, and the trip total updates as you tap. |
| **Hidden gems** | 17 of the 49 cities are smaller places most guides skip, from Bundi and Majuli in India to Pai, Ella, Tbilisi and Chefchaouen abroad. Same detailed planning as the big cities. |
| **Stay search** | Hostels, dorms, guesthouses and budget hotels as area + type + realistic price range, with search links to Hostelworld, Booking.com and Agoda, plus Goibibo for India. The tip on every city page: pick pay at property, skip prepaid. |
| **Live currency** | Prices follow the visitor. Country is detected from Cloudflare, so a visitor in the USA sees dollars and US passport notes, a visitor in India sees rupees and Indian passport notes. A searchable country switcher in the top bar overrides it, with 205 countries and 150 currencies. Daily exchange rates convert the INR estimates, with a clearly labelled saved rate if the live feed is down. |
| **Before you go** | Visa checklist for Indian passports, airport to city options with prices, SIM and eSIM notes, transport passes, packing notes and real emergency numbers, per city. |
| **Solo traveller help** | Safety, eating alone, single room pricing, money backup and meeting people, with a tick-off checklist. |
| **City scam alerts** | Four known traps for the selected city, 196 notes in all, from gem shop tuk tuks in Bangkok to scooter damage claims in Goa. The list changes with the city. |
| **Daily local updates** | Official travel advice from the UK, US and Canada, fetched per country, cached at the edge for a day, shown with source and date. The words are theirs, nothing is written by us. |
| **Luxury, honestly** | A separate [luxury guide](https://budgettripguide.pages.dev/luxury) prices 4-star and 5-star stays for every city: room range, food, private tour, 3-day total and star-filtered hotel search links, in the visitor currency. |

## How a plan works

1. Pick a city from the list, or open its page directly, for example
   [budgettripguide.pages.dev/cities/bangkok](https://budgettripguide.pages.dev/cities/bangkok).
2. Set your days, budget level, traveller count and interests in the planner.
3. Read the day by day plan. Tap extra places to add them, watch the total.
4. Check the stay links, the before-you-go cards and the latest update.
5. Copy or download the plan and take it with you.

The site is built phone first, app-like and compact, with a light and a dark
theme. The hero photo rotates through cities with their per day price, and a
small plane flies across the footer. Photos are real, every image URL is
verified, and a local fallback photo loads if a photo host ever fails, so
nothing shows as a broken image.

## Architecture

The site is data driven. City content lives in typed TypeScript files, pages
are generated from that data at build time, and only two things stay live at
runtime: currency rates and official travel updates.

```mermaid
flowchart TD
    subgraph Data["lib/ - typed content, single source of truth"]
        C[cities.ts<br/>49 cities, per day costs]
        I[itineraries.ts<br/>day by day plans]
        P[places.ts<br/>optional places]
        PR[practical.ts<br/>visa, SIM, airport, emergency]
        ST[stay.ts<br/>stay search links]
        SC[scams.ts<br/>4 scam notes per city]
        LX[luxury.ts<br/>4-star and 5-star prices]
        LO[locale.ts<br/>205 countries, 150 currencies]
        SEO[seo.ts<br/>site URL, structured data]
    end

    subgraph Pages["app/ - Next.js App Router"]
        HOME[page.tsx<br/>home, planner, currency]
        CITY["cities/[slug]/page.tsx<br/>one static page per city"]
        LUX[luxury/page.tsx<br/>4-star and 5-star guide]
        META[sitemap.ts + robots.ts<br/>generated from city data]
        API["api/updates/route.ts<br/>daily updates endpoint"]
        GEO["api/geo/route.ts<br/>visitor country"]
    end

    subgraph UI["components/ - client pieces"]
        PL[Planner.tsx]
        CU[Currency.tsx]
        UP[Updates.tsx]
        HR[HeroRotator.tsx]
        SI[SafeImage.tsx<br/>photo fallback]
        CH[Chrome.tsx<br/>cards, filters]
        LC[Locale.tsx<br/>country and currency]
        LG[LuxuryGuide.tsx]
    end

    subgraph Live["Live sources"]
        FX[Daily exchange rates]
        GOV[GOV.UK advice]
        US[US State Department]
        CA[Government of Canada]
    end

    C --> HOME
    C --> CITY
    C --> META
    I --> PL
    P --> PL
    PR --> CITY
    ST --> CITY
    SC --> PL
    SC --> CITY
    LX --> LUX
    LO --> LC
    SEO --> HOME
    SEO --> CITY
    HOME --> PL
    HOME --> CU
    HOME --> UP
    HOME --> HR
    LUX --> LG
    CITY --> PL
    CITY --> UP
    PL --> SI
    CH --> SI
    FX --> CU
    GOV --> API
    US --> API
    CA --> API
    API -->|edge cached 1 day| UP
    GEO -->|country only, no IP stored| LC
    HOME --> CF[Cloudflare Pages]
    CITY --> CF
    LUX --> CF
    API --> CF
    GEO --> CF
```

### How the pieces fit

| Layer | What lives there | Why |
|---|---|---|
| `lib/` | All city content as typed data: costs, plans, places, practical info, stay links, SEO constants | One place to edit. Adding a city is a data change, not a page change |
| `app/` | Home page, one generated page per city, sitemap, robots, manifest and the updates API route | Static pages for speed and search ranking, one small dynamic route for fresh updates |
| `components/` | Planner, currency converter, updates list, hero rotator, cards, dropdowns, image fallback | Interactive pieces stay isolated, pages stay mostly server rendered |
| `assets/` | Fallback photo and app icons, imported in code | They ship inside the build output, so they cannot 404 in production |
| `app/globals.css` | The whole design system: palette, light and dark themes, mobile layout | One stylesheet, no utility soup, easy to audit |

### Request flow

1. **Build time:** Next.js reads `lib/` and generates the home page plus a
   static page for every city, with metadata, canonical URLs and structured
   data baked in. The sitemap and robots file come from the same data.
2. **Visit:** Cloudflare Pages serves the static page. `/api/geo` reads the
   Cloudflare country header, so prices and passport notes match the visitor:
   dollars and US notes from the USA, pounds from the UK, rupees from India.
   The top bar switcher overrides it and remembers the pick. No IP is stored.
3. **Currency:** the converter fetches daily rates in the browser. If the
   feed fails or returns an implausible number, it falls back to saved rates
   and labels them on the page.
4. **Updates:** `/api/updates` reads the UK, US and Canada advice feeds,
   merges them per country and returns JSON cached at the edge for a day
   (`s-maxage=86400`). One feed failing never blanks the section.
5. **Photos:** every image goes through `SafeImage`. If the optimizer or the
   photo host fails, it retries the direct URL, then a local fallback photo,
   so a broken image never reaches the reader.

### Adding a city

1. Add the city and its per day costs to `lib/cities.ts`.
2. Add its day plan to `lib/itineraries.ts`, optional places to
   `lib/places.ts`, practical info to `lib/practical.ts`, four scam notes to
   `lib/scams.ts` and luxury prices to `lib/luxury.ts`.
3. Verify every photo URL returns a real image before shipping.
4. Build. The city page, home card, sitemap entry and structured data are
   generated automatically.

## Data, honestly

- Day costs, stay ranges and entry fees are planning estimates from recent
  traveller prices, not live quotes. Check before you book.
- Visa notes reflect recent policy for Indian passports. Rules change, so
  confirm on the official source linked from each city page.
- Daily updates come from three official sources: GOV.UK travel advice, the
  US State Department and the Government of Canada. They are written for
  their own citizens, so entry rules for Indian passports can differ.
- Currency rates update daily. If the live feed fails or returns something
  implausible, the site falls back to saved rates and says so on the page.
- No fake reviews, no fake ratings, no invented hotel names, no AI photos.

## Built to be found

- Next.js App Router with static generation for the home page and all 49
  city pages
- Unique title and description per page, canonical URLs, Open Graph and
  Twitter cards
- `sitemap.xml` with image entries and honest `lastModified` dates, plus
  `robots.txt`, both generated from the city data. Search and AI answer
  crawlers (GPTBot, ClaudeBot, PerplexityBot and friends) are allowed on
  every public page, only `/api/` is closed
- `llms.txt` for AI answer engines, generated from the same city data, so
  the prices an AI quotes match the pages
- `Organization`, `WebSite`, `WebPage`, `ItemList`, `TouristDestination`,
  `TouristTrip` and `BreadcrumbList` structured data that matches what is
  visible on the page. No fake ratings or reviews in schema either
- Pagination pages are real links (`/?page=2`, `/luxury?page=2`), so every
  city card is reachable by a crawler, not just the first page
- Semantic HTML, one heading order, descriptive image alt text

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16, React 19, App Router |
| Language | TypeScript, TSX components |
| Fonts | Sora for headings, Inter for body, self-hosted at build. Sora has no rupee sign, so ₹ falls back to Inter |
| Currency | Daily live rates with a labelled saved rate fallback |
| Updates | UK, US and Canada travel advice via `/api/updates`, edge cached 1 day |
| Hosting | Cloudflare Pages with the OpenNext adapter |
| Design | Paper `#faf5ec`, ink navy `#1d2735`, terracotta `#b4451f`, saffron `#e9b44c`, sand `#f6e7cf`. Solid colours, light and dark themes, subtle parallax |

## Run it locally

```bash
npm install
npm run dev
```

Then open the local address Next.js prints. For a production build:

```bash
npm run build
npm run start
```

## Deploy

The live site runs on Cloudflare Pages. Pushes to `main` build and deploy
automatically. The OpenNext adapter handles the one dynamic route,
`/api/updates`, whose response is cached at the edge for a day
(`s-maxage=86400`), so the official feeds are read once a day, not per visit.

```bash
npm run preview   # local preview of the Worker build
npm run deploy    # build with OpenNext, then deploy
```

## Project layout

```text
app/          home, luxury page, city pages, sitemap, robots, llms.txt, manifest, /api/updates, /api/geo
components/   planner, currency, locale, luxury guide, updates, hero, chrome, image fallback
lib/          cities, itineraries, places, practical info, scams, luxury, locale, stay links, updates
assets/       fallback photo and app icons, imported so they ship with the build
banner.svg    this README banner, type set in Sora
```

## Honest limits

- Prices are estimates and will drift. Treat them as a planning number, not
  a quote.
- If an updates feed fails, that country is skipped for the day and the
  other sources still show.
- Stay links open searches, not bookings. The cheapest room depends on your
  dates, so compare, and prefer pay at property.

---

<p align="center">
  Developed by <a href="https://yallahhabibi.is-a.dev/">Yallah Habibi</a>
</p>
