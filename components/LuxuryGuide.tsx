'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import SafeImage from '@/components/SafeImage';
import { useLocale } from '@/components/Locale';
import { cities } from '@/lib/cities';
import { luxuryGuide, type LuxuryTier } from '@/lib/luxury';
import { luxuryStayLinks } from '@/lib/stay';

const FILTERS = ['All', 'India', 'International', 'Hidden gems'] as const;

function TierBox({ city, tier }: { city: (typeof cities)[number]; tier: LuxuryTier }) {
  const { home, money } = useLocale();
  const links = luxuryStayLinks(city, tier.stars, home);
  return (
    <div className={`lux-tier${tier.stars === 5 ? ' lux-tier-five' : ''}`}>
      <div className="lux-tier-head">
        <b>{'★'.repeat(tier.stars)} {tier.stars}-star</b>
        <span><strong>{money(tier.total)}</strong> / day</span>
      </div>
      <dl className="lux-rows">
        <div><dt>Room</dt><dd>{money(tier.stayLow)}-{money(tier.stayHigh)} / night</dd></div>
        <div><dt>Food</dt><dd>{money(tier.food)} / day</dd></div>
        <div><dt>Private tour</dt><dd>{money(tier.tour)} / day</dd></div>
        <div className="lux-total"><dt>3 days</dt><dd>{money(tier.total * 3)}</dd></div>
      </dl>
      <div className="lux-links">
        {links.map((l) => (
          <a key={l.name} href={l.href} target="_blank" rel="noreferrer"
            aria-label={`Check ${l.note} in ${city.name} on ${l.name}`}>
            {l.name}<span>{l.note}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function LuxuryGuide() {
  const { money } = useLocale();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'guide' | 'low' | 'high'>('guide');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = cities.filter((c) =>
      (filter === 'All' || c.region === filter || (filter === 'Hidden gems' && c.hidden))
      && (!q || `${c.name} ${c.country}`.toLowerCase().includes(q)));
    if (sort === 'low') return [...rows].sort((a, b) => a.luxuryPerDay - b.luxuryPerDay);
    if (sort === 'high') return [...rows].sort((a, b) => b.luxuryPerDay - a.luxuryPerDay);
    return rows;
  }, [filter, query, sort]);

  return (
    <>
      <div className="lux-tools">
        <div className="filters lux-filters" role="group" aria-label="Filter luxury cities">
          {FILTERS.map((f) => (
            <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="lux-searchrow">
          <input
            type="search" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city or country" aria-label="Search luxury cities"
          />
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort luxury cities">
            <option value="guide">Guide order</option>
            <option value="low">Price, low first</option>
            <option value="high">Price, high first</option>
          </select>
        </div>
        <p className="meta">{list.length} of {cities.length} cities. Prices per person, solo, full room. Flights extra.</p>
      </div>

      <div className="lux-grid">
        {list.map((c) => {
          const g = luxuryGuide(c);
          return (
            <article className="lux-card" id={c.slug} key={c.slug}>
              <SafeImage src={c.img} alt={`${c.name}, ${c.country} luxury trip`} width={900} height={560}
                sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 33vw" loading="lazy" />
              <div className="lux-pad">
                <div className="lux-title">
                  <div>
                    <h2>{c.name}</h2>
                    <p className="meta">{c.country} · Best {c.best}{c.hidden ? ' · Hidden gem' : ''}</p>
                  </div>
                  <div className="lux-from">
                    <span>4-star from</span>
                    <b>{money(g.four.total)}/day</b>
                  </div>
                </div>
                <p className="lux-area"><b>Stay area:</b> {g.area} · {g.stayType}</p>
                <div className="lux-tiers">
                  <TierBox city={c} tier={g.four} />
                  <TierBox city={c} tier={g.five} />
                </div>
                <details className="lux-details">
                  <summary>Private tour guide</summary>
                  <ul>
                    {g.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                  <p>Use a private car and licensed local guide for the main sights, start early, keep one slow evening for a good dinner. Confirm pickup, entry tickets, taxes and cancellation in writing.</p>
                  <p className="meta">{g.note}</p>
                </details>
                <p className="lux-budgetlink">
                  <Link href={`/cities/${c.slug}`}>Budget guide for {c.name} →</Link>
                </p>
              </div>
            </article>
          );
        })}
      </div>
      {list.length === 0 && <p className="sub">No city matches. Clear the search.</p>}
    </>
  );
}
