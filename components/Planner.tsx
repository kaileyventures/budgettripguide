'use client';
import { useMemo, useState } from 'react';
import { cities, inr } from '@/lib/cities';
import { guides } from '@/lib/itineraries';
import { practical } from '@/lib/practical';
import Select from '@/components/Select';

export default function Planner({ initial = 'bangkok' }: { initial?: string }) {
  const [slug, setSlug] = useState(initial);
  const [days, setDays] = useState(5);
  const [tier, setTier] = useState('Budget');
  const [people, setPeople] = useState(1);
  const city = cities.find((c) => c.slug === slug)!;
  const guide = guides[slug];
  const info = practical[slug];
  const mult = tier === 'Budget' ? 1 : tier === 'Comfort' ? 1.9 : city.luxuryPerDay / city.perDay;
  const parts = [
    ['Stay', city.stay],
    ['Food', city.food],
    ['Local travel', city.travel],
    ['Activities', city.act],
  ] as const;
  const perDay = city.perDay * mult;
  const total = perDay * days * people;
  const plan = useMemo(
    () => Array.from({ length: days }, (_, i) => guide.days[i % guide.days.length]),
    [days, guide],
  );
  const text =
    `${city.name}, ${city.country} - ${days} days, ${tier}\nTotal estimate ${inr(total)} for ${people} traveller(s)\n\n` +
    plan
      .map(
        (d, i) =>
          `Day ${i + 1}: ${d.title}\nMorning: ${d.morning}\nAfternoon: ${d.afternoon}\nEvening: ${d.evening}\nTransport: ${d.transport}\nFood: ${d.food}\nDay cost estimate: ${inr(d.cost)} per person, stay extra`,
      )
      .join('\n\n') +
    `\n\nStay: ${tier === 'Budget' ? guide.stay.budget : guide.stay.comfort}\nFood: ${tier === 'Budget' ? guide.food.budget : guide.food.comfort}\nGetting around: ${guide.gettingAround}\nVisa: ${info.visa}\nAirport: ${info.airport}\nSIM: ${info.sim}\nEmergency: ${info.emergency}`;
  return (
    <div className="panel" id="planner">
      <div className="form">
        <div>
          <label htmlFor="city">City</label>
          <Select id="city" value={slug} onChange={setSlug} ariaLabel="City"
            options={cities.map((c) => ({ value: c.slug, label: `${c.name}, ${c.country}`, hint: `${inr(c.perDay)} a day` }))} />
        </div>
        <div>
          <label htmlFor="days">Days: {days}</label>
          <input id="days" type="range" min={1} max={14} value={days} onChange={(e) => setDays(+e.target.value)} />
        </div>
        <div>
          <label>Style</label>
          <div className="seg">
            {['Budget', 'Comfort', 'Luxury'].map((t) => (
              <button key={t} className={tier === t ? 'on' : ''} onClick={() => setTier(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="people">Travellers</label>
          <div className="stepper">
            <button type="button" aria-label="One traveller less" disabled={people <= 1} onClick={() => setPeople(Math.max(1, people - 1))}>−</button>
            <input id="people" type="number" inputMode="numeric" min={1} max={10} value={people} onChange={(e) => setPeople(Math.min(10, Math.max(1, +e.target.value || 1)))} />
            <button type="button" aria-label="One traveller more" disabled={people >= 10} onClick={() => setPeople(Math.min(10, people + 1))}>+</button>
          </div>
        </div>
      </div>
      <div className="total">
        <div><b>{inr(total)}</b><span>total estimate, {people} traveller{people > 1 ? 's' : ''}</span></div>
        <div><b>{inr(perDay)}</b><span>per person, per day</span></div>
        <div><b>{city.best}</b><span>best months</span></div>
      </div>
      {parts.map(([k, v]) => (
        <div key={k}>
          <div className="meta">{k} · {inr(v * mult * days * people)}</div>
          <div className="bar"><i style={{ transform: `scaleX(${v / city.perDay})` }} /></div>
        </div>
      ))}

      <h3 className="planhead">Your {days} days in {city.name}</h3>
      <p className="meta">Real places, realistic day costs. Day cost is per person for entry, local transport and food. Stay is in the total above.</p>
      <div>
        {plan.map((d, i) => (
          <article className="daycard" key={i}>
            <div className="dayhead"><b>Day {i + 1}</b><h4>{d.title}</h4><span className="tag">{inr(d.cost)} / day</span></div>
            <p><b>Morning.</b> {d.morning}</p>
            <p><b>Afternoon.</b> {d.afternoon}</p>
            <p><b>Evening.</b> {d.evening}</p>
            <p className="meta">Transport: {d.transport}</p>
            <p className="meta">Food: {d.food}</p>
          </article>
        ))}
      </div>
      {days > guide.days.length && (
        <p className="meta">Extra days repeat the best of the plan at a slower pace, or add a day trip. That is how real trips work.</p>
      )}

      <h3 className="planhead">Options in {city.name}</h3>
      <div className="cols">
        <div>
          <p><b>Stay, budget.</b> {guide.stay.budget}</p>
          <p><b>Stay, comfort.</b> {guide.stay.comfort}</p>
          <table>
            <tbody>
              {info.lodging.map((l) => (
                <tr key={l.type}><td>{l.type}<br /><span className="meta">{l.area}</span></td><td>{l.price}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <p><b>Food, budget.</b> {guide.food.budget}</p>
          <p><b>Food, comfort.</b> {guide.food.comfort}</p>
          <p><b>Where to eat.</b> {info.foodSpots}</p>
          <p><b>Getting around.</b> {guide.gettingAround}</p>
          <p><b>Transport pass.</b> {info.pass}</p>
        </div>
      </div>

      <h3 className="planhead">Before you go</h3>
      <div className="cols">
        <div>
          <p><b>Visa checklist.</b> {info.visa}</p>
          <p><b>Airport to city.</b> {info.airport}</p>
          <p><b>SIM and data.</b> {info.sim}</p>
        </div>
        <div>
          <p><b>Packing.</b> {info.packing}</p>
          <p><b>Emergency numbers.</b> {info.emergency}</p>
          <p><b>Solo tip.</b> {city.solo}</p>
          <p><b>Scam to skip.</b> {city.scam}</p>
        </div>
      </div>

      <p style={{ marginTop: 22 }}>
        <button className="btn" onClick={() => navigator.clipboard?.writeText(text)}>Copy itinerary</button>
        <button className="btn ghost" onClick={() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = `${city.slug}-itinerary.txt`; a.click(); }}>Download</button>
      </p>
    </div>
  );
}
