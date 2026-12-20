// Real travel updates, fetched on the server from GOV.UK foreign travel
// advice Atom feeds (UK Foreign, Commonwealth and Development Office).
// One feed per country covered by the site. Called by /api/updates, whose response is cached for a day
// at the edge, so the section syncs daily with no cron job and no R2.
// Nothing here is written by us: title, summary, date and link all come
// from the feed, and the source is shown next to every item.

export type TravelUpdate = {
  country: string;
  title: string;
  summary: string;
  updated: string; // ISO date from the feed
  link: string;
  source: string;
};

const FEEDS: { country: string; slug: string }[] = [
  { country: 'India', slug: 'india' },
  { country: 'Thailand', slug: 'thailand' },
  { country: 'Vietnam', slug: 'vietnam' },
  { country: 'Indonesia', slug: 'indonesia' },
  { country: 'Nepal', slug: 'nepal' },
  { country: 'UAE', slug: 'united-arab-emirates' },
  { country: 'Singapore', slug: 'singapore' },
  { country: 'Malaysia', slug: 'malaysia' },
  { country: 'Sri Lanka', slug: 'sri-lanka' },
];

const SOURCE = 'GOV.UK travel advice';

function decode(s: string): string {
  return s
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function tag(xml: string, name: string): string {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
}

async function fetchFeed(country: string, slug: string): Promise<TravelUpdate | null> {
  try {
    const res = await fetch(`https://www.gov.uk/foreign-travel-advice/${slug}.atom`, {
      cache: 'no-store',
      headers: { accept: 'application/atom+xml' },
    });
    if (!res.ok) return null;
    const xml = await res.text();
    const entry = xml.match(/<entry>([\s\S]*?)<\/entry>/)?.[1];
    if (!entry) return null;
    const updated = tag(entry, 'updated');
    const summary = tag(entry, 'summary');
    if (!updated || !summary) return null;
    return {
      country,
      title: tag(entry, 'title') || `${country} travel advice`,
      summary,
      updated,
      link: `https://www.gov.uk/foreign-travel-advice/${slug}`,
      source: SOURCE,
    };
  } catch {
    return null;
  }
}

/** Latest official update per covered country, newest first. */
export async function getTravelUpdates(): Promise<TravelUpdate[]> {
  const all = await Promise.all(FEEDS.map((f) => fetchFeed(f.country, f.slug)));
  return all
    .filter((u): u is TravelUpdate => u !== null)
    .sort((a, b) => +new Date(b.updated) - +new Date(a.updated));
}

/** Latest official update for one country, for city pages. */
export async function getCountryUpdate(country: string): Promise<TravelUpdate | null> {
  const feed = FEEDS.find((f) => f.country === country);
  return feed ? fetchFeed(feed.country, feed.slug) : null;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
