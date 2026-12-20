'use client';
import type { ReactNode } from 'react';
import { useLocale } from '@/components/Locale';
import { simText, visaLabel, visaText } from '@/lib/locale';

const PATHS: Record<string, ReactNode> = {
  bed: <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 21v-3m18 3v-3M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />,
  food: <path d="M7 3v8M4 3v4a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-2 6 0 8v10M17 3v18" />,
  pin: <><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
  plane: <path d="m3 11 18-7-5 17-4-7-9-3Zm9 3 9-10" />,
  phone: <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></>,
  bag: <><path d="M6 8h12l-1 13H7L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  alert: <><path d="M12 4 2.5 20h19L12 4Z" /><path d="M12 10v5m0 2.5v.5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>,
  shield: <path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z" />,
  ticket: <><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6V8Z" /><path d="M13 6v2m0 3v2m0 3v2" /></>,
  bus: <><rect x="4" y="4" width="16" height="14" rx="2" /><path d="M4 11h16M8 21v-3m8 3v-3" /><circle cx="8" cy="15" r=".5" /><circle cx="16" cy="15" r=".5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.5 4.5l1.5 1.5m12 12 1.5 1.5m0-15L18 6M6 18l-1.5 1.5" /></>,
  camera: <><rect x="3" y="7" width="18" height="13" rx="2" /><circle cx="12" cy="13" r="3.5" /><path d="m8 7 1.5-3h5L16 7" /></>,
  wallet: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18M16 15h2" /></>,
  check: <path d="m4 12.5 5 5L20 6.5" />,
};

export function Icon({ name }: { name: string }) {
  return (
    <svg className="vicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name] ?? PATHS.pin}
    </svg>
  );
}

export type InfoItem = { icon: string; label: string; text: string; chip?: string; kind?: 'visa' | 'sim'; dest?: string };

function shortText(body: string) {
  let s = body.replace(/\s+/g, ' ').trim();
  s = s.split(/(?<=[.!?])\s/)[0].replace(/[.]$/, '');
  s = s.replace(/,?\s*(?:about\s*)?[₹$€£][\d,]+(?:\s*[-–]\s*[\d,]+)?.*$/i, '').trim();
  if (s.length > 74) s = s.slice(0, 74).replace(/\s+\S*$/, '') + '…';
  return s;
}

export function InfoGrid({ items }: { items: InfoItem[] }) {
  const { home, text } = useLocale();
  return (
    <div className="infogrid">
      {items.map((item) => {
        const label = item.kind === 'visa' ? visaLabel(home) : item.label;
        const body = item.kind === 'visa' && item.dest
          ? visaText(home, item.dest, item.text)
          : item.kind === 'sim' && item.dest
            ? simText(home, item.dest, item.text)
            : item.text;
        const full = text(body);
        return (
          <details className="inforow" key={item.label}>
            <summary>
              <span className="info-icon"><Icon name={item.icon} /></span>
              <span className="info-main"><b>{label}</b><small>{shortText(full)}</small></span>
              {item.chip && <span className="info-price">{text(item.chip)}</span>}
              <span className="info-chevron" aria-hidden="true">⌄</span>
            </summary>
            <p>{full}</p>
          </details>
        );
      })}
    </div>
  );
}

export function ScamList({ cityName, items }: { cityName: string; items: { title: string; text: string }[] }) {
  const { text } = useLocale();
  if (!items.length) return null;
  return (
    <div className="scambox">
      <h3 className="planhead">Scams to skip in {cityName}</h3>
      <ul className="scamrows">
        {items.map((s) => (
          <li key={s.title}>
            <span className="info-icon"><Icon name="shield" /></span>
            <span><b>{s.title}</b><small>{text(s.text)}</small></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
