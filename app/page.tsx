import type { Metadata } from 'next';
import Link from 'next/link';
import { jsonLd, SITE } from '@/lib/seo';
import Image from 'next/image';
import { cities, inr } from '@/lib/cities';
import Planner from '@/components/Planner';
import Currency from '@/components/Currency';
import { CityGrid, Checklist } from '@/components/Chrome';
import Updates from '@/components/Updates';

export const metadata: Metadata = {
  title: { absolute: 'BudgetTripGuide: Budget Trip Cost Per Day, India and Abroad' },
  description:
    'Budget trip cost per day for 20 cities, including hidden gems. Day by day plans, hostel and hotel links, live currency, solo tips and scam alerts.',
  alternates: { canonical: '/' },
  openGraph: { url: SITE },
};

const FAQS = [
  ['What does the per day cost include?',
   'Stay, food, local travel and sights for one person, budget style. Flights, visa and shopping are extra. Prices are planning estimates, check before you book.'],
  ['Which cities are covered?',
   '20 cities across India and abroad, including hidden gems like Bundi, Orchha, Majuli, Ziro, Pai, Kampot, Ninh Binh and Ella.'],
  ['Is it useful for solo travellers?',
   'Yes. Every city has solo stay areas, a scam to skip, emergency numbers and a day plan you can copy or download.'],
  ['Where do daily updates come from?',
   'Official travel advice from the UK, US and Canada governments, checked daily. Indian passport visa rules can differ, so confirm before booking.'],
] as const;

export default function Home() {
  // Index picks, in order, skipping any slug the data does not have.
  const picks = ['jaipur', 'bangkok', 'hanoi', 'bali', 'kathmandu']
    .map((slug) => cities.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);
  const index = (picks.length >= 4 ? picks : cities).slice(0, 5);
  const hero = cities.find((c) => c.slug === 'bali') ?? cities[0];
  const scams = cities
    .filter((c) => ['agra', 'bangkok', 'goa', 'hanoi', 'bali'].includes(c.slug))
    .slice(0, 5);

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE,
        name: 'BudgetTripGuide',
        description: 'Budget trip cost per day for cities in India and abroad.',
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ItemList', name: 'Budget cities priced per day',
        numberOfItems: cities.length,
        itemListElement: cities.map((c, i) => ({
          '@type': 'ListItem', position: i + 1,
          name: `${c.name} budget trip, ${inr(c.perDay)} a day`,
          url: `${SITE}/cities/${c.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map(([q, a]) => ({
          '@type': 'Question', name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />
      <div className="hero2">
        <div className="hero2-left">
          <p className="eyebrow">BudgetTripGuide · India and abroad</p>
          <h1>Know the cost before you go.</h1>
          <p className="lede">Stay, food, travel, sights. Priced per day.</p>

          <nav className="index" aria-label="City index">
            {index.map((c, i) => (
              <Link key={c.slug} href={`/cities/${c.slug}`}>
                <span className="index-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="index-name">{c.name}<small>{c.country}</small></span>
                <span className="index-dots" aria-hidden="true" />
                <span className="index-price">{inr(c.perDay)}<small>/day</small></span>
              </Link>
            ))}
          </nav>

          <p className="hero2-cta">
            <a className="btn" href="#planner">Plan a trip</a>
            <a className="btn ghost" href="#cities">All {cities.length} cities</a>
          </p>
        </div>

        <Link className="ticket" href={`/cities/${hero.slug}`} aria-label={`${hero.name}, ${inr(hero.perDay)} a day`}>
          <span className="ticket-photo">
            <span className="ph" data-parallax="0.035">
              <Image
                src={hero.img}
                alt={`${hero.name}, ${hero.country}, budget trip at ${inr(hero.perDay)} a day`}
                sizes="(max-width: 760px) 100vw, 42vw"
                fetchPriority="high"
                width={900}
                height={1200}
                priority
              />
            </span>
            <span className="stamp">{cities.length} cities priced</span>
          </span>
          <span className="ticket-stub">
            <span><b>{hero.name}</b>, {hero.country}</span>
            <span>{inr(hero.perDay)} a day</span>
          </span>
        </Link>
      </div>

      <section id="cities">
        <div className="sec-head">
          <h2>Cities</h2>
          <p className="sub">Per day, all in. Tap a city.</p>
        </div>
        <CityGrid cities={cities} />
      </section>

      <section id="planner">
        <div className="sec-head">
          <h2>Plan it</h2>
          <p className="sub">Pick city, days, style. Copy the plan.</p>
        </div>
        <Planner />
      </section>

      <section id="currency">
        <div className="sec-head">
          <h2>Currency</h2>
          <p className="sub">What your rupees become.</p>
        </div>
        <Currency />
      </section>

      <section id="solo">
        <div className="cols">
          <div>
            <h2>Solo</h2>
            <p className="sub">First night booked. Two money backups. App cabs over bargaining.</p>
          </div>
          <Checklist />
        </div>
      </section>

      <section id="scams">
        <h2>Scams to skip</h2>
        <div className="tablewrap">
          <table>
            <tbody>
              {scams.map((c) => (
                <tr key={c.slug}>
                  <td><Link href={`/cities/${c.slug}`}>{c.name}</Link></td>
                  <td>{c.scam}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="updates">
        <div className="sec-head">
          <h2>Latest updates</h2>
          <p className="sub">Official advice, checked daily.</p>
        </div>
        <Updates />
      </section>


      <section id="faq">
        <h2>Quick answers</h2>
        <div className="faqs">
          {FAQS.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="band-row">
          <h2>Want luxury?</h2>
          <p className="sub">Priced next to budget, every city.</p>
          <a className="btn" href="#cities">See prices</a>
        </div>
      </section>
    </div>
  );
}
