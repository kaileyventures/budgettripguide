import { getTravelUpdates, getCountryUpdate, formatDate } from '@/lib/updates';

// Server component. The fetch behind it revalidates every 86400 seconds,
// so this section syncs once a day from the official feeds.
export default async function Updates() {
  const updates = await getTravelUpdates();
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

export async function CountryUpdate({ country }: { country: string }) {
  const u = await getCountryUpdate(country);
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
