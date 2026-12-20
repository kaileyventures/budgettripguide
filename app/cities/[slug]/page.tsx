import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cities, inr } from '@/lib/cities';
import { guides } from '@/lib/itineraries';
import { practical } from '@/lib/practical';
import { Header } from '@/components/Chrome';

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = cities.find((item) => item.slug === slug);
  if (!city) return { title: 'City not found' };
  return { title: `${city.name} on a budget: ${inr(city.perDay)} a day`, description: city.blurb };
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
          <p className="lede">{city.blurb}</p>
          <div className="stats">
            <div><strong>{inr(city.stay)}</strong><span>Stay / night</span></div>
            <div><strong>{inr(city.food)}</strong><span>Food / day</span></div>
            <div><strong>{inr(city.travel)}</strong><span>Transport / day</span></div>
            <div><strong>{inr(city.act)}</strong><span>Activities / day</span></div>
          </div>
          <h2>Suggested days</h2>
          <ul>{city.days.map((item) => <li key={item}>{item}</li>)}</ul>
          <p><strong>Solo safety:</strong> {city.solo}</p>
          <p><strong>Watch out:</strong> {city.scam}</p>
        </section>
        {guide && (
          <section className="section">
            <h2>Where to stay and eat</h2>
            <p><strong>Budget stay:</strong> {guide.stay.budget}</p>
            <p><strong>Comfort stay:</strong> {guide.stay.comfort}</p>
            <p><strong>Budget food:</strong> {guide.food.budget}</p>
            <p><strong>Comfort food:</strong> {guide.food.comfort}</p>
            <p><strong>Getting around:</strong> {guide.gettingAround}</p>
            <h2>Day by day</h2>
            {guide.days.map((day) => (
              <article key={day.title}>
                <h3>{day.title}</h3>
                <p><strong>Morning:</strong> {day.morning}</p>
                <p><strong>Afternoon:</strong> {day.afternoon}</p>
                <p><strong>Evening:</strong> {day.evening}</p>
                <p><strong>Transport:</strong> {day.transport}</p>
                <p><strong>Food:</strong> {day.food}</p>
                <p><strong>Cost:</strong> {day.cost}</p>
              </article>
            ))}
          </section>
        )}
        {info && (
          <section className="section">
            <h2>Practical information</h2>
            <h3>Lodging</h3>
            <ul>{info.lodging.map((item) => <li key={`${item.type}-${item.area}`}>{item.type} in {item.area}: {item.price}</li>)}</ul>
            <p><strong>Transport pass:</strong> {info.pass}</p>
            <p><strong>SIM / eSIM:</strong> {info.sim}</p>
            <p><strong>Food spots:</strong> {info.foodSpots}</p>
            <p><strong>Visa:</strong> {info.visa}</p>
            <p><strong>Airport:</strong> {info.airport}</p>
            <p><strong>Packing:</strong> {info.packing}</p>
            <p><strong>Emergency:</strong> {info.emergency}</p>
          </section>
        )}
        <section className="section">
          <h2>More budget cities</h2>
          <ul>{others.map((item) => <li key={item.slug}><Link href={`/cities/${item.slug}`}>{item.name}, {item.country} — {inr(item.perDay)} a day</Link></li>)}</ul>
        </section>
      </main>
      <footer className="section"><p>BudgetTripGuide — realistic daily budgets, checked before you book.</p></footer>
    </>
  );
}
