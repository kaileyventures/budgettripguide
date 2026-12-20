import Link from 'next/link';
import Image from 'next/image';
import { cities, inr } from '@/lib/cities';
import Planner from '@/components/Planner';
import Currency from '@/components/Currency';
import { CityGrid, Checklist } from '@/components/Chrome';
import Updates from '@/components/Updates';

export default function Home() {
  const strip = ['jaipur', 'bangkok', 'bali'].map(
    (slug) => cities.find((c) => c.slug === slug)!,
  );
  const cheapest = cities.reduce((a, b) => (b.perDay < a.perDay ? b : a));
  const india = cities.filter((c) => c.region === 'India').length;

  return (
    <div className="wrap">
      <div className="hero">
        <div className="hero-top">
          <h1>Budget trips across India and the world, priced per day.</h1>
          <div className="hero-side">
            <p className="lede">
              Stay, food, local travel and sights, added up before you book.
              Day by day itineraries, live currency rates, and the solo
              traveller problems solved before they happen.
            </p>
            <p>
              <a className="btn" href="#planner">Make my itinerary</a>
              <a className="btn ghost" href="#cities">Browse cities</a>
            </p>
          </div>
        </div>

        <svg className="route" viewBox="0 0 1200 30" preserveAspectRatio="none" aria-hidden="true">
          <path d="M8 22 C 300 4, 620 30, 900 12 L 1192 18" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="7 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <circle cx="8" cy="22" r="5" fill="currentColor" />
          <circle cx="600" cy="19" r="5" fill="currentColor" />
          <circle cx="1192" cy="18" r="5" fill="currentColor" />
        </svg>

        <div className="strip">
          {strip.map((c, i) => (
            <Link key={c.slug} className="photo" href={`/cities/${c.slug}`}>
              <span className="ph" data-parallax={['0.02', '0.045', '0.03'][i]}>
                <Image
                  src={c.img}
                  alt={`${c.name}, ${c.country}`}
                  width={1000}
                  height={760}
                  priority={i === 0}
                />
              </span>
              <span className="price-tag">
                <b>{c.name}</b>
                <span>{inr(c.perDay)} a day, budget</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="stats">
          <span><b>{cities.length} cities</b> priced, budget and luxury</span>
          <span><b>{inr(cheapest.perDay)} a day</b> cheapest, in {cheapest.name}</span>
          <span><b>{india} in India, {cities.length - india} abroad</b> to start</span>
        </div>

        <nav className="chips" aria-label="Jump to a city">
          <span>Jump to a city</span>
          {cities.map((c) => (
            <Link key={c.slug} href={`/cities/${c.slug}`}>{c.name}</Link>
          ))}
        </nav>
      </div>

      <section id="start">
        <div className="sec-head solo">
          <h2>Start here</h2>
          <p className="sub">Three clear paths. Pick one, everything else is one tap away.</p>
        </div>
        <div className="paths">
          <a className="path" href="#cities">
            <span><span className="meta">Know the cost</span><b>Pick a city, see the total</b></span>
            <span>Per day cost and 2, 3 and 5 day totals on every city page, budget and luxury side by side.</span>
            <span className="go">Browse cities →</span>
          </a>
          <a className="path" href="#planner">
            <span><span className="meta">Make the plan</span><b>Day by day itinerary</b></span>
            <span>Morning, afternoon and evening for every day, with stay, food and how to reach. Copy or download it.</span>
            <span className="go">Make my itinerary →</span>
          </a>
          <a className="path" href="#updates">
            <span><span className="meta">Before you book</span><b>Currency and latest updates</b></span>
            <span>Live currency rates and official travel advice, synced daily, so old rules do not catch you.</span>
            <span className="go">Check updates →</span>
          </a>
        </div>
      </section>

      <section id="cities">
        <div className="sec-head">
          <h2>Cities, with estimated costs</h2>
          <p className="sub">Four Indian and eight international cities to start, each with an estimated per day budget that includes stay, food, local travel and sights. Luxury prices sit next to budget ones, so the upgrade is a choice, not a surprise.</p>
        </div>
        <CityGrid cities={cities} />
      </section>

      <section id="itinerary">
        <div className="sec-head">
          <h2>Itinerary maker</h2>
          <p className="sub">Pick a city, days and style. The plan and the money update together, then copy it or download it for the road.</p>
        </div>
        <Planner />
      </section>

      <section id="currency">
        <div className="sec-head">
          <h2>Currency, updated daily</h2>
          <p className="sub">Rates load live every day. If the rate service is unreachable, saved rates show with a clear note, never silently.</p>
        </div>
        <Currency />
      </section>

      <section id="solo">
        <div className="cols">
          <div>
            <h2>Solo, sorted</h2>
            <p className="sub">The problems solo travellers actually hit: single room pricing, eating alone, money backup, safety after dark, and meeting people without forcing it. Hostels with group dinners, app cabs over bargaining, two money backups, first night always booked.</p>
          </div>
          <Checklist />
        </div>
      </section>

      <section id="scams">
        <div className="sec-head solo">
          <h2>Scam alerts</h2>
          <p className="sub">The five that catch budget travellers most, city by city.</p>
        </div>
        <div className="tablewrap">
          <table>
            <thead><tr><th>Where</th><th>Watch for</th></tr></thead>
            <tbody>
              {cities
                .filter((c) => ['agra', 'bangkok', 'goa', 'hanoi', 'bali'].includes(c.slug))
                .map((c) => (
                  <tr key={c.slug}>
                    <td><Link href={`/cities/${c.slug}`}>{c.name}, {c.country}</Link></td>
                    <td>{c.scam}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="updates">
        <div className="sec-head">
          <h2>Local updates, synced daily</h2>
          <p className="sub">The latest official travel advice change for every country on this site, pulled fresh once a day. New rule, changed fee, outdated info removed at the source.</p>
        </div>
        <Updates />
      </section>

      <section className="band">
        <div className="sec-head">
          <h2>Luxury, when you want it</h2>
          <div>
            <p className="sub">Budget is the focus, not a cage. Every city page shows the luxury per day next to the budget one, heritage hotels, private transfers and the splurge worth paying for, priced before you commit.</p>
            <p style={{ marginTop: 22 }}><a className="btn" href="#cities">See luxury prices</a></p>
          </div>
        </div>
      </section>
    </div>
  );
}
