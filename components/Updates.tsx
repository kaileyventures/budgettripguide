'use client';
import { useEffect, useState } from 'react';
import type { TravelUpdate } from '@/lib/updates';
import { formatDate } from '@/lib/updates';

// Client fetch from /api/updates, cached a day at the edge.
// Pages stay static, so no R2 incremental cache is needed.
// The API returns up to 3 items per country (one per official source:
// GOV.UK, U.S. Department of State, Government of Canada), mixed
// sources, newest first.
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
      <p className="update-text">
        <strong>{u.title}</strong>
      </p>
      <p className="update-text">{u.summary}</p>
      <p className="meta">
        <a href={u.link} target="_blank" rel="noreferrer">
          Read the full advice
        </a>
      </p>
    </article>
  );
}

// Home shows the 9 most recent updates across all sources and countries;
// each city page shows up to 3 for its own country.
const HOME_LIMIT = 9;

export default function Updates() {
  const updates = useUpdates();
  if (updates === null) return <p className="sub">Loading official updates...</p>;
  if (updates.length === 0) {
    return (
      <p className="sub">
        Official travel updates could not be loaded right now. Check{' '}
        <a href="https://www.gov.uk/foreign-travel-advice" target="_blank" rel="noreferrer">
          GOV.UK travel advice
        </a>
        ,{' '}
        <a
          href="https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html"
          target="_blank"
          rel="noreferrer"
        >
          U.S. Department of State travel advisories
        </a>{' '}
        or{' '}
        <a href="https://travel.gc.ca/travelling/advisories" target="_blank" rel="noreferrer">
          Government of Canada travel advice
        </a>{' '}
        for your destination before booking.
      </p>
    );
  }
  return (
    <>
      <div className="updates">
        {updates.slice(0, HOME_LIMIT).map((u) => (
          <UpdateCard key={`${u.country}-${u.source}-${u.link}`} u={u} />
        ))}
      </div>
      <p className="meta" style={{ marginTop: 18 }}>
        Synced daily from official sources: GOV.UK (UK), the U.S. Department of State and
        Government of Canada travel advice, with the source labelled on every card. These
        advisories are written for UK, US and Canadian travellers, so entry rules for an
        Indian passport can differ. Visa rules, entry fees and fares change, so confirm on
        the official page before booking. Prices on this site are planning estimates, not
        quotes.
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
      <h2>Latest {country} updates</h2>
      <p className="sub">
        From official UK, US and Canadian travel advice, synced daily. Entry rules for an
        Indian passport can differ, so confirm on the official page before booking.
      </p>
      <div className="updates">
        {items.map((u) => (
          <UpdateCard key={`${u.country}-${u.source}-${u.link}`} u={u} />
        ))}
      </div>
    </section>
  );
}
