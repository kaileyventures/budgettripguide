'use client';
import { useMemo, useState } from 'react';
import { cities, inr } from '@/lib/cities';
import { guides } from '@/lib/itineraries';
import { practical } from '@/lib/practical';
import { places } from '@/lib/places';
import Select from '@/components/Select';

export default function Planner({ initial = 'bangkok' }: { initial?: string }) {
  const [slug, setSlug] = useState(initial);
  const [days, setDays] = useState(5);
  const [tier, setTier] = useState('Budget');
  const [people, setPeople] = useState(1);
  const [added, setAdded] = useState<string[]>([]);
  const [freeFirst, setFreeFirst] = useState(true);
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
  const cityPlaces = places[slug];
  const optional = cityPlaces ? [...cityPlaces.places].sort((a, b) => (freeFirst ? Number(b.free) - Number(a.free) : 0)) : [];
  const addedPlaces = optional.filter((pl) => added.includes(pl.name));
  const addedPerPerson = addedPlaces.reduce((s, pl) => s + pl.cost, 0);
  const baseTotal = perDay * days * people;
  const total = baseTotal + addedPerPerson * people;
  const togglePlace = (name: string) => setAdded((a) => (a.includes(name) ? a.filter((n) => n !== name) : [...a, name]));
  const plan = useMemo(
    () => Array.from({ length: days }, (_, i) => guide.days[i % guide.days.length]),
    [days, guide],
  );
  const text =
    `${city.name}, ${city.country} - ${days} days, ${tier}\nTotal estimate ${inr(total)} for ${people} traveller(s)` +
    (addedPlaces.length ? ` (includes ${inr(addedPerPerson * people)} for added places)` : '') + `\n\n` +
    plan
      .map(
        (d, i) =>
          `Day ${i + 1}: ${d.title}\nMorning: ${d.morning}\nAfternoon: ${d.afternoon}\nEvening: ${d.evening}\nTransport: ${d.transport}\nFood: ${d.food}\nDay cost estimate: ${inr(d.cost)} per person, stay extra`,
      )
      .join('\n\n') +
    (addedPlaces.length
      ? `\n\nYour added places:\n` + addedPlaces.map((pl) => `- ${pl.name} (${pl.free ? 'Free' : inr(pl.cost) + ' estimate per person'}, ${pl.time})`).join('\n')
      : '') +
    `\n\nStay: ${tier === 'Budget' ? guide.stay.budget : guide.stay.comfort}\nFood: ${tier === 'Budget' ? guide.food.budget : guide.food.comfort}\nGetting around: ${guide.gettingAround}\nVisa: ${info.visa}\nAirport: ${info.airport}\nSIM: ${info.sim}\nEmergency: ${info.emergency}`;
  return (
    <div className="panel" id="planner">
      <div className="form">
        <div>
          <label htmlFor="city">City</label>
          <Select id="city" value={slug} onChange={(v) => { setSlug(v); setAdded([]); }} ariaLabel="City"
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
      {addedPlaces.length > 0 && (
        <p className="meta">Base {inr(baseTotal)} + added places {inr(addedPerPerson * people)} ({inr(addedPerPerson)} per person, estimate) = {inr(total)}</p>
      )}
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
          <article className="daycard" key={i} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,230px),1fr))', gap: 16, alignItems: 'stretch' }}>
            <div style={{ position: 'relative', minHeight: 180 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cityPlaces?.dayImages[i % (cityPlaces.dayImages.length || 1)] || city.img} alt={`${city.name} - ${d.title}`} loading="lazy"
                onError={(e) => { const el = e.currentTarget; if (el.src !== city.img) el.src = city.img; }}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12, display: 'block' }} />
              <span className="tag" style={{ position: 'absolute', left: 10, bottom: 10 }}>Day {i + 1}</span>
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="dayhead"><b>Day {i + 1}</b><h4>{d.title}</h4><span className="tag">{inr(d.cost)} / day</span></div>
              <p><b>Morning.</b> {d.morning}</p>
              <p><b>Afternoon.</b> {d.afternoon}</p>
              <p><b>Evening.</b> {d.evening}</p>
              <p className="meta">Transport: {d.transport}</p>
              <p className="meta">Food: {d.food}</p>
            </div>
          </article>
        ))}
      </div>
      {days > guide.days.length && (
        <p className="meta">Extra days repeat the best of the plan at a slower pace, or add a day trip. That is how real trips work.</p>
      )}

      <h3 className="planhead">Add places in {city.name}</h3>
      <p className="meta">Cheap travel is mostly free places plus one or two paid ones you actually care about. Tick a place to add it, the total above updates. Costs are per person estimates, entry only.</p>
      <label style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '10px 0', cursor: 'pointer' }}>
        <input type="checkbox" checked={freeFirst} onChange={(e) => setFreeFirst(e.target.checked)} />
        <span>Free things first</span>
        <span className="tag">Free</span>
        <span className="meta">{optional.filter((pl) => pl.free).length} of {optional.length} places here cost nothing</span>
      </label>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,230px),1fr))', gap: 12 }}>
        {optional.map((pl) => {
          const on = added.includes(pl.name);
          return (
            <label key={pl.name} className="daycard" style={{ display: 'block', cursor: 'pointer', margin: 0, outline: on ? '2px solid currentColor' : 'none' }}>
              <span style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <input type="checkbox" checked={on} onChange={() => togglePlace(pl.name)} aria-label={`Add ${pl.name}`} style={{ marginTop: 3 }} />
                <span style={{ minWidth: 0 }}>
                  <b>{pl.name}</b>{' '}
                  {pl.free ? <span className="tag">Free</span> : <span className="tag">{inr(pl.cost)} est.</span>}
                  <span className="meta" style={{ display: 'block' }}>{pl.time} · {pl.free ? 'no entry cost' : 'per person, estimate'}</span>
                  <span style={{ display: 'block', marginTop: 4 }}>{pl.note}</span>
                  <span className="meta" style={{ display: 'block', marginTop: 6 }}>{on ? 'Added, tap to remove' : 'Tap to add'}</span>
                </span>
              </span>
            </label>
          );
        })}
      </div>
      {addedPlaces.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <h4>Your added places</h4>
          <ul style={{ margin: '8px 0', paddingLeft: 18 }}>
            {addedPlaces.map((pl) => (
              <li key={pl.name} style={{ marginBottom: 6 }}>
                {pl.name} - {pl.free ? 'Free' : `${inr(pl.cost)} estimate per person`} · {pl.time}{' '}
                <button type="button" className="btn ghost" style={{ padding: '2px 10px' }} onClick={() => togglePlace(pl.name)} aria-label={`Remove ${pl.name}`}>Remove</button>
              </li>
            ))}
          </ul>
          <p className="meta">Added places total: {inr(addedPerPerson)} per person, {inr(addedPerPerson * people)} for {people} traveller{people > 1 ? 's' : ''}. Included in the total and in copy/download.</p>
        </div>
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
