'use client';
import { useEffect, useState } from 'react';
import type { TravelUpdate } from '@/lib/updates';
import { formatDate } from '@/lib/updates';
import { useLocale } from '@/components/Locale';

function useUpdates() {
  const [updates, setUpdates] = useState<TravelUpdate[] | null>(null);
  useEffect(() => {
    fetch('/api/updates')
      .then((r) => r.json())
      .then((d) => setUpdates(d.updates ?? []))
      .catch(() => setUpdates([]));
  }, []);
  return updates;
}

function shortSource(source: string) {
  if (source.includes('GOV.UK')) return 'UK advice';
  if (source.includes('Canada')) return 'Canada advice';
  if (source.includes('State')) return 'US advice';
  return source;
}

function UpdateCard({ u }: { u: TravelUpdate }) {
  return (
    <a className="update" aria-label={`${u.country}: ${u.title}`} href={u.link} target="_blank" rel="noreferrer">
      <span className="update-country">{u.country}</span>
      <span className="update-main">
        <strong>{u.title}</strong>
        <small>{formatDate(u.updated)} · {shortSource(u.source)}</small>
      </span>
      <span className="update-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

export default function Updates() {
  const { home } = useLocale();
  const updates = useUpdates();
  if (updates === null) return <p className="sub">Loading</p>;
  if (updates.length === 0) {
    return (
      <p className="sub">
        Could not load. Check{' '}
        <a className="textlink" href="https://www.gov.uk/foreign-travel-advice" target="_blank" rel="noreferrer">
          GOV.UK travel advice
        </a>{' '}
        before booking.
      </p>
    );
  }
  return (
    <>
      <div className="updates">
        {updates.slice(0, 4).map((u) => (
          <UpdateCard key={`${u.country}-${u.source}-${u.link}`} u={u} />
        ))}
      </div>
      <p className="meta updates-note">
        {home.code === 'IN'
          ? 'Official UK, US and Canada advice. Indian passport rules can differ.'
          : `Official UK, US and Canada advice. ${home.name} passport rules can differ.`}
      </p>
    </>
  );
}

export function CountryUpdate({ country }: { country: string }) {
  const updates = useUpdates();
  const items = (updates ?? []).filter((x) => x.country === country).slice(0, 3);
  if (items.length === 0) return null;
  return (
    <section>
      <h2>{country} updates</h2>
      <div className="updates">
        {items.map((u) => (
          <UpdateCard key={`${u.country}-${u.source}-${u.link}`} u={u} />
        ))}
      </div>
    </section>
  );
}
