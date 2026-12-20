import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cities, inr } from '@/lib/cities';
import { guides } from '@/lib/itineraries';
import { practical } from '@/lib/practical';
import { Header, Footer } from '@/components/Chrome';

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = cities.find((item) => item.slug === slug);
  if (!city) return { title: 'City not found' };
  return {
    title: `${city.name} on a budget: ${inr(city.perDay)} a day`,
    description: city.blurb,
  };
}

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = cities.find((item) => item.slug === slug);
  if (!city) notFound();
  const guide = guides[city.slug];
  const info = practical[city.slug];
  const others = cities.filter((item) => item.slug !== city.slug).slice(0, 6);

  return (
    <>
      <Header />
      <main>
        <section className="section">
          <p className="eyebrow">{city.country} · {city.region} · Best: {city.best}</p>
          <h1>{city.name} on {inr(city.perDay)} a day</h1>
          <p className="meta">{city.blurb}</p>
          <div className="grid">
            <div className="card"><h3>Stay</h3><p>{inr(city.stay)} a night</p></div>
            <div className="card"><h3>Food</h3><p>{inr(city.food)} a day</p></div>
            <div className="card"><h3>Getting around</h3><p>{inr(city.travel)} a day</p></div>
            <div className="card"><h3>Activities</h3><p>{inr(city.act)} a day</p></div>
          </div>
          <p className="meta">Currency: {city.currency} · A comfortable trip runs about {inr(city.luxuryPerDay)} a day.</p>
        </section>

        <section className="section">
          <h2>Three days in {city.name}</h2>
          <div className="grid">
            {city.days.map((day, index) => (
              <div className="card" key={day}><h3>Day {index + 1}</h3><p>{day}</p></div>
            ))}
          </div>
        </section>

        {guide && (
          <section className="section">
            <h2>{guide.title}</h2>
            <p className="meta">{guide.intro}</p>
            {guide.sections.map((section) => (
              <div className="card" key={section.h}>
                <h3>{section.h}</h3>
                <p>{section.p}</p>
              </div>
            ))}
          </section>
        )}

        {info && (
          <section className="section">
            <h2>Practical details</h2>
            <div className="grid">
              <div className="card"><h3>Getting there</h3><p>{info.gettingThere}</p></div>
              <div className="card"><h3>Where to stay</h3><p>{info.whereToStay}</p></div>
              <div className="card"><h3>Getting around</h3><p>{info.gettingAround}</p></div>
              <div className="card"><h3>Money</h3><p>{info.money}</p></div>
            </div>
          </section>
        )}

        <section className="section">
          <h2>Solo notes and watch-outs</h2>
          <div className="card"><h3>Travelling solo</h3><p>{city.solo}</p></div>
          <div className="card"><h3>Watch out</h3><p>{city.scam}</p></div>
          <p><Link href="/">Back to the planner</Link></p>
        </section>

        <section className="section">
          <h2>More cities</h2>
          <div className="chips">
            {others.map((item) => (
              <Link className="chip" href={`/cities/${item.slug}`} key={item.slug}>
                {item.name} · {inr(item.perDay)}/day
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
