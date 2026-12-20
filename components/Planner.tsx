'use client';
import { useMemo, useState } from 'react';
import { cities, inr } from '@/lib/cities';
import { guides, type CityGuide } from '@/lib/itineraries';
import { practical, type Practical } from '@/lib/practical';
import { places } from '@/lib/places';
import Select from '@/components/Select';
import { StayRow } from '@/components/Chrome';
import { Expandable, Icon, InfoGrid, shortText } from '@/components/Visual';
import { FALLBACK_IMG } from '@/components/SafeImage';

// New cities may land in lib/cities.ts before their guide does. Fall back
// to the short day list on the city itself instead of crashing.
function fallbackGuide(city: (typeof cities)[number]): CityGuide {
  return {
    stay: { budget: `Hostels and guesthouses, about ${inr(city.stay)} a night.`, comfort: 'Private room, central area.' },
    food: { budget: `Local places, about ${inr(city.food)} a day.`, comfort: 'Sit-down restaurants.' },
    gettingAround: 'Walk the centre, app cab for the rest.',
    days: (city.days.length ? city.days : [city.blurb]).map((d) => ({
      title: d, morning: d, afternoon: 'Slow afternoon, local food.',
      evening: 'Sunset point, early night.', transport: 'Walk or app cab.',
      food: 'Eat where locals queue.', cost: city.food + city.travel + city.act,
    })),
  };
}

const fallbackInfo: Practical = {
  lodging: [], pass: 'Ask at your stay.', sim: 'Local SIM or eSIM.',
  foodSpots: 'Markets and busy local places.', visa: 'Check official rules before booking.',
  airport: 'Prepaid taxi or app cab from arrivals.', packing: 'Layers, walking shoes, power bank.',
  emergency: 'Ask your stay for local numbers.',
};

