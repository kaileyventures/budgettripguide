'use client';
import { useMemo, useState } from 'react';
import { cities } from '@/lib/cities';
import { guides, type CityGuide } from '@/lib/itineraries';
import { practical, type Practical } from '@/lib/practical';
import { places } from '@/lib/places';
import { extraGuides } from '@/lib/extra';
import Select from '@/components/Select';
import { StayRow } from '@/components/Chrome';
import { Icon, InfoGrid, ScamList } from '@/components/Visual';
import { scams } from '@/lib/scams';
import { FALLBACK_IMG } from '@/components/SafeImage';
import { useLocale } from '@/components/Locale';
import { simText, visaText } from '@/lib/locale';

// New cities may land in lib/cities.ts before their guide does. Fall back
// to the short day list on the city itself instead of crashing.
function fallbackGuide(city: (typeof cities)[number]): CityGuide {
  return {
    stay: { budget: `Hostels and guesthouses, about ₹${city.stay.toLocaleString('en-IN')} a night.`, comfort: 'Private room, central area.' },
    food: { budget: `Local places, about ₹${city.food.toLocaleString('en-IN')} a day.`, comfort: 'Sit-down restaurants.' },
    gettingAround: 'Check local transport after you arrive.',
    days: (city.days.length ? city.days : [city.blurb]).map((d) => ({
      title: d, morning: d, afternoon: 'Free time.',
      evening: 'Free time.', transport: 'Check local options.',
      food: 'Local restaurants.', cost: city.food + city.travel + city.act,
    })),
  };
}

const fallbackInfo: Practical = {
  lodging: [], pass: 'Ask at your stay.', sim: 'Local SIM or eSIM.',
  foodSpots: 'Markets and busy local places.', visa: 'Check official rules before booking.',
  airport: 'Prepaid taxi or app cab from arrivals.', packing: 'Layers, walking shoes, power bank.',
  emergency: 'Ask your stay for local numbers.',
};

