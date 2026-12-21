'use client';
import Link from 'next/link';
import SafeImage from '@/components/SafeImage';
import { useEffect, useRef, useState } from 'react';
import { stayLinks, type StayCity } from '@/lib/stay';
import { HomeSwitcher, useLocale } from '@/components/Locale';

export function Header() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const t = localStorage.getItem('btg-theme')
      || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = t;
    setDark(t === 'dark');
  }, []);
  const flip = () => {
    const t = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    localStorage.setItem('btg-theme', t);
    setDark(!dark);
  };
  return (
    <header>
      <div className="wrap nav">
        <Link className="brand" href="/">Budget<b>Trip</b>Guide</Link>
        <nav>
          <Link href="/#cities">Cities</Link>
          <Link href="/#planner">Plan</Link>
          <Link href="/#currency">Currency</Link>
          <Link href="/luxury">Luxury</Link>
          <Link href="/#solo">Solo</Link>
          <Link href="/#updates">Updates</Link>
        </nav>
        <div className="nav-actions">
          <HomeSwitcher />
          <button
            className="toggle"
            onClick={flip}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={dark ? 'Light theme' : 'Dark theme'}
          >
            {dark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

type GridCity = {
  slug: string; name: string; country: string; region: string;
  perDay: number; luxuryPerDay: number; best: string; img: string;
  blurb: string; hidden?: boolean;
};

const FILTERS = ['All', 'India', 'International', 'Hidden gems', 'Luxury'];

export function CityGrid({ cities }: { cities: GridCity[] }) {
  const { money } = useLocale();
  const [f, setF] = useState('All');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const gridRef = useRef<HTMLDivElement>(null);
  // Pagination pages are real links (/?page=2#cities) so crawlers can
  // reach every city, not just the first page of cards.
  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get('page'));
    if (n > 1) setPage(n);
  }, []);
  useEffect(() => {
    const mq = matchMedia('(max-width: 860px)');
    const update = () => setPageSize(mq.matches ? 8 : 12);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  const list = cities.filter((c) =>
    f === 'All'
    || c.region === f
    || (f === 'Hidden gems' && c.hidden)
    || (f === 'Luxury' && c.luxuryPerDay > 12000));
  const pageCount = Math.max(1, Math.ceil(list.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * pageSize;
  const pageCities = list.slice(start, start + pageSize);
  const go = (next: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    const n = Math.min(pageCount, Math.max(1, next));
    setPage(n);
    history.replaceState(null, '', n > 1 ? `/?page=${n}#cities` : '/#cities');
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const pageHref = (n: number) => (n > 1 ? `/?page=${n}#cities` : '/#cities');
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pageCount || Math.abs(n - safePage) <= 1,
  );
  return (
    <>
      <div className="filters" role="group" aria-label="Filter cities">
        {FILTERS.map((x) => (
          <button key={x} className={f === x ? 'on' : ''} onClick={() => { setF(x); setPage(1); history.replaceState(null, '', '/#cities'); }}>
            {x}
          </button>
        ))}
      </div>
      <div className="grid city-grid" ref={gridRef}>
        {pageCities.map((c) => (
          <article className="card" key={c.slug}>
            <Link className="cardlink" href={`/cities/${c.slug}`}>
              <SafeImage src={c.img} alt={`${c.name}, ${c.country} budget trip guide`} width={800} height={520} sizes="(max-width: 760px) 96px, (max-width: 1200px) 33vw, 25vw" loading="lazy" />
              <div className="pad">
                <h3>{c.name}</h3>
                <div className="meta">{c.country} · {c.best}</div>
                {c.hidden && <div className="chiprow cardchips"><span className="chip gemchip">Hidden gem</span></div>}
              </div>
              <div className="price">
                <b>{money(c.perDay)}</b>
                <span> a day</span>
                <span className="price3"> · 3 days {money(c.perDay * 3)}</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      {list.length > pageSize && (
        <nav className="pagination" aria-label="City pages">
          {safePage === 1
            ? <span className="pagination-off" aria-hidden="true">←</span>
            : <a href={pageHref(safePage - 1)} onClick={go(safePage - 1)} aria-label="Previous page" rel="prev">←</a>}
          {pages.map((n, i) => (
            <span key={n} className="pagination-item">
              {i > 0 && n - pages[i - 1] > 1 && <span className="pagination-gap" aria-hidden="true">…</span>}
              <a href={pageHref(n)} className={n === safePage ? 'on' : ''} aria-current={n === safePage ? 'page' : undefined} aria-label={`Page ${n}`} onClick={go(n)}>{n}</a>
            </span>
          ))}
          {safePage === pageCount
            ? <span className="pagination-off" aria-hidden="true">→</span>
            : <a href={pageHref(safePage + 1)} onClick={go(safePage + 1)} aria-label="Next page" rel="next">→</a>}
          <span className="pagination-range">{start + 1}–{Math.min(start + pageSize, list.length)} of {list.length}</span>
        </nav>
      )}
      {list.length === 0 && <p className="sub" style={{ marginTop: 20 }}>None yet.</p>}
    </>
  );
}

export function StayRow({ city }: { city: StayCity }) {
  const { home } = useLocale();
  return (
    <div className="stayrow">
      <div className="staylinks">
        {stayLinks(city, home).map((l) => (
          <a key={l.name} href={l.href} target="_blank" rel="noreferrer" aria-label={`Check ${l.note} prices on ${l.name}`}>
            <b>{l.name}</b>
            <span>{l.note}<i className="stay-check"> · Check price</i></span>
          </a>
        ))}
      </div>
      <p className="meta">Choose pay at property where offered.</p>
    </div>
  );
}

export function Checklist() {
  const items = [
    'Passport and visa copies offline',
    'Emergency contact shared',
    'Card plus cash backup',
    'Offline maps saved',
    'First night booked',
    'SIM or eSIM ready',
    'Insurance in phone',
  ];
  const [done, setDone] = useState<boolean[]>(Array(items.length).fill(false));
  return (
    <div>
      <div className="check">
        {items.map((x, i) => (
          <label key={x}>
            <input
              type="checkbox"
              checked={done[i]}
              onChange={() => setDone(done.map((d, j) => (j === i ? !d : d)))}
            />
            {x}
          </label>
        ))}
      </div>
    </div>
  );
}
