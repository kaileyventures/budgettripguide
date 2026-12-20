import type { Metadata } from 'next';
import Link from 'next/link';
import LuxuryGuide from '@/components/LuxuryGuide';
import SafeImage from '@/components/SafeImage';
import { PriceNote } from '@/components/Locale';
import { cities, inr } from '@/lib/cities';
import { luxuryGuide } from '@/lib/luxury';
import { jsonLd, SITE } from '@/lib/seo';

const url = `${SITE}/luxury`;
const bali = cities.find((c) => c.slug === 'bali') ?? cities[0];
const title = 'Luxury Trip Guide: 4-Star and 5-Star Cost Per Day';
const description =
  '4-star and 5-star luxury trip cost per day for 49 cities in India and abroad. Room, food, private tour, 3-day total and hotel search links, shown in your currency.';

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'luxury trip cost per day', '5 star hotel trip cost', '4 star tour package',
    'luxury itinerary India', 'luxury travel guide', 'private tour cost',
  ],
  alternates: { canonical: url },
  openGraph: {
    title, description, url, type: 'website', locale: 'en_IN',
    siteName: 'BudgetTripGuide',
    images: [{ url: bali.img, width: 1200, height: 800, alt: 'Bali, Indonesia luxury trip' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [bali.img] },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export default function LuxuryPage() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${url}#page`, url, name: title,
        description, inLanguage: 'en-IN',
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Luxury', item: url },
        ],
      },
      {
        '@type': 'ItemList', name: 'Luxury cities, 4-star and 5-star cost per day',
        numberOfItems: cities.length,
        itemListElement: cities.map((c, i) => {
          const g = luxuryGuide(c);
          return {
            '@type': 'ListItem', position: i + 1,
            name: `${c.name} luxury trip, 4-star ${inr(g.four.total)} a day, 5-star ${inr(g.five.total)} a day`,
            url: `${url}#${c.slug}`,
          };
        }),
      },
    ],
  };

  return (
    <div className="wrap lux-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(graph) }} />
      <div className="hero cityhero lux-hero">
        <div>
          <nav className="meta" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / Luxury
          </nav>
          <p className="hero-eyebrow">4-star and 5-star</p>
          <h1>Luxury, priced per day.</h1>
          <p className="lede">
            Every city, both levels. Room, food, private tour and the 3-day total,
            in your currency.
          </p>
          <PriceNote />
          <p className="hero2-cta">
            <a className="btn hero-btn" href="#luxury-cities">See cities</a>
            <Link className="hero-play" href="/#planner"><span aria-hidden="true">→</span> Budget planner</Link>
          </p>
        </div>
        <div className="heroimg" data-parallax="0.04">
          <SafeImage src={bali.img} alt="Bali temple gate, luxury trip in Indonesia"
            width={1200} height={800} sizes="(max-width: 760px) 100vw, 50vw" priority fetchPriority="high" />
        </div>
      </div>

      <section id="luxury-cities">
        <div className="sec-head">
          <h2>All {cities.length} cities</h2>
          <p className="sub">
            Estimates per person travelling solo, full room included. Sharing a room
            cuts the stay part. Check live hotel prices before booking.
          </p>
        </div>
        <LuxuryGuide />
      </section>

      <section className="band">
        <div className="band-row">
          <h2>Budget first?</h2>
          <p className="sub">The same cities, priced for hostels, street food and local travel.</p>
          <Link className="btn" href="/#cities">See budget cities</Link>
        </div>
      </section>
    </div>
  );
}
