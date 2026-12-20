// Real travel updates, fetched on the server from three official sources,
// verified live 2026-12-20:
//   1. GOV.UK foreign travel advice Atom feed, one per country
//      (https://www.gov.uk/foreign-travel-advice/<slug>.atom, 200 atom+xml)
//   2. U.S. Department of State travel advisories RSS, one feed for all
//      countries (https://travel.state.gov/_res/rss/TAsTWs.xml, 200 text/xml);
//      the item whose title starts with the country name is used.
//   3. Government of Canada travel advice pages, one per country
//      (https://travel.gc.ca/destinations/<slug>, 200 text/html; Canada
//      publishes no RSS for these, so the "Latest updates" / "Last updated"
//      lines and the risk-level heading are read from the page itself).
// Australia Smartraveller was unreachable from the server (connection
// timeout) and India's MEA travel advisories list none of the countries
// covered here, so neither is used rather than faked.
// Called by /api/updates, whose response is cached for a day at the edge,
// so the section syncs daily with no cron job and no R2.
// Nothing here is written by us: title, summary, date and link all come
// from the source, and the source is shown next to every item. One source
// failing never breaks the others (Promise.allSettled throughout).

export type TravelUpdate = {
  country: string;
  title: string;
  summary: string;
  updated: string; // ISO date from the source
  link: string;
  source: string;
};

const COUNTRIES: { country: string; slug: string; usName: string; caSlug?: string }[] = [
  { country: 'India', slug: 'india', usName: 'India' },
  { country: 'Thailand', slug: 'thailand', usName: 'Thailand' },
  { country: 'Vietnam', slug: 'vietnam', usName: 'Vietnam' },
  { country: 'Indonesia', slug: 'indonesia', usName: 'Indonesia' },
  { country: 'Nepal', slug: 'nepal', usName: 'Nepal' },
  { country: 'UAE', slug: 'united-arab-emirates', usName: 'United Arab Emirates' },
  { country: 'Singapore', slug: 'singapore', usName: 'Singapore' },
  { country: 'Malaysia', slug: 'malaysia', usName: 'Malaysia' },
  { country: 'Sri Lanka', slug: 'sri-lanka', usName: 'Sri Lanka' },
  { country: 'Cambodia', slug: 'cambodia', usName: 'Cambodia' },
  { country: 'Laos', slug: 'laos', usName: 'Laos' },
  { country: 'Georgia', slug: 'georgia', usName: 'Georgia' },
  { country: 'Kazakhstan', slug: 'kazakhstan', usName: 'Kazakhstan' },
  { country: 'Morocco', slug: 'morocco', usName: 'Morocco' },
  { country: 'Turkey', slug: 'turkey', usName: 'Turkey', caSlug: 'turkiye' },
  { country: 'Egypt', slug: 'egypt', usName: 'Egypt' },
  { country: 'Portugal', slug: 'portugal', usName: 'Portugal' },
  { country: 'Hungary', slug: 'hungary', usName: 'Hungary' },
  { country: 'Uzbekistan', slug: 'uzbekistan', usName: 'Uzbekistan' },
];

const MAX_PER_COUNTRY = 3;

const HEADERS = {
  'user-agent': 'Mozilla/5.0 (compatible; BudgetTripGuide/1.0)',
};

