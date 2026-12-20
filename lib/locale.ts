// Visitor home country -> currency. All site prices are stored in INR
// (estimates) and converted for display. Rates are units per 1 INR.
// Fallbacks are rough saved rates; live rates replace them when they load
// and pass the plausibility check in components/Locale.tsx.

export type HomeCountry = {
  code: string; name: string; currency: string; locale: string;
  advice?: { label: string; href: string };
};

export const HOME_COUNTRIES: HomeCountry[] = [
  { code: 'IN', name: 'India', currency: 'INR', locale: 'en-IN', advice: { label: 'India MEA', href: 'https://www.mea.gov.in/travel-advisories.htm' } },
  { code: 'US', name: 'United States', currency: 'USD', locale: 'en-US', advice: { label: 'US advisories', href: 'https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html' } },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', locale: 'en-GB', advice: { label: 'UK advice', href: 'https://www.gov.uk/foreign-travel-advice' } },
  { code: 'CA', name: 'Canada', currency: 'CAD', locale: 'en-CA', advice: { label: 'Canada advice', href: 'https://travel.gc.ca/travelling/advisories' } },
  { code: 'AU', name: 'Australia', currency: 'AUD', locale: 'en-AU', advice: { label: 'Smartraveller', href: 'https://www.smartraveller.gov.au/destinations' } },
  { code: 'NZ', name: 'New Zealand', currency: 'NZD', locale: 'en-NZ', advice: { label: 'SafeTravel NZ', href: 'https://www.safetravel.govt.nz/' } },
  { code: 'AE', name: 'UAE', currency: 'AED', locale: 'en-AE' },
  { code: 'SG', name: 'Singapore', currency: 'SGD', locale: 'en-SG' },
  { code: 'MY', name: 'Malaysia', currency: 'MYR', locale: 'en-MY' },
  { code: 'TH', name: 'Thailand', currency: 'THB', locale: 'en-TH' },
  { code: 'VN', name: 'Vietnam', currency: 'VND', locale: 'en-VN' },
  { code: 'ID', name: 'Indonesia', currency: 'IDR', locale: 'en-ID' },
  { code: 'NP', name: 'Nepal', currency: 'NPR', locale: 'en-NP' },
  { code: 'LK', name: 'Sri Lanka', currency: 'LKR', locale: 'en-LK' },
  { code: 'KH', name: 'Cambodia', currency: 'KHR', locale: 'en-KH' },
  { code: 'LA', name: 'Laos', currency: 'LAK', locale: 'en-LA' },
  { code: 'GE', name: 'Georgia', currency: 'GEL', locale: 'en-GE' },
  { code: 'KZ', name: 'Kazakhstan', currency: 'KZT', locale: 'en-KZ' },
  { code: 'MA', name: 'Morocco', currency: 'MAD', locale: 'en-MA' },
  { code: 'DE', name: 'Germany', currency: 'EUR', locale: 'de-DE' },
  { code: 'FR', name: 'France', currency: 'EUR', locale: 'fr-FR' },
  { code: 'ES', name: 'Spain', currency: 'EUR', locale: 'es-ES' },
  { code: 'IT', name: 'Italy', currency: 'EUR', locale: 'it-IT' },
  { code: 'NL', name: 'Netherlands', currency: 'EUR', locale: 'nl-NL' },
  { code: 'IE', name: 'Ireland', currency: 'EUR', locale: 'en-IE', advice: { label: 'Ireland DFA', href: 'https://www.dfa.ie/travel/travel-advice/' } },
  { code: 'PT', name: 'Portugal', currency: 'EUR', locale: 'pt-PT' },
  { code: 'GR', name: 'Greece', currency: 'EUR', locale: 'el-GR' },
  { code: 'CH', name: 'Switzerland', currency: 'CHF', locale: 'de-CH' },
  { code: 'SE', name: 'Sweden', currency: 'SEK', locale: 'sv-SE' },
  { code: 'NO', name: 'Norway', currency: 'NOK', locale: 'nb-NO' },
  { code: 'DK', name: 'Denmark', currency: 'DKK', locale: 'da-DK' },
  { code: 'PL', name: 'Poland', currency: 'PLN', locale: 'pl-PL' },
  { code: 'JP', name: 'Japan', currency: 'JPY', locale: 'ja-JP' },
  { code: 'KR', name: 'South Korea', currency: 'KRW', locale: 'ko-KR' },
  { code: 'CN', name: 'China', currency: 'CNY', locale: 'zh-CN' },
  { code: 'HK', name: 'Hong Kong', currency: 'HKD', locale: 'en-HK' },
  { code: 'PH', name: 'Philippines', currency: 'PHP', locale: 'en-PH' },
  { code: 'BD', name: 'Bangladesh', currency: 'BDT', locale: 'en-BD' },
  { code: 'PK', name: 'Pakistan', currency: 'PKR', locale: 'en-PK' },
  { code: 'SA', name: 'Saudi Arabia', currency: 'SAR', locale: 'en-SA' },
  { code: 'QA', name: 'Qatar', currency: 'QAR', locale: 'en-QA' },
  { code: 'KW', name: 'Kuwait', currency: 'KWD', locale: 'en-KW' },
  { code: 'OM', name: 'Oman', currency: 'OMR', locale: 'en-OM' },
  { code: 'ZA', name: 'South Africa', currency: 'ZAR', locale: 'en-ZA' },
  { code: 'KE', name: 'Kenya', currency: 'KES', locale: 'en-KE' },
  { code: 'EG', name: 'Egypt', currency: 'EGP', locale: 'en-EG' },
  { code: 'TR', name: 'Turkey', currency: 'TRY', locale: 'tr-TR' },
  { code: 'BR', name: 'Brazil', currency: 'BRL', locale: 'pt-BR' },
  { code: 'MX', name: 'Mexico', currency: 'MXN', locale: 'es-MX' },
  { code: 'AR', name: 'Argentina', currency: 'ARS', locale: 'es-AR' },
  { code: 'CL', name: 'Chile', currency: 'CLP', locale: 'es-CL' },
  { code: 'CO', name: 'Colombia', currency: 'COP', locale: 'es-CO' },
  { code: 'PE', name: 'Peru', currency: 'PEN', locale: 'es-PE' },
];