export default function Planner({ initial = 'bangkok', compact = false }: { initial?: string; compact?: boolean }) {
  const { home, money, text: convert } = useLocale();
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
  const allDays = useMemo(
    () => [...guide.days, ...(extraGuides[slug]?.days ?? [])],
    [guide, slug],
  );
  const plan = useMemo(() => allDays.slice(0, days), [allDays, days]);
  const dayImages = useMemo(
    () => [...(cityPlaces?.dayImages ?? []), ...(extraGuides[slug]?.images ?? [])],
    [cityPlaces, slug],
  );
  const text =
    `${city.name}, ${city.country} - ${days} days, ${tier}\nTotal estimate ${money(total)} for ${people} traveller(s)` +
    (addedPlaces.length ? ` (includes ${money(addedPerPerson * people)} for added places)` : '') + '\n\n' +
    plan
      .map((d, i) =>
        `Day ${i + 1}: ${d.title}\nMorning: ${convert(d.morning)}\nAfternoon: ${convert(d.afternoon)}\nEvening: ${convert(d.evening)}\nTransport: ${convert(d.transport)}\nFood: ${convert(d.food)}\nDay cost estimate: ${money(d.cost)} per person, stay extra`)
      .join('\n\n') +
    (addedPlaces.length
      ? '\n\nAdded places:\n' + addedPlaces.map((pl) => `- ${pl.name} (${pl.free ? 'Free' : money(pl.cost) + ' estimate per person'}, ${pl.time})`).join('\n')
      : '') +
    `\n\nStay: ${convert(tier === 'Budget' ? guide.stay.budget : guide.stay.comfort)}\nFood: ${convert(tier === 'Budget' ? guide.food.budget : guide.food.comfort)}\nGetting around: ${convert(guide.gettingAround)}\nVisa: ${convert(visaText(home, city.country, info.visa))}\nAirport: ${convert(info.airport)}\nSIM: ${convert(simText(home, city.country, info.sim))}\nEmergency: ${convert(info.emergency)}\n\nScams to skip in ${city.name}:\n${(scams[city.slug] ?? []).map((x) => `- ${x.title}: ${x.text}`).join('\n')}`;

  return (
    <div className="panel" id="planner">
      <div className="form">
        <div>
          <label htmlFor="city">City</label>
          <Select id="city" value={slug} onChange={(v) => { setSlug(v); setAdded([]); }} ariaLabel="City"
            options={cities.map((c) => ({ value: c.slug, label: `${c.name}, ${c.country}`, hint: `${money(c.perDay)}/day` }))} />
        </div>
        <div>
          <label htmlFor="days">Days: {days}</label>
          <input id="days" type="range" min={1} max={10} value={days} onChange={(e) => setDays(+e.target.value)} />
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
        <div><b>{money(total)}</b><span>total, {people} traveller{people > 1 ? 's' : ''}</span></div>
        <div><b>{money(perDay)}</b><span>per person / day</span></div>
        <div><b>{city.best}</b><span>best months</span></div>
      </div>
      {addedPlaces.length > 0 && (
        <p className="meta">Base {money(baseTotal)} + places {money(addedPerPerson * people)} = {money(total)}</p>
      )}
      {parts.map(([k, v]) => (
        <div key={k}>
          <div className="meta">{k} · {money(v * mult * days * people)}</div>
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
                src={dayImages[i] || city.img}
                alt={`${city.name} - ${d.title}`}
                loading="lazy"
                decoding="async"
                width={640}
                height={420}
                onError={(e) => { const el = e.currentTarget; if (!el.dataset.fbk) { el.dataset.fbk = '1'; el.src = city.img; } else if (el.src !== FALLBACK_IMG) el.src = FALLBACK_IMG; }}
              />
            </div>
            <div className="daybody">
              <div className="dayhead"><b>Day {i + 1}</b><h4>{d.title}</h4><span className="daycost">{money(d.cost)}/day</span></div>
              <div className="timeline">
                {([
                  ['Morning', d.morning],
                  ['Afternoon', d.afternoon],
                  ['Evening', d.evening],
                  ['Transport', d.transport],
                  ['Food', d.food],
                ] as const).map(([label, value]) => (
                  <div className="tl-row" key={label}>
                    <b>{label}</b>
                    <p>{convert(value)}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      

      {optional.length > 0 && (
        <div className="addplaces">
          <div className="addplaces-head">
            <h3 className="planhead">Add extra places</h3>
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
                  <span className={`place-price${pl.free ? ' free' : ''}`}>{pl.free ? 'FREE' : money(pl.cost)}</span>
                </button>
              );
            })}
          </div>
          {addedPlaces.length > 0 && (
            <div className="added-bar on" aria-live="polite">
              <b>{addedPlaces.length} added</b>
              <span>{addedPlaces.map((pl) => pl.name).join(' · ')}</span>
              <strong>+{money(addedPerPerson * people)}</strong>
            </div>
          )}
        </div>
      )}

      <h3 className="planhead">Stay and food</h3>
      <InfoGrid items={[
        { icon: 'bed', label: 'Budget stay', text: guide.stay.budget, chip: `${money(city.stay)}/night` },
        { icon: 'bed', label: 'Comfort stay', text: guide.stay.comfort },
        { icon: 'food', label: 'Budget food', text: guide.food.budget, chip: `${money(city.food)}/day` },
        { icon: 'food', label: 'Comfort food', text: guide.food.comfort },
      ]} />
      {info.lodging.length > 0 && (
        <div className="pricerows lodgingrows">
          {info.lodging.map((l) => (
            <div className="pricerow" key={l.type}>
              <span className="info-icon"><Icon name="bed" /></span><span className="pricerow-main"><b>{l.type}</b><small>{l.area}</small></span>
              <strong>{convert(l.price)}</strong>
            </div>
          ))}
        </div>
      )}
      <StayRow city={city} />
      <InfoGrid items={[
        { icon: 'food', label: 'Where to eat', text: info.foodSpots },
        { icon: 'bus', label: 'Getting around', text: guide.gettingAround },
        { icon: 'ticket', label: 'Pass', text: info.pass },
      ]} />

      {!compact && (<>
      <h3 className="planhead">Before you go</h3>
      <InfoGrid items={[
        { icon: 'ticket', label: 'Visa', text: info.visa, kind: 'visa' as const, dest: city.country },
        { icon: 'plane', label: 'Airport', text: info.airport },
        { icon: 'phone', label: 'SIM', text: info.sim, kind: 'sim' as const, dest: city.country },
        { icon: 'bag', label: 'Pack', text: info.packing },
        { icon: 'alert', label: 'Emergency', text: info.emergency },
        { icon: 'user', label: 'Solo', text: city.solo },
      ]} />
      <ScamList cityName={city.name} items={scams[city.slug] ?? []} />
      </>)}

      <p className="plan-actions">
        <button className="btn" onClick={() => navigator.clipboard?.writeText(text)}>Copy plan</button>
        <button className="btn ghost" onClick={() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = `${city.slug}-itinerary.txt`; a.click(); }}>Download</button>
      </p>
    </div>
  );
}
