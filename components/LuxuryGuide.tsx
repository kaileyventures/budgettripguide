'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import SafeImage from '@/components/SafeImage';
import Select from '@/components/Select';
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
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = matchMedia('(max-width: 860px)');
    const update = () => setPageSize(mq.matches ? 4 : 6);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // City pages link here as /luxury#slug. Open the page that city sits on.
  // Pagination links are /luxury?page=2 so crawlers reach every card.
  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get('page'));
    if (n > 1) setPage(n);
    const slug = location.hash.slice(1);
    const i = cities.findIndex((c) => c.slug === slug);
    if (i < 0) return;
    const size = matchMedia('(max-width: 860px)').matches ? 4 : 6;
    setPage(Math.floor(i / size) + 1);
    requestAnimationFrame(() =>
      document.getElementById(slug)?.scrollIntoView({ block: 'start' }));
  }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = cities.filter((c) =>
      (filter === 'All' || c.region === filter || (filter === 'Hidden gems' && c.hidden))
      && (!q || `${c.name} ${c.country}`.toLowerCase().includes(q)));
    if (sort === 'low') return [...rows].sort((a, b) => a.luxuryPerDay - b.luxuryPerDay);
    if (sort === 'high') return [...rows].sort((a, b) => b.luxuryPerDay - a.luxuryPerDay);
    return rows;
  }, [filter, query, sort]);

  const pageCount = Math.max(1, Math.ceil(list.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * pageSize;
  const pageCities = list.slice(start, start + pageSize);
  const go = (next: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    const n = Math.min(pageCount, Math.max(1, next));
    setPage(n);
    history.replaceState(null, '', n > 1 ? `/luxury?page=${n}#luxury-cities` : '/luxury#luxury-cities');
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const pageHref = (n: number) =>
    (n > 1 ? `/luxury?page=${n}#luxury-cities` : '/luxury#luxury-cities');
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pageCount || Math.abs(n - safePage) <= 1,
  );

  return (
    <>
      <div className="lux-tools">
        <div className="filters lux-filters" role="group" aria-label="Filter luxury cities">
          {FILTERS.map((f) => (
            <button key={f} className={filter === f ? 'on' : ''}
              onClick={() => { setFilter(f); setPage(1); }}>{f}</button>
          ))}
        </div>
        <div className="lux-searchrow">
          <input
            type="search" value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search city or country" aria-label="Search luxury cities"
          />
          <Select
            id="lux-sort" value={sort} ariaLabel="Sort luxury cities"
            onChange={(v) => { setSort(v as typeof sort); setPage(1); }}
            options={[
              { value: 'guide', label: 'Guide order' },
              { value: 'low', label: 'Price, low first' },
              { value: 'high', label: 'Price, high first' },
            ]}
          />
        </div>
      </div>

      <div className="lux-grid" ref={gridRef}>
        {pageCities.map((c) => {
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
                <p className="lux-area"><b>Stay:</b> {g.area} · {g.stayType}</p>
                <div className="lux-tiers">
                  <TierBox city={c} tier={g.four} />
                  <TierBox city={c} tier={g.five} />
                </div>
                <details className="lux-details">
                  <summary>Private tour guide</summary>
                  <ul>
                    {g.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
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
      {list.length > pageSize && (
        <nav className="pagination" aria-label="Luxury city pages">
          {safePage === 1
            ? <span className="pagination-off" aria-hidden="true">←</span>
            : <a href={pageHref(safePage - 1)} onClick={go(safePage - 1)} aria-label="Previous page" rel="prev">←</a>}
          {pages.map((n, i) => (
            <span key={n} className="pagination-item">
              {i > 0 && n - pages[i - 1] > 1 && <span className="pagination-gap" aria-hidden="true">…</span>}
              <a href={pageHref(n)} className={n === safePage ? 'on' : ''}
                aria-current={n === safePage ? 'page' : undefined}
                aria-label={`Page ${n}`} onClick={go(n)}>{n}</a>
            </span>
          ))}
          {safePage === pageCount
            ? <span className="pagination-off" aria-hidden="true">→</span>
            : <a href={pageHref(safePage + 1)} onClick={go(safePage + 1)} aria-label="Next page" rel="next">→</a>}
          <span className="pagination-range">{start + 1}–{Math.min(start + pageSize, list.length)} of {list.length}</span>
        </nav>
      )}
    </>
  );
}
