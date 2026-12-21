import type { Metadata } from 'next';
import Link from 'next/link';
import { CONTENT_UPDATED, jsonLd, ORGANIZATION, SITE } from '@/lib/seo';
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
    'Daily budget for 49 cities in India and abroad, with day plans, stay links and currency rates.',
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
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION,
      {
        '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE,
        name: 'BudgetTripGuide',
        description: 'Budget trip cost per day for cities in India and abroad.',
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE}/#organization` },
      },
      {
        '@type': 'WebPage', '@id': `${SITE}/#page`, url: SITE,
        name: 'BudgetTripGuide: Budget Trip Cost Per Day, India and Abroad',
        description:
          'Daily budget for 49 cities in India and abroad, with day plans, stay links and currency rates.',
        inLanguage: 'en-IN', dateModified: CONTENT_UPDATED,
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': `${SITE}/#organization` },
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
      <div className="hero2 hero-jadoo">
        <div className="hero2-left">
          <p className="hero-eyebrow">Budget trips, priced per day</p>
          <h1>Travel more.<br />Spend <span className="hero-under">less</span>.</h1>
          <p className="lede">Real daily costs for {cities.length} cities. Stay, food, travel, sights. No guesswork.</p>
          <p className="hero2-cta">
            <a className="btn hero-btn" href="#planner">Plan my trip</a>
            <a className="hero-play" href="#cities"><span aria-hidden="true">→</span> Browse cities</a>
          </p>
          <nav className="hero-chips" aria-label="Popular cities">
            {index.map((c) => (
              <Link key={c.slug} href={`/cities/${c.slug}`}>{c.name} <b><Money amount={c.perDay} /></b></Link>
            ))}
          </nav>
          <PriceNote />
        </div>
        <div className="hero-visual">
          <span className="hero-blob" aria-hidden="true" />
          <span className="hero-plane p1" aria-hidden="true">✈</span>
          <span className="hero-plane p2" aria-hidden="true">✈</span>
          <SafeImage className="hero-traveller" src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1080&q=80" alt="Traveller with a map planning a trip" width={1080} height={1200} sizes="(max-width:860px) 100vw, 44vw" priority fetchPriority="high" />
          <HeroRotator cities={heroCities} />
        </div>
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
        <h2>Solo travel</h2>
        <Checklist />
      </section>

      <section id="updates">
        <div className="sec-head">
          <h2>Latest updates</h2>
        </div>
        <Updates />
      </section>


      <section className="band luxury-band">
        <div className="band-row luxury-row">
          <div className="luxury-copy">
            <p className="luxury-eyebrow">★ ★ ★ ★ ★</p>
            <h2>Want luxury?</h2>
            <p className="sub">4-star and 5-star, every city.</p>
            <Link className="btn luxury-btn" href="/luxury">See luxury guide →</Link>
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
