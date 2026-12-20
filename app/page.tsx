import type { Metadata } from 'next';
import Link from 'next/link';
import { jsonLd, SITE } from '@/lib/seo';
import SafeImage from '@/components/SafeImage';
import { cities, inr } from '@/lib/cities';
import Planner from '@/components/Planner';
import Currency from '@/components/Currency';
import { CityGrid, Checklist } from '@/components/Chrome';
import Updates from '@/components/Updates';
import HeroRotator from '@/components/HeroRotator';
import { Money, PriceNote } from '@/components/Locale';

export const metadata: Metadata = {
  title: { absolute: 'BudgetTripGuide: Budget Trip Cost Per Day, India and Abroad' },
  description:
    'Daily budget for 28 cities in India and abroad, with day plans, stay links and currency rates.',
  alternates: { canonical: '/' },
  openGraph: { url: SITE },
};

export default function Home() {
  // Index picks, in order, skipping any slug the data does not have.
  const picks = ['jaipur', 'bangkok', 'hanoi', 'bali', 'kathmandu']
    .map((slug) => cities.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);
  const index = (picks.length >= 4 ? picks : cities).slice(0, 5);
  const heroCities = ['bali', 'chefchaouen', 'bangkok', 'luang-prabang', 'jaipur', 'almaty', 'ella', 'tbilisi']
    .map((slug) => cities.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);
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
    ],
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />
      <div className="hero2">
        <div className="hero2-left">
          <h1>Know the cost before you go.</h1>
          <p className="lede">Daily budget for stay, food, local travel and sights in {cities.length} cities.</p>

          <nav className="index" aria-label="City index">
            {index.map((c) => (
              <Link key={c.slug} href={`/cities/${c.slug}`}>
                <span className="index-name">{c.name}<small>{c.country}</small></span>
                <span className="index-dots" aria-hidden="true" />
                <span className="index-price"><Money amount={c.perDay} /><small>/day</small></span>
              </Link>
            ))}
          </nav>

          <PriceNote />
          <p className="hero2-cta">
            <a className="btn" href="#planner">Plan a trip</a>
            <a className="textlink" href="#cities">All {cities.length} cities</a>
          </p>
        </div>

        <HeroRotator cities={heroCities} />
      </div>

      <section id="cities">
        <div className="sec-head">
          <h2>Cities</h2>
        </div>
        <CityGrid cities={cities} />
      </section>

      <section id="planner">
        <div className="sec-head">
          <h2>Trip planner</h2>
        </div>
        <Planner />
      </section>

      <section id="currency">
        <div className="sec-head">
          <h2>Currency</h2>
        </div>
        <Currency />
      </section>

      <section id="solo">
        <div className="cols">
          <div>
            <h2>Solo travel</h2>
            <Checklist />
          </div>
          <div id="scams">
            <h2>Scams to skip</h2>
            <ul className="scamlist">
              {scams.map((c) => (
                <li key={c.slug}>
                  <Link href={`/cities/${c.slug}`}><b>{c.name}</b></Link>
                  <span>{c.scam}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="updates">
        <div className="sec-head">
          <h2>Latest updates</h2>
        </div>
        <Updates />
      </section>


      <section className="band">
        <div className="band-row luxury-row">
          <div className="luxury-copy">
            <h2>Luxury prices</h2>
            <p className="sub">Every city also has a luxury daily price. Pick Luxury in the planner to compare.</p>
            <a className="btn" href="#planner">Compare prices</a>
          </div>
          <SafeImage
            className="luxury-img"
            src={cities.find((c) => c.slug === 'bali')?.img ?? cities[0].img}
            alt="Bali temple gate with mountains behind"
            width={1000}
            height={620}
            sizes="(max-width: 860px) 100vw, 42vw"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