export const homeByCode = (code?: string | null): HomeCountry =>
  HOME_COUNTRIES.find((c) => c.code === (code ?? '').toUpperCase()) ?? HOME_COUNTRIES[0];

export const isHomeCode = (code?: string | null): boolean =>
  HOME_COUNTRIES.some((c) => c.code === (code ?? '').toUpperCase());

// Units per 1 INR, saved fallback. VND/IDR/NPR/LKR/KHR/LAK/KRW/COP/ARS/CLP
// are worth less than a rupee, so those numbers are big, not small.
export const FALLBACK_RATES: Record<string, number> = {
  INR: 1, USD: 0.011, GBP: 0.0087, EUR: 0.010, CAD: 0.0155, AUD: 0.017,
  NZD: 0.019, AED: 0.044, SGD: 0.015, MYR: 0.047, THB: 0.37, VND: 285,
  IDR: 188, NPR: 1.6, LKR: 3.6, KHR: 46, LAK: 245, GEL: 0.030, KZT: 5.6,
  MAD: 0.11, CHF: 0.0098, SEK: 0.117, NOK: 0.122, DKK: 0.083, PLN: 0.044,
  JPY: 1.72, KRW: 15.6, CNY: 0.080, HKD: 0.087, PHP: 0.64, BDT: 1.33,
  PKR: 3.1, SAR: 0.042, QAR: 0.040, KWD: 0.0034, OMR: 0.0043, ZAR: 0.20,
  KES: 1.43, EGP: 0.56, TRY: 0.47, BRL: 0.067, MXN: 0.22, ARS: 11,
  CLP: 10.6, COP: 48, PEN: 0.042,
};

export function plausibleRate(code: string, rate: unknown): rate is number {
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0) return false;
  if (code === 'INR') return rate > 0.99 && rate < 1.01;
  const base = FALLBACK_RATES[code];
  return base !== undefined && rate > base * 0.4 && rate < base * 2.5;
}

function roundNice(v: number): number {
  const a = Math.abs(v);
  if (a >= 100000) return Math.round(v / 1000) * 1000;
  if (a >= 10000) return Math.round(v / 100) * 100;
  if (a >= 1000) return Math.round(v / 10) * 10;
  if (a >= 10) return Math.round(v);
  return Math.round(v * 100) / 100;
}

/** Format an INR estimate in the visitor's currency. */
export function formatMoney(inrAmount: number, home: HomeCountry, rates: Record<string, number>): string {
  const rate = rates[home.currency] ?? FALLBACK_RATES[home.currency] ?? 1;
  const value = roundNice(inrAmount * rate);
  try {
    return new Intl.NumberFormat(home.locale, {
      style: 'currency', currency: home.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: Math.abs(value) < 10 && !Number.isInteger(value) ? 2 : 0,
    }).format(value);
  } catch {
    return `${home.currency} ${value.toLocaleString('en-US')}`;
  }
}

/** Convert ₹ amounts embedded in guide text, e.g. "cab ₹900-1,300". */
export function convertText(text: string, home: HomeCountry, rates: Record<string, number>): string {
  if (home.currency === 'INR') return text;
  const num = (s: string) => Number(s.replace(/,/g, ''));
  return text.replace(
    /₹\s*([\d,]+)(?:\s*[-–]\s*([\d,]+))?/g,
    (_m, a: string, b?: string) =>
      b ? `${formatMoney(num(a), home, rates)}-${formatMoney(num(b), home, rates)}`
        : formatMoney(num(a), home, rates),
  );
}

const DEST_ALIASES: Record<string, string> = {
  UAE: 'AE', USA: 'US', 'United States': 'US', 'United Kingdom': 'GB',
};

export const destCode = (country: string): string | undefined =>
  DEST_ALIASES[country] ?? HOME_COUNTRIES.find((c) => c.name === country)?.code;

/**
 * Visa note for the visitor. The stored notes are written for Indian
 * passports, so only India visitors see them. Everyone else gets an honest
 * check-officially note instead of another passport's rules.
 */
export function visaText(home: HomeCountry, destCountry: string, indianNote: string): string {
  if (destCode(destCountry) === home.code) {
    return `Domestic trip for ${home.name} travellers. Carry a government photo ID for hotel check-in.`;
  }
  if (home.code === 'IN') return indianNote;
  return `Entry rules depend on your ${home.name} passport. Check the official ${destCountry} immigration or embassy site before booking, and carry return ticket and hotel proof.`;
}

export function visaLabel(home: HomeCountry): string {
  return home.code === 'IN' ? 'Visa, Indian passport' : `Visa, ${home.name} passport`;
}

/** SIM notes for India cities assume an Indian SIM. Fix for other visitors. */
export function simText(home: HomeCountry, destCountry: string, note: string): string {
  if (home.code !== 'IN' && destCode(destCountry) === 'IN' && /Indian SIM/i.test(note)) {
    return 'Local SIM or eSIM with passport at an official store, or an eSIM before you fly. Jio and Airtel have the widest coverage.';
  }
  return note;
}