async function fetchText(url: string, accept: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      headers: { ...HEADERS, accept },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

function decode(s: string): string {
  return s
    .replace(/<!\[CDATA\[/g, '')
    .replace(/\]\]>/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim();
}

function tag(xml: string, name: string): string {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
}

const MONTHS: Record<string, string> = {
  jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
  jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
};

/** "16 Jun 2025" / "06 November 2026" -> ISO date, or '' if unparseable. */
function parseDate(text: string): string {
  const m = text.match(/(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})/);
  if (!m) return '';
  const month = MONTHS[m[2].slice(0, 3).toLowerCase()];
  if (!month) return '';
  return `${m[3]}-${month}-${m[1].padStart(2, '0')}T00:00:00.000Z`;
}

// --- Source 1: GOV.UK Atom, one feed per country ---------------------------

async function fetchGovUk(c: (typeof COUNTRIES)[number]): Promise<TravelUpdate | null> {
  const xml = await fetchText(
    `https://www.gov.uk/foreign-travel-advice/${c.slug}.atom`,
    'application/atom+xml',
  );
  if (!xml) return null;
  const entry = xml.match(/<entry>([\s\S]*?)<\/entry>/)?.[1];
  if (!entry) return null;
  const updated = tag(entry, 'updated');
  const summary = tag(entry, 'summary');
  if (!updated || !summary || Number.isNaN(+new Date(updated))) return null;
  return {
    country: c.country,
    title: tag(entry, 'title') || `${c.country} travel advice`,
    summary,
    updated,
    link: `https://www.gov.uk/foreign-travel-advice/${c.slug}`,
    source: 'GOV.UK travel advice (UK)',
  };
}

// --- Source 2: U.S. Department of State RSS, one feed for all countries ----

async function fetchUsState(): Promise<TravelUpdate[]> {
  const xml = await fetchText(
    'https://travel.state.gov/_res/rss/TAsTWs.xml',
    'application/rss+xml, text/xml',
  );
  if (!xml) return [];
  const byUsName = new Map(COUNTRIES.map((c) => [c.usName, c.country]));
  const out: TravelUpdate[] = [];
  for (const item of xml.match(/<item>[\s\S]*?<\/item>/g) ?? []) {
    const title = tag(item, 'title');
    // Titles look like "India - Level 2: Exercise Increased Caution".
    const country = byUsName.get(title.split(' - Level')[0].trim());
    if (!country) continue;
    const updated = parseDate(tag(item, 'pubDate'));
    const link = tag(item, 'link');
    // Description is the full advisory HTML; keep only its opening
    // paragraph ("Exercise increased caution in ... due to ...").
    const rawDescription =
      item.match(/<description>([\s\S]*?)<\/description>/)?.[1] ?? '';
    const summary = decode(rawDescription.split(/<\/p>/i)[0]);
    if (!updated || !link || !summary) continue;
    out.push({
      country,
      title,
      summary,
      updated,
      link,
      source: 'U.S. Department of State',
    });
  }
  return out;
}

// --- Source 3: Government of Canada destination pages ----------------------

async function fetchCanada(c: (typeof COUNTRIES)[number]): Promise<TravelUpdate | null> {
  const html = await fetchText(
    `https://travel.gc.ca/destinations/${c.caSlug ?? c.slug}`,
    'text/html',
  );
  if (!html) return null;
  const latest = html.match(/Latest updates:\s*<\/b>([^<]+)/)?.[1];
  const lastUpdated = html.match(/Last updated:\s*<\/b>([^<]+)/)?.[1];
  // Main risk-level heading, e.g. "India - Exercise a high degree of caution"
  // (regional advisories use a different class and are skipped).
  const heading = html.match(
    /class="AdvisoryContainer (?:ExNormal|ExHigh|AvoidNonEssential|AvoidAll)">\s*<h3>([\s\S]*?)<\/h3>/,
  )?.[1];
  const updated = lastUpdated ? parseDate(decode(lastUpdated)) : '';
  const summary = latest ? decode(latest) : '';
  if (!updated || !summary) return null;
  return {
    country: c.country,
    title: heading ? decode(heading) : `${c.country} travel advice`,
    summary,
    updated,
    link: `https://travel.gc.ca/destinations/${c.caSlug ?? c.slug}`,
    source: 'Government of Canada travel advice',
  };
}

// --- Merge ------------------------------------------------------------------

function settled<T>(results: PromiseSettledResult<T | null>[]): T[] {
  return results
    .filter(
      (r): r is PromiseFulfilledResult<T> =>
        r.status === 'fulfilled' && r.value !== null,
    )
    .map((r) => r.value);
}

/**
 * Latest official update per source per covered country (max 3 per
 * country, deduped), mixed sources, newest first.
 */
export async function getTravelUpdates(): Promise<TravelUpdate[]> {
  const [govUk, usState, canada] = await Promise.all([
    Promise.allSettled(COUNTRIES.map(fetchGovUk)),
    Promise.allSettled([fetchUsState()]),
    Promise.allSettled(COUNTRIES.map(fetchCanada)),
  ]);
  const all = [
    ...settled(govUk),
    ...settled(usState).flat(),
    ...settled(canada),
  ].sort((a, b) => +new Date(b.updated) - +new Date(a.updated));

  const seen = new Set<string>();
  const perCountry = new Map<string, number>();
  return all.filter((u) => {
    const key = `${u.country}|${u.source}|${u.link}|${u.summary.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    const count = perCountry.get(u.country) ?? 0;
    if (count >= MAX_PER_COUNTRY) return false;
    perCountry.set(u.country, count + 1);
    return true;
  });
}

/** Up to 3 latest official updates for one country, newest first. */
export async function getCountryUpdates(country: string): Promise<TravelUpdate[]> {
  const updates = await getTravelUpdates();
  return updates.filter((u) => u.country === country).slice(0, MAX_PER_COUNTRY);
}

/** Latest official update for one country, for city pages. */
export async function getCountryUpdate(country: string): Promise<TravelUpdate | null> {
  const updates = await getCountryUpdates(country);
  return updates[0] ?? null;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
