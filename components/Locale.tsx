'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  FALLBACK_RATES, HOME_COUNTRIES, convertText, formatMoney, homeByCode,
  isHomeCode, plausibleRate, type HomeCountry,
} from '@/lib/locale';
import Select from '@/components/Select';

type LocaleState = {
  home: HomeCountry;
  rates: Record<string, number>;
  liveRates: boolean;
  setHome: (code: string) => void;
  money: (inrAmount: number) => string;
  text: (s: string) => string;
};

const Ctx = createContext<LocaleState>({
  home: HOME_COUNTRIES[0],
  rates: FALLBACK_RATES,
  liveRates: false,
  setHome: () => {},
  money: (n) => formatMoney(n, HOME_COUNTRIES[0], FALLBACK_RATES),
  text: (s) => s,
});

export const useLocale = () => useContext(Ctx);

const TZ_HOME: Record<string, string> = {
  'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'America/New_York': 'US',
  'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US',
  'America/Phoenix': 'US', 'Pacific/Honolulu': 'US', 'America/Anchorage': 'US',
  'Europe/London': 'GB', 'America/Toronto': 'CA', 'America/Vancouver': 'CA',
  'Australia/Sydney': 'AU', 'Australia/Perth': 'AU', 'Pacific/Auckland': 'NZ',
  'Asia/Dubai': 'AE', 'Asia/Singapore': 'SG', 'Asia/Kuala_Lumpur': 'MY',
  'Asia/Bangkok': 'TH', 'Asia/Ho_Chi_Minh': 'VN', 'Asia/Jakarta': 'ID',
  'Asia/Kathmandu': 'NP', 'Asia/Colombo': 'LK', 'Asia/Phnom_Penh': 'KH',
  'Asia/Vientiane': 'LA', 'Asia/Tbilisi': 'GE', 'Asia/Almaty': 'KZ',
  'Africa/Casablanca': 'MA', 'Europe/Berlin': 'DE', 'Europe/Paris': 'FR',
  'Europe/Madrid': 'ES', 'Europe/Rome': 'IT', 'Europe/Amsterdam': 'NL',
  'Europe/Dublin': 'IE', 'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR',
  'Asia/Shanghai': 'CN', 'Asia/Hong_Kong': 'HK', 'Asia/Manila': 'PH',
  'Asia/Dhaka': 'BD', 'Asia/Karachi': 'PK', 'Asia/Riyadh': 'SA',
  'Asia/Qatar': 'QA', 'Africa/Johannesburg': 'ZA', 'Africa/Nairobi': 'KE',
  'Africa/Cairo': 'EG', 'Europe/Istanbul': 'TR', 'America/Sao_Paulo': 'BR',
  'America/Mexico_City': 'MX', 'Europe/Vienna': 'AT', 'Europe/Brussels': 'BE',
  'Europe/Zagreb': 'HR', 'Europe/Helsinki': 'FI', 'Europe/Riga': 'LV',
  'Europe/Vilnius': 'LT', 'Europe/Bucharest': 'RO', 'Europe/Budapest': 'HU',
  'Europe/Prague': 'CZ', 'Atlantic/Reykjavik': 'IS', 'Europe/Tirane': 'AL',
  'Europe/Belgrade': 'RS', 'Europe/Kyiv': 'UA', 'Europe/Kiev': 'UA',
  'Europe/Minsk': 'BY', 'Asia/Yerevan': 'AM', 'Asia/Baku': 'AZ',
  'Europe/Moscow': 'RU', 'Asia/Thimphu': 'BT', 'Indian/Maldives': 'MV',
  'Asia/Yangon': 'MM', 'Asia/Taipei': 'TW', 'Asia/Brunei': 'BN',
  'Asia/Ulaanbaatar': 'MN', 'Asia/Tashkent': 'UZ', 'Asia/Baghdad': 'IQ',
  'Asia/Tehran': 'IR', 'Asia/Jerusalem': 'IL', 'Asia/Amman': 'JO',
  'Asia/Beirut': 'LB', 'Asia/Bahrain': 'BH', 'Africa/Lagos': 'NG',
  'Africa/Accra': 'GH', 'Africa/Dar_es_Salaam': 'TZ', 'Africa/Kampala': 'UG',
  'Africa/Addis_Ababa': 'ET', 'Africa/Algiers': 'DZ', 'Africa/Tunis': 'TN',
  'Indian/Mauritius': 'MU', 'Africa/Windhoek': 'NA', 'Africa/Lusaka': 'ZM',
  'Africa/Luanda': 'AO', 'Africa/Dakar': 'SN', 'Africa/Kigali': 'RW',
  'Africa/Maputo': 'MZ', 'Africa/Harare': 'ZW', 'America/Panama': 'PA',
  'America/Costa_Rica': 'CR', 'America/Guatemala': 'GT',
  'America/Santo_Domingo': 'DO', 'America/Jamaica': 'JM',
  'America/Port_of_Spain': 'TT', 'America/Nassau': 'BS', 'America/Belize': 'BZ',
  'America/Montevideo': 'UY', 'America/Asuncion': 'PY', 'America/La_Paz': 'BO',
  'America/Guayaquil': 'EC', 'America/El_Salvador': 'SV',
  'America/Tegucigalpa': 'HN', 'America/Managua': 'NI', 'America/Havana': 'CU',
  'America/Port-au-Prince': 'HT', 'America/Guyana': 'GY',
  'Pacific/Fiji': 'FJ', 'Pacific/Port_Moresby': 'PG', 'Pacific/Guadalcanal': 'SB',
  'Pacific/Efate': 'VU', 'Pacific/Apia': 'WS', 'Pacific/Tongatapu': 'TO',
  'Pacific/Noumea': 'NC', 'Pacific/Tahiti': 'PF',
};

