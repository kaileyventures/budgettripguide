import { cities, inr } from '@/lib/cities';
import { luxuryGuide } from '@/lib/luxury';
import { CONTENT_UPDATED, SITE } from '@/lib/seo';

// llms.txt for AI answer engines. A route handler, not a public/ file,
// because the Pages build does not copy public/ to the live site.
// Built from the same data as the pages, so prices here always match.
export const dynamic = 'force-static';

export function GET() {
  const india = cities.filter((c) => c.region === 'India');
  const abroad = cities.filter((c) => c.region !== 'India');
  const gems = cities.filter((c) => c.hidden);
  const line = (c: (typeof cities)[number]) =>
    `- [${c.name} budget trip](${SITE}/cities/${c.slug}): ${inr(c.perDay)} a day, ${c.country}. ${c.blurb} Best ${c.best}.${c.hidden ? ' Hidden gem.' : ''}`;

  const body = `# BudgetTripGuide

> Budget trip cost per day for ${cities.length} cities in India and abroad, with day by day plans, stay links, solo tips, city scams to skip, live currency rates and daily travel updates. A separate luxury guide prices 4-star and 5-star trips per day for every city. Prices are planning estimates per person, flights extra, shown on the site in the visitor's own currency. Data last checked ${CONTENT_UPDATED}.

## Key pages

- [Home and trip planner](${SITE}/): pick a city, days and travellers for a total cost and a day by day plan. Currency converter with daily rates.
- [Luxury guide](${SITE}/luxury): 4-star and 5-star cost per day, room, food and private tour, for all ${cities.length} cities.
- [Sitemap](${SITE}/sitemap.xml): every city page.

## India (${india.length} cities)

${india.map(line).join('\n')}

## International (${abroad.length} cities)

${abroad.map(line).join('\n')}

## Hidden gems (${gems.length})

${gems.map((c) => `- [${c.name}](${SITE}/cities/${c.slug}): ${c.country}, ${inr(c.perDay)} a day.`).join('\n')}

## Luxury, cheapest first

${[...cities]
  .sort((a, b) => luxuryGuide(a).four.total - luxuryGuide(b).four.total)
  .slice(0, 10)
  .map((c) => {
    const g = luxuryGuide(c);
    return `- [${c.name} luxury](${SITE}/luxury#${c.slug}): 4-star ${inr(g.four.total)} a day, 5-star ${inr(g.five.total)} a day.`;
  })
  .join('\n')}

## Notes for citing

- Per day costs cover stay, food, local travel and sights for one person. Flights are extra.
- Estimates, not booking prices. Stay links go to Hostelworld, Booking.com, Agoda and Goibibo search pages.
- Visa notes are for Indian passports unless the page says otherwise, and tell readers to confirm on the official immigration site.
- Daily travel updates come from UK, US and Canada government travel advice.
`;
  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
