import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { cities, inr } from '@/lib/cities';
import { guides } from '@/lib/itineraries';
import { practical } from '@/lib/practical';
import Planner from '@/components/Planner';
import { CountryUpdate } from '@/components/Updates';

// The header and footer come from app/layout.tsx. This page must not render
// its own header, and everything sits inside .wrap for the same padding
// and width as the home page.

const ADVICE_SLUG: Record<string, string> = {
  India: 'india',
  Thailand: 'thailand',
  Vietnam: 'vietnam',
  Indonesia: 'indonesia',
  Nepal: 'nepal',
  UAE: 'united-arab-emirates',
  Singapore: 'singapore',
  Malaysia: 'malaysia',
  'Sri Lanka': 'sri-lanka',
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
  return {
    title: `${c.name} budget trip guide, ${inr(c.perDay)} per day`,
    description: `${c.blurb} Total cost for 2, 3 and 5 days, how to reach, day by day itinerary, stay and food options, solo tips and scam alerts for ${c.name}, ${c.country}.`,
    openGraph: { title: `${c.name} on a budget`, images: [c.img] },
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
  const others = cities.filter((x) => x.slug !== c.slug);
  const mapsQuery = encodeURIComponent(`${c.name}, ${c.country}`);
  const advice = ADVICE_SLUG[c.country]
    ? `https://www.gov.uk/foreign-travel-advice/${ADVICE_SLUG[c.country]}`
    : 'https://www.gov.uk/foreign-travel-advice';
  const json = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: `${c.name}, ${c.country}`,
    description: c.blurb,
  };

  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
      />

      <div className="hero cityhero">
        <div>
          <p className="meta">
            <Link href="/#cities">Cities</Link> / {c.country} · {c.region} ·
            Best: {c.best}
          </p>
          <h1>
            {c.name} on {inr(c.perDay)} a day
          </h1>
          <p className="lede">{c.blurb}</p>
          <div className="total">
            <div>
              <b>{inr(c.perDay)}</b>
              <span>budget per day, one person</span>
            </div>
            <div>
              <b>{inr(c.perDay * 3)}</b>
              <span>3 days total, budget</span>
            </div>
            <div>
              <b>{c.currency}</b>
              <span>local currency</span>
            </div>
          </div>
          <p>
            <a className="btn" href="#cost">
              See total cost
            </a>
            <a className="btn ghost" href="#itinerary">
              Plan my days
            </a>
          </p>
        </div>
        <div className="heroimg" data-parallax="0.04">
          <Image
            src={c.img}
            alt={`${c.name}, ${c.country}`}
            width={1200}
            height={800}
            priority
          />
        </div>
      </div>

      <nav className="jump" aria-label={`On this page, ${c.name}`}>
        <a href="#cost">Total cost</a>
        <a href="#reach">How to reach</a>
        <a href="#itinerary">Day by day plan</a>
        <a href="#solo">Solo and scams</a>
        <a href="#updates">Latest update</a>
        <a href="#other-cities">Other cities</a>
      </nav>

      <section id="cost">
        <h2>Total cost, plain and simple</h2>
        <p className="sub">
          Per person, budget style. Stay, food, local travel and sights are
          included. Flights, visa and shopping are not. Prices are planning
          estimates, check before you book.
        </p>
        <div className="costcards">
          {[2, 3, 5].map((d) => (
            <article className="costcard" key={d}>
              <p className="meta">{d} days in {c.name}</p>
              <b>{inr(c.perDay * d)}</b>
              <span>budget total, one person</span>
              <span>
                Luxury style: {inr(c.luxuryPerDay * d)} ({inr(c.luxuryPerDay)}{' '}
                a day)
              </span>
            </article>
          ))}
        </div>
        <h3 className="planhead">Where the money goes, per day</h3>
        <table>
          <tbody>
            {(
              [
                ['Stay', c.stay],
                ['Food', c.food],
                ['Local travel', c.travel],
                ['Activities and entry tickets', c.act],
              ] as const
            ).map(([k, v]) => (
              <tr key={k}>
                <td>{k}</td>
                <td>{inr(v)} per day</td>
              </tr>
            ))}
            <tr>
              <td>
                <b>Total</b>
              </td>
              <td>
                <b>{inr(c.perDay)} per day</b>
              </td>
            </tr>
          </tbody>
        </table>
        <p className="meta" style={{ marginTop: 16 }}>
          Travelling with more people, or more days?{' '}
          <a className="textlink" href="#itinerary">
            Use the planner below
          </a>{' '}
          and the total updates with your numbers. Paying in {c.currency}?{' '}
          <Link className="textlink" href="/#currency">
            Check today&apos;s currency rate
          </Link>
          .
        </p>
      </section>

      <section id="reach">
        <h2>How to reach {c.name}</h2>
        <div className="cols">
          <div>
            <h3 className="planhead">From the airport or station</h3>
            <p className="sub">{info.airport}</p>
            <h3 className="planhead">Visa, for Indian passports</h3>
            <p className="sub">{info.visa}</p>
          </div>
          <div>
            <h3 className="planhead">Getting around in {c.name}</h3>
            <p className="sub">{guide.gettingAround}</p>
            <p className="sub">
              <b>Transport pass.</b> {info.pass}
            </p>
            <p className="sub">
              <b>SIM and data.</b> {info.sim}
            </p>
          </div>
        </div>
        <p className="linkrow">
          <a
            className="btn"
            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
            target="_blank"
            rel="noreferrer"
          >
            Open {c.name} in Google Maps
          </a>
          <a
            className="btn ghost"
            href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`}
            target="_blank"
            rel="noreferrer"
          >
            Directions to {c.name}
          </a>
          <a className="btn ghost" href={advice} target="_blank" rel="noreferrer">
            Official {c.country} travel advice
          </a>
        </p>
        <p className="meta">
          Directions open in Google Maps, pick your starting point there.
          Visa rules change, confirm on the official page before booking.
        </p>
      </section>

      <section id="itinerary">
        <h2>Day by day plan</h2>
        <p className="sub">
          Pick your days and style. You get a real plan for every day,
          morning to evening, with stay and food options, what to pack, and
          emergency numbers. Copy it or download it for the road.
        </p>
        <Planner initial={c.slug} />
      </section>

      <section id="solo">
        <div className="cols">
          <div>
            <h2>Solo in {c.name}</h2>
            <p className="sub">{c.solo}</p>
            <p className="sub">
              <b>Emergency.</b> {info.emergency}
            </p>
          </div>
          <div>
            <h2>Scam to skip</h2>
            <p className="sub">{c.scam}</p>
            <p className="sub">
              More cities, same plain style:{' '}
              <Link className="textlink" href="/#cities">
                browse all cities with costs
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <div id="updates">
        <CountryUpdate country={c.country} />
      </div>

      <section id="other-cities">
        <h2>Other cities</h2>
        <p className="sub">
          Every city page has the same clear layout: total cost, how to
          reach, and a day by day plan.
        </p>
        <div className="citylinks">
          {others.map((x) => (
            <Link key={x.slug} href={`/cities/${x.slug}`}>
              <b>{x.name}</b>
              <span>
                {x.country} · {inr(x.perDay)} a day · 3 days{' '}
                {inr(x.perDay * 3)}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
