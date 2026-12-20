'use client';
import { useEffect, useState } from 'react';
import type { TravelUpdate } from '@/lib/updates';
import { formatDate } from '@/lib/updates';

// Client fetch from /api/updates, cached a day at the edge.
// Pages stay static, so no R2 incremental cache is needed.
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

export default function Updates() {
  const updates = useUpdates();
  if (updates === null) return <p className="sub">Loading official updates...</p>;
  if (updates.length === 0) {
    return (
      <p className="sub">
        Official travel updates could not be loaded right now. Check{' '}
        <a href="https://www.gov.uk/foreign-travel-advice" target="_blank" rel="noreferrer">
          GOV.UK travel advice
        </a>{' '}
        for your destination before booking.
      </p>
    );
  }
  return (
    <>
      <div className="updates">
        {updates.map((u) => (
          <article key={u.country} className="update">
            <p className="meta">
              <span className="tag">{u.country}</span> {formatDate(u.updated)} · {u.source}
            </p>
            <p className="update-text">{u.summary}</p>
            <p className="meta">
              <a href={u.link} target="_blank" rel="noreferrer">
                Read the full advice
              </a>
            </p>
          </article>
        ))}
      </div>
      <p className="meta" style={{ marginTop: 18 }}>
        Synced daily from GOV.UK foreign travel advice. Visa rules, entry fees and fares change,
        so confirm on the official page before booking. Prices on this site are planning
        estimates, not quotes.
      </p>
    </>
  );
}

export function CountryUpdate({ country }: { country: string }) {
  const updates = useUpdates();
  const u = updates?.find((x) => x.country === country);
  if (!u) return null;
  return (
    <section>
      <h2>Latest {country} update</h2>
      <p className="meta">
        {formatDate(u.updated)} · {u.source}
      </p>
      <p className="sub">{u.summary}</p>
      <p className="meta">
        <a href={u.link} target="_blank" rel="noreferrer">
          Read the full advice
        </a>
      </p>
    </section>
  );
}