export default function Planner({ initial = 'bangkok' }: { initial?: string }) {
  const [slug, setSlug] = useState(
    cities.some((c) => c.slug === initial) ? initial : cities[0].slug,
  );
  const [days, setDays] = useState(5);
  const [tier, setTier] = useState('Budget');
  const [people, setPeople] = useState(1);
  const [added, setAdded] = useState<string[]>([]);
  const [freeFirst, setFreeFirst] = useState(true);
  const city = cities.find((c) => c.slug === slug) ?? cities[0];
  const guide = guides[slug] ?? fallbackGuide(city);
  const info = practical[slug] ?? fallbackInfo;
  const mult = tier === 'Budget' ? 1 : tier === 'Comfort' ? 1.9 : city.luxuryPerDay / city.perDay;
  const parts = [
    ['Stay', city.stay],
    ['Food', city.food],
    ['Travel', city.travel],
    ['Sights', city.act],
  ] as const;
  const perDay = city.perDay * mult;
  const cityPlaces = places[slug];
  const optional = cityPlaces
    ? [...cityPlaces.places].sort((a, b) => (freeFirst ? Number(b.free) - Number(a.free) : 0))
    : [];
  const addedPlaces = optional.filter((pl) => added.includes(pl.name));
  const addedPerPerson = addedPlaces.reduce((s, pl) => s + pl.cost, 0);
  const baseTotal = perDay * days * people;
  const total = baseTotal + addedPerPerson * people;
  const togglePlace = (name: string) =>
    setAdded((a) => (a.includes(name) ? a.filter((n) => n !== name) : [...a, name]));
  const plan = useMemo(
    () => Array.from({ length: days }, (_, i) => guide.days[i % guide.days.length]),
    [days, guide],
  );
  const text =
    `${city.name}, ${city.country} - ${days} days, ${tier}\nTotal estimate ${inr(total)} for ${people} traveller(s)` +
    (addedPlaces.length ? ` (includes ${inr(addedPerPerson * people)} for added places)` : '') + '\n\n' +
    plan
      .map((d, i) =>
        `Day ${i + 1}: ${d.title}\nMorning: ${d.morning}\nAfternoon: ${d.afternoon}\nEvening: ${d.evening}\nTransport: ${d.transport}\nFood: ${d.food}\nDay cost estimate: ${inr(d.cost)} per person, stay extra`)
      .join('\n\n') +
    (addedPlaces.length
      ? '\n\nAdded places:\n' + addedPlaces.map((pl) => `- ${pl.name} (${pl.free ? 'Free' : inr(pl.cost) + ' estimate per person'}, ${pl.time})`).join('\n')
      : '') +
    `\n\nStay: ${tier === 'Budget' ? guide.stay.budget : guide.stay.comfort}\nFood: ${tier === 'Budget' ? guide.food.budget : guide.food.comfort}\nGetting around: ${guide.gettingAround}\nVisa: ${info.visa}\nAirport: ${info.airport}\nSIM: ${info.sim}\nEmergency: ${info.emergency}`;

  return (
    <div className="panel" id="planner">
      <div className="form">
        <div>
          <label htmlFor="city">City</label>
          <Select id="city" value={slug} onChange={(v) => { setSlug(v); setAdded([]); }} ariaLabel="City"
            options={cities.map((c) => ({ value: c.slug, label: `${c.name}, ${c.country}`, hint: `${inr(c.perDay)}/day` }))} />
        </div>
        <div>
          <label htmlFor="days">Days: {days}</label>
          <input id="days" type="range" min={1} max={14} value={days} onChange={(e) => setDays(+e.target.value)} />
        </div>
        <div>
          <label>Style</label>
          <div className="seg">
            {['Budget', 'Comfort', 'Luxury'].map((t) => (
              <button key={t} className={tier === t ? 'on' : ''} onClick={() => setTier(t)}>{t}</button>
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
        <div><b>{inr(total)}</b><span>total, {people} traveller{people > 1 ? 's' : ''}</span></div>
        <div><b>{inr(perDay)}</b><span>per person / day</span></div>
        <div><b>{city.best}</b><span>best months</span></div>
      </div>
      {addedPlaces.length > 0 && (
        <p className="meta">Base {inr(baseTotal)} + places {inr(addedPerPerson * people)} = {inr(total)}</p>
      )}
      {parts.map(([k, v]) => (
        <div key={k}>
          <div className="meta">{k} · {inr(v * mult * days * people)}</div>
          <div className="bar"><i style={{ transform: `scaleX(${v / city.perDay})` }} /></div>
        </div>
      ))}

      <h3 className="planhead">{days} days in {city.name}</h3>
      <div>
        {plan.map((d, i) => (
          <article className="daycard planday" key={i}>
            <div className="dayimg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cityPlaces?.dayImages[i % (cityPlaces.dayImages.length || 1)] || city.img}
                alt={`${city.name} - ${d.title}`}
                loading="lazy"
                decoding="async"
                width={640}
                height={420}
                onError={(e) => { const el = e.currentTarget; if (!el.dataset.fbk) { el.dataset.fbk = '1'; el.src = city.img; } else if (el.src !== FALLBACK_IMG) el.src = FALLBACK_IMG; }}
              />
              <span className="tag">Day {i + 1}</span>
            </div>
            <div className="daybody">
              <div className="dayhead"><b>Day {i + 1}</b><h4>{d.title}</h4><span className="tag">{inr(d.cost)}/day</span></div>
              <div className="timeline">
                <p><Icon name="sun" /><span><b>Morning</b>{shortText(d.morning, 92)}</span></p>
                <p><Icon name="camera" /><span><b>Afternoon</b>{shortText(d.afternoon, 92)}</span></p>
                <p><Icon name="pin" /><span><b>Evening</b>{shortText(d.evening, 92)}</span></p>
              </div>
              <div className="chiprow">
                <span className="chip"><Icon name="bus" />{shortText(d.transport, 54)}</span>
                <span className="chip"><Icon name="food" />{shortText(d.food, 54)}</span>
              </div>
              <Expandable label="Full day">
                <p><b>Morning.</b> {d.morning}</p>
                <p><b>Afternoon.</b> {d.afternoon}</p>
                <p><b>Evening.</b> {d.evening}</p>
                <p><b>Transport.</b> {d.transport}</p>
                <p><b>Food.</b> {d.food}</p>
              </Expandable>
            </div>
          </article>
        ))}
      </div>
      {days > guide.days.length && <p className="meta">Extra days repeat the best bits, slower.</p>}

      {optional.length > 0 && (
        <div className="addplaces">
          <div className="addplaces-head">
            <div>
              <h3 className="planhead">Add extra places</h3>
              <p>Tap a place to add it to your plan and total.</p>
            </div>
            <button type="button" className={`free-toggle${freeFirst ? ' on' : ''}`} aria-pressed={freeFirst} onClick={() => setFreeFirst(!freeFirst)}>
              Free first <span>{optional.filter((pl) => pl.free).length} free</span>
            </button>
          </div>
          <div className="placegrid">
            {optional.map((pl) => {
              const on = added.includes(pl.name);
              return (
                <button type="button" key={pl.name} className={`placecard${on ? ' on' : ''}`} aria-pressed={on} aria-label={`${on ? 'Remove' : 'Add'} ${pl.name}. ${pl.note}`} onClick={() => togglePlace(pl.name)}>
                  <span className="place-check" aria-hidden="true">{on ? '✓' : '+'}</span>
                  <span className="place-main">
                    <b>{pl.name}</b>
                    <small>{pl.time}</small>
                  </span>
                  <span className={`place-price${pl.free ? ' free' : ''}`}>{pl.free ? 'FREE' : inr(pl.cost)}</span>
                </button>
              );
            })}
          </div>
          <div className={`added-bar${addedPlaces.length ? ' on' : ''}`} aria-live="polite">
            {addedPlaces.length
              ? <><b>{addedPlaces.length} added</b><span>{addedPlaces.map((pl) => pl.name).join(' · ')}</span><strong>+{inr(addedPerPerson * people)}</strong></>
              : <><b>Nothing added yet</b><span>Free places are marked FREE.</span></>}
          </div>
        </div>
      )}

      <h3 className="planhead">Stay and food</h3>
      <InfoGrid items={[
        { icon: 'bed', label: 'Budget stay', text: guide.stay.budget, chip: `${inr(city.stay)}/night` },
        { icon: 'bed', label: 'Comfort stay', text: guide.stay.comfort },
        { icon: 'food', label: 'Budget food', text: guide.food.budget, chip: `${inr(city.food)}/day` },
        { icon: 'food', label: 'Comfort food', text: guide.food.comfort },
      ]} />
      {info.lodging.length > 0 && (
        <div className="pricerows">
          {info.lodging.map((l) => (
            <div className="pricerow" key={l.type}>
              <span className="infoicon"><Icon name="bed" /></span>
              <span className="pricerow-main"><b>{l.type}</b><small>{l.area}</small></span>
              <strong>{l.price}</strong>
            </div>
          ))}
        </div>
      )}
      <StayRow city={city} />
      <Expandable label="Food areas, transport and pass">
        <p><b>Where to eat.</b> {info.foodSpots}</p>
        <p><b>Getting around.</b> {guide.gettingAround}</p>
        <p><b>Pass.</b> {info.pass}</p>
        <p><b>Budget stay.</b> {guide.stay.budget}</p>
        <p><b>Comfort stay.</b> {guide.stay.comfort}</p>
        <p><b>Budget food.</b> {guide.food.budget}</p>
        <p><b>Comfort food.</b> {guide.food.comfort}</p>
      </Expandable>

      <h3 className="planhead">Before you go</h3>
      <InfoGrid items={[
        { icon: 'ticket', label: 'Visa', text: info.visa },
        { icon: 'plane', label: 'Airport', text: info.airport },
        { icon: 'phone', label: 'SIM', text: info.sim },
        { icon: 'bag', label: 'Pack', text: info.packing },
        { icon: 'alert', label: 'Emergency', text: info.emergency },
        { icon: 'user', label: 'Solo', text: city.solo },
        { icon: 'shield', label: 'Scam to skip', text: city.scam },
      ]} />
      <Expandable label="Full before-you-go details">
        <p><b>Visa.</b> {info.visa}</p>
        <p><b>Airport.</b> {info.airport}</p>
        <p><b>SIM.</b> {info.sim}</p>
        <p><b>Pack.</b> {info.packing}</p>
        <p><b>Emergency.</b> {info.emergency}</p>
        <p><b>Solo.</b> {city.solo}</p>
        <p><b>Scam.</b> {city.scam}</p>
      </Expandable>

      <p className="plan-actions">
        <button className="btn" onClick={() => navigator.clipboard?.writeText(text)}>Copy plan</button>
        <button className="btn ghost" onClick={() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = `${city.slug}-itinerary.txt`; a.click(); }}>Download</button>
      </p>
    </div>
  );
}