function browserGuess(): string | null {
  // Timezone first: a phone in India set to English (UK) is still in India.
  // The Cloudflare country from /api/geo overrides this guess when it loads.
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (TZ_HOME[tz]) return TZ_HOME[tz];
  } catch { /* ignore */ }
  try {
    const region = new Intl.Locale(navigator.language).region;
    if (isHomeCode(region)) return region!.toUpperCase();
  } catch { /* older browser */ }
  return null;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState('IN');
  const [rates, setRates] = useState(FALLBACK_RATES);
  const [liveRates, setLiveRates] = useState(false);

  useEffect(() => {
    // Manual pick wins. Then Cloudflare country. Then browser guess.
    // Anything unknown stays India / INR.
    let manual: string | null = null;
    try { manual = localStorage.getItem('btg-home'); } catch { /* private mode */ }
    if (isHomeCode(manual)) { setCode(manual!.toUpperCase()); return; }
    const guess = browserGuess();
    if (guess) setCode(guess);
    fetch('/api/geo', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => { if (isHomeCode(d?.country)) setCode(d.country.toUpperCase()); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/INR')
      .then((r) => r.json())
      .then((d) => {
        if (!d?.rates) return;
        const next = { ...FALLBACK_RATES };
        let accepted = 0;
        for (const c of Object.keys(FALLBACK_RATES)) {
          if (plausibleRate(c, d.rates[c])) { next[c] = d.rates[c]; accepted += 1; }
        }
        if (accepted) { setRates(next); setLiveRates(true); }
      })
      .catch(() => {});
  }, []);

  const setHome = useCallback((next: string) => {
    if (!isHomeCode(next)) return;
    setCode(next.toUpperCase());
    try { localStorage.setItem('btg-home', next.toUpperCase()); } catch { /* private mode */ }
  }, []);

  const home = homeByCode(code);
  const value = useMemo<LocaleState>(() => ({
    home, rates, liveRates, setHome,
    money: (n) => formatMoney(n, home, rates),
    text: (s) => convertText(s, home, rates),
  }), [home, rates, liveRates, setHome]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Price stored in INR, shown in the visitor's currency. */
export function Money({ amount }: { amount: number }) {
  const { money } = useLocale();
  return <>{money(amount)}</>;
}

/** Guide text with ₹ amounts converted for the visitor. */
export function MoneyText({ children }: { children: string }) {
  const { text } = useLocale();
  return <>{text(children)}</>;
}

export function PriceNote() {
  const { home, liveRates } = useLocale();
  if (home.code === 'IN') return null;
  return (
    <p className="meta price-note">
      Prices in {home.currency} for {home.name}. Estimates, converted from INR
      {liveRates ? ' at today\'s rate' : ''}. Change country in the top bar.
    </p>
  );
}

export function HomeSwitcher() {
  const { home, setHome } = useLocale();
  return (
    <div className="home-switch">
      <Select
        id="home-country"
        value={home.code}
        onChange={setHome}
        ariaLabel="Your country, prices and visa notes follow this"
        searchable
        searchPlaceholder="Search country or currency"
        options={HOME_COUNTRIES.map((c) => ({
          value: c.code, label: `${c.code} · ${c.currency}`, hint: c.name,
        }))}
      />
    </div>
  );
}

/** Official advice link for the visitor's own country, UK as fallback. */
export function HomeAdviceLink({ destCountry }: { destCountry: string }) {
  const { home } = useLocale();
  const slug = destCountry.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const uk = {
    label: `${destCountry} advice`,
    href: `https://www.gov.uk/foreign-travel-advice/${slug === 'uae' ? 'united-arab-emirates' : slug}`,
  };
  const link = home.advice ?? uk;
  return (
    <a className="btn ghost" href={link.href} target="_blank" rel="noreferrer">
      {home.advice ? link.label : uk.label}
    </a>
  );
}
