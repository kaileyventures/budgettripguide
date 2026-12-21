import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { cities, inr } from '@/lib/cities';
import { guides } from '@/lib/itineraries';
import { practical } from '@/lib/practical';
import Planner from '@/components/Planner';
import { StayRow } from '@/components/Chrome';
import { CountryUpdate } from '@/components/Updates';
import { CONTENT_UPDATED, jsonLd, ORGANIZATION, SITE } from '@/lib/seo';
import SafeImage from '@/components/SafeImage';
import { InfoGrid, ScamList } from '@/components/Visual';
import { scams } from '@/lib/scams';
import { HomeAdviceLink, Money, PriceNote } from '@/components/Locale';

export function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = cities.find((x) => x.slug === slug);
  if (!c) return {};
  const url = `${SITE}/cities/${c.slug}`;
  const title = `${c.name} Budget Trip: ${inr(c.perDay)} a Day, Itinerary and Stay`;
  const description = `${c.name}, ${c.country} on ${inr(c.perDay)} a day. ${c.blurb} Day plan, stay, how to reach, best ${c.best}, solo tips, scams.`;
  return {
    title,
    description,
    keywords: [
      `${c.name} budget trip`, `${c.name} itinerary`, `${c.name} trip cost`,
      `${c.name} hostels`, `solo travel ${c.name}`, `best time to visit ${c.name}`,
      ...(c.hidden ? [`${c.name} hidden gem`] : []),
    ],
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: 'article', locale: 'en_IN',
      siteName: 'BudgetTripGuide',
      images: [{ url: c.img, width: 1200, height: 800, alt: `${c.name}, ${c.country}` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [c.img] },
    robots: {
      index: true, follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = cities.find((x) => x.slug === slug);
  if (!c) notFound();
  const info = practical[c.slug];
  const guide = guides[c.slug];
  const others = cities
    .filter((x) => x.slug !== c.slug)
    .sort((a, b) =>
      Number(b.region === c.region) - Number(a.region === c.region)
      || Number(Boolean(b.hidden)) - Number(Boolean(a.hidden)));
  const mapsQuery = encodeURIComponent(`${c.name}, ${c.country}`);
  const url = `${SITE}/cities/${c.slug}`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION,
      {
        '@type': 'WebPage', '@id': `${url}#page`, url,
        name: `${c.name} Budget Trip: ${inr(c.perDay)} a Day, Itinerary and Stay`,
        description: `${c.name}, ${c.country} on ${inr(c.perDay)} a day. ${c.blurb}`,
        inLanguage: 'en-IN', dateModified: CONTENT_UPDATED,
        isPartOf: { '@id': `${SITE}/#website` },
        publisher: { '@id': `${SITE}/#organization` },
        about: { '@id': `${url}#destination` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'TouristDestination', '@id': `${url}#destination`,
        name: `${c.name}, ${c.country}`, description: c.blurb, url,
        image: c.img, inLanguage: 'en-IN',
        address: { '@type': 'PostalAddress', addressCountry: c.country },
        touristType: ['Budget traveller', 'Solo traveller'],
        includesAttraction: c.days.map((d) => ({ '@type': 'TouristAttraction', name: d })),
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Cities', item: `${SITE}/#cities` },
          { '@type': 'ListItem', position: 3, name: c.name, item: url },
        ],
      },
      ...(guide
        ? [{
            '@type': 'TouristTrip',
            name: `${c.name} budget itinerary, ${guide.days.length} day plan`,
            description: `Day by day plan for ${c.name} at about ${inr(c.perDay)} a day, stay, food, local travel and sights. Estimate, flights extra.`,
            url, touristType: ['Budget traveller', 'Solo traveller'],
            itinerary: {
              '@type': 'ItemList',
              numberOfItems: guide.days.length,
              itemListElement: guide.days.map((d, i) => ({
                '@type': 'ListItem', position: i + 1,
                name: `Day ${i + 1}: ${d.title}`,
              })),
            },
          }]
        : []),
    ],
  };

  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(graph) }}
      />

      <div className="hero cityhero">
        <div>
          <nav className="meta" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/#cities">Cities</Link> / {c.name} · {c.country} · Best {c.best}
          </nav>
          <h1>{c.name} on <Money amount={c.perDay} /> a day</h1>
          <p className="lede">{c.blurb}</p>
        </div>
        <div className="heroimg" data-parallax="0.04">
          <SafeImage src={c.img} alt={`${c.name}, ${c.country}, budget trip at ${inr(c.perDay)} a day`} width={1200} height={800} sizes="(max-width: 760px) 100vw, 50vw" priority fetchPriority="high" />
        </div>
      </div>

      <nav className="jump" aria-label={`On this page, ${c.name}`}>
        <a href="#cost">Cost</a>
        <a href="#reach">Reach</a>
        <a href="#itinerary">Plan</a>
        <a href="#solo">Solo</a>
        <a href="#updates">Updates</a>
        <a href="#other-cities">More cities</a>
      </nav>

      <section id="cost">
        <h2>Cost</h2>
        <p className="sub">Per person, flights not included.</p>
        <PriceNote />
        <p className="costline">
          2 days <Money amount={c.perDay * 2} /> · 3 days <Money amount={c.perDay * 3} /> · 5 days <Money amount={c.perDay * 5} />
          <span><Link className="textlink" href={`/luxury#${c.slug}`}>Luxury <Money amount={c.luxuryPerDay} /> a day</Link></span>
        </p>
        <div className="pricerows">
          {([
            ['bed', 'Stay', c.stay],
            ['food', 'Food', c.food],
            ['bus', 'Travel', c.travel],
            ['camera', 'Sights', c.act],
          ] as const).map(([, k, v]) => (
            <div className="pricerow" key={k}>
              <span className="pricerow-main"><b>{k}</b><span className="minibar"><i style={{ transform: `scaleX(${v / c.perDay})` }} /></span></span>
              <strong><Money amount={v} />/day</strong>
            </div>
          ))}
          <div className="pricerow totalrow">
            <span className="pricerow-main"><b>Total</b><small>per person, budget</small></span>
            <strong><Money amount={c.perDay} />/day</strong>
          </div>
        </div>
        <h3 className="planhead">Stay in {c.name}</h3>
        <StayRow city={c} />
        <p className="meta">
          More days or people? <a className="textlink" href="#itinerary">Use the planner</a>.
          Paying in {c.currency}? <Link className="textlink" href="/#currency">Currency rate</Link>.
        </p>
      </section>

      <section id="reach">
        <h2>Getting there</h2>
        <InfoGrid items={[
          ...(info ? [
            { icon: 'plane', label: 'Airport / station', text: info.airport },
            { icon: 'ticket', label: 'Visa', text: info.visa, kind: 'visa' as const, dest: c.country },
            { icon: 'ticket', label: 'Pass', text: info.pass },
            { icon: 'phone', label: 'SIM', text: info.sim, kind: 'sim' as const, dest: c.country },
          ] : []),
          ...(guide ? [{ icon: 'bus', label: `Around ${c.name}`, text: guide.gettingAround }] : []),
        ]} />
          <p className="linkrow">
          <a className="btn" href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noreferrer">Maps</a>
          <a className="btn ghost" href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`} target="_blank" rel="noreferrer">Directions</a>
          <HomeAdviceLink destCountry={c.country} />
        </p>
      </section>

      <section id="itinerary">
        <h2>Day plan</h2>
        <Planner initial={c.slug} compact />
      </section>

      <section id="solo">
        <h2>Solo travel</h2>
        <InfoGrid items={[
          { icon: 'user', label: `Solo in ${c.name}`, text: c.solo },
          ...(info ? [{ icon: 'alert', label: 'Emergency', text: info.emergency }, { icon: 'bag', label: 'Pack', text: info.packing }] : []),
        ]} />
        <ScamList cityName={c.name} items={scams[c.slug] ?? []} />
      </section>

      <div id="updates">
        <CountryUpdate country={c.country} />
      </div>


      <section id="other-cities">
        <h2>More cities</h2>
        <p className="sub"><Link className="textlink" href="/#cities">All {cities.length} cities</Link></p>
        <div className="citylinks">
          {others.slice(0, 8).map((x) => (
            <Link key={x.slug} href={`/cities/${x.slug}`}>
              <SafeImage src={x.img} alt={`${x.name}, ${x.country}`} width={320} height={200} sizes="(max-width: 760px) 44vw, 22vw" loading="lazy" />
              <b>{x.name}</b>
              <span>{x.country} · <Money amount={x.perDay} />/day</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
