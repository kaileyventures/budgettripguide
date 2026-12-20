'use client';
import { useEffect, useState } from 'react';
import type { TravelUpdate } from '@/lib/updates';
import { formatDate } from '@/lib/updates';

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

function UpdateCard({ u }: { u: TravelUpdate }) {
  return (
    <article className="update">
      <p className="meta">
        <span className="tag">{u.country}</span> {formatDate(u.updated)} · {u.source}
      </p>
      <p className="update-text"><strong>{u.title}</strong></p>
      <p className="meta">
        <a href={u.link} target="_blank" rel="noreferrer">Read</a>
      </p>
    </article>
  );
}

export default function Updates() {
  const updates = useUpdates();
  if (updates === null) return <p className="sub">Loading...</p>;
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
        {updates.slice(0, 6).map((u) => (
          <UpdateCard key={`${u.country}-${u.source}-${u.link}`} u={u} />
        ))}
      </div>
      <p className="meta" style={{ marginTop: 14 }}>
        Official UK, US and Canada advice. Indian passport rules can differ.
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
