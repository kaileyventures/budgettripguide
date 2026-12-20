import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { cities, inr } from '@/lib/cities';
import { guides } from '@/lib/itineraries';
import { practical } from '@/lib/practical';
import Planner from '@/components/Planner';
import { StayRow } from '@/components/Chrome';
import { CountryUpdate } from '@/components/Updates';
import { jsonLd, SITE } from '@/lib/seo';
import SafeImage from '@/components/SafeImage';
import { Expandable, Icon, InfoGrid } from '@/components/Visual';

const ADVICE_SLUG: Record<string, string> = {
  UAE: 'united-arab-emirates',
  USA: 'usa',
  'United States': 'usa',
};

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
  const description = `${c.name}, ${c.country} on ${inr(c.perDay)} a day. ${c.blurb} 2, 3 and 5 day total cost, day by day plan, hostels and hotels, how to reach, solo tips and scams to skip.`;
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
  const hidden = (c as { hidden?: boolean }).hidden;
  const others = cities
    .filter((x) => x.slug !== c.slug)
    .sort((a, b) =>
      Number(b.region === c.region) - Number(a.region === c.region)
      || Number(Boolean(b.hidden)) - Number(Boolean(a.hidden)));
  const mapsQuery = encodeURIComponent(`${c.name}, ${c.country}`);
  const adviceSlug = ADVICE_SLUG[c.country]
    ?? c.country.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const advice = `https://www.gov.uk/foreign-travel-advice/${adviceSlug}`;
  const url = `${SITE}/cities/${c.slug}`;
  const faqs = [
    [`How much does a budget trip to ${c.name} cost per day?`,
     `About ${inr(c.perDay)} per person per day, budget style: stay ${inr(c.stay)}, food ${inr(c.food)}, local travel ${inr(c.travel)} and sights ${inr(c.act)}. Flights and visa are extra. These are planning estimates.`],
    [`How much for 3 days in ${c.name}?`,
     `About ${inr(c.perDay * 3)} per person for 3 days, budget style. Luxury style is about ${inr(c.luxuryPerDay * 3)}.`],
    [`When is the best time to visit ${c.name}?`, `${c.best}.`],
    [`Is ${c.name} good for solo travellers?`, c.solo],
    ...(info ? [[`Visa for Indian passport holders going to ${c.name}?`, info.visa] as const] : []),
  ] as const;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristDestination', '@id': `${url}#destination`,
        name: `${c.name}, ${c.country}`, description: c.blurb, url,
        image: c.img, inLanguage: 'en-IN',
        address: { '@type': 'PostalAddress', addressCountry: c.country },
        touristType: ['Budget traveller', 'Solo traveller'],
        includesAttraction: c.days.map((d) => ({ '@type': 'TouristAttraction', name: d })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Cities', item: `${SITE}/#cities` },
          { '@type': 'ListItem', position: 3, name: c.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(([q, a]) => ({
          '@type': 'Question', name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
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
            {hidden && <> <span className="tag gem">Hidden gem</span></>}
          </nav>
          <h1>{c.name} on {inr(c.perDay)} a day</h1>
          <p className="lede">{c.blurb}</p>
          <div className="total">
            <div><b>{inr(c.perDay)}</b><span>budget / day</span></div>
            <div><b>{inr(c.perDay * 3)}</b><span>3 days</span></div>
            <div><b>{c.currency}</b><span>currency</span></div>
          </div>
          <p className="hero2-cta">
            <a className="btn" href="#cost">Cost</a>
            <a className="btn ghost" href="#itinerary">Plan days</a>
          </p>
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
        <p className="sub">Per person. Flights extra.</p>
        <div className="costcards">
          {[2, 3, 5].map((d) => (
            <article className="costcard" key={d}>
              <p className="meta">{d} days</p>
              <b>{inr(c.perDay * d)}</b>
              <span>budget</span>
              <span>Luxury {inr(c.luxuryPerDay * d)}</span>
            </article>
          ))}
        </div>
        <div className="pricerows">
          {([
            ['bed', 'Stay', c.stay],
            ['food', 'Food', c.food],
            ['bus', 'Travel', c.travel],
            ['camera', 'Sights', c.act],
          ] as const).map(([icon, k, v]) => (
            <div className="pricerow" key={k}>
              <span className="infoicon"><Icon name={icon} /></span>
              <span className="pricerow-main"><b>{k}</b><span className="minibar"><i style={{ transform: `scaleX(${v / c.perDay})` }} /></span></span>
              <strong>{inr(v)}/day</strong>
            </div>
          ))}
          <div className="pricerow totalrow">
            <span className="infoicon"><Icon name="wallet" /></span>
            <span className="pricerow-main"><b>Total</b><small>per person, budget</small></span>
            <strong>{inr(c.perDay)}/day</strong>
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
            { icon: 'ticket', label: 'Visa, Indian passport', text: info.visa },
            { icon: 'ticket', label: 'Pass', text: info.pass },
            { icon: 'phone', label: 'SIM', text: info.sim },
          ] : []),
          ...(guide ? [{ icon: 'bus', label: `Around ${c.name}`, text: guide.gettingAround }] : []),
        ]} />
        {(info || guide) && (
          <Expandable label="Full arrival details">
            {info && <p><b>Airport / station.</b> {info.airport}</p>}
            {info && <p><b>Visa.</b> {info.visa}</p>}
            {guide && <p><b>Getting around.</b> {guide.gettingAround}</p>}
            {info && <p><b>Pass.</b> {info.pass}</p>}
            {info && <p><b>SIM.</b> {info.sim}</p>}
          </Expandable>
        )}
        <p className="linkrow">
          <a className="btn" href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noreferrer">Maps</a>
          <a className="btn ghost" href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`} target="_blank" rel="noreferrer">Directions</a>
          <a className="btn ghost" href={advice} target="_blank" rel="noreferrer">{c.country} advice</a>
        </p>
      </section>

      <section id="itinerary">
        <h2>Day plan</h2>
        <Planner initial={c.slug} />
      </section>

      <section id="solo">
        <h2>Solo, safe</h2>
        <InfoGrid items={[
          { icon: 'user', label: `Solo in ${c.name}`, text: c.solo },
          { icon: 'shield', label: 'Scam to skip', text: c.scam },
          ...(info ? [{ icon: 'alert', label: 'Emergency', text: info.emergency }] : []),
        ]} />
        <Expandable label="Full solo and safety details">
          <p><b>Solo.</b> {c.solo}</p>
          <p><b>Scam.</b> {c.scam}</p>
          {info && <p><b>Emergency.</b> {info.emergency}</p>}
        </Expandable>
      </section>

      <div id="updates">
        <CountryUpdate country={c.country} />
      </div>


      <section id="faq">
        <h2>{c.name} quick answers</h2>
        <div className="faqs">
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <section id="other-cities">
        <h2>More cities</h2>
        <p className="sub"><Link className="textlink" href="/#cities">All {cities.length} cities</Link></p>
        <div className="citylinks">
          {others.slice(0, 8).map((x) => (
            <Link key={x.slug} href={`/cities/${x.slug}`}>
              <SafeImage src={x.img} alt={`${x.name}, ${x.country}`} width={320} height={200} sizes="(max-width: 760px) 44vw, 22vw" loading="lazy" />
              <b>{x.name} budget guide</b>
              <span>{x.country} · {inr(x.perDay)}/day{x.hidden ? ' · Hidden gem' : ''}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
