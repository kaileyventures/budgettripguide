'use client';
import { useEffect, useState } from 'react';
import Select from '@/components/Select';
import { useLocale } from '@/components/Locale';
import { FALLBACK_RATES } from '@/lib/locale';

const fallback = FALLBACK_RATES;

export default function Currency() {
  const { home, rates, liveRates } = useLocale();
  const note = liveRates ? 'Live rate, updated daily' : 'Saved rate';
  const [amt, setAmt] = useState(1000);
  const [from, setFrom] = useState('INR');
  const [to, setTo] = useState('THB');
  const [touched, setTouched] = useState(false);

  // Start from the visitor's own currency until they change it themselves.
  useEffect(() => {
    if (!touched && fallback[home.currency] !== undefined) {
      setFrom(home.currency);
      setAmt(home.currency === 'INR' ? 1000 : 100);
      if (home.currency === 'THB') setTo('INR');
    }
  }, [home.currency, touched]);

  const out = amt * (rates[to] / rates[from]);
  const popular = ['INR', 'USD', 'GBP', 'EUR', 'AED', 'THB', 'SGD', 'AUD', 'CAD', 'JPY'];
  const codes = [
    ...popular.filter((c) => fallback[c] !== undefined),
    ...Object.keys(fallback).filter((c) => !popular.includes(c)).sort(),
  ];
  let currencyName: Intl.DisplayNames | null = null;
  try { currencyName = new Intl.DisplayNames(['en'], { type: 'currency' }); } catch { /* older browser */ }
  const options = codes.map((c) => ({
    value: c, label: c, hint: currencyName?.of(c) ?? undefined,
  }));

  return (
    <div className="panel currency">
      <div className="currency-grid">
        <div className="currency-left">
          <div className="currency-form">
            <div>
              <label htmlFor="amt">Amount</label>
              <input
                id="amt"
                type="number"
                value={amt}
                onChange={(e) => setAmt(+e.target.value || 0)}
              />
            </div>
            <div className="currency-row">
              <div>
                <label htmlFor="from">From</label>
                <Select id="from" value={from} onChange={(v) => { setTouched(true); setFrom(v); }} ariaLabel="From currency" searchable searchPlaceholder="Search currency" options={options} />
              </div>
              <button
                type="button"
                className="btn ghost"
                aria-label="Swap currencies"
                onClick={() => { setTouched(true); setFrom(to); setTo(from); }}
              >
                Swap
              </button>
              <div>
                <label htmlFor="to">To</label>
                <Select id="to" value={to} onChange={(v) => { setTouched(true); setTo(v); }} ariaLabel="To currency" searchable searchPlaceholder="Search currency" options={options} />
              </div>
            </div>
          </div>
          <div className="currency-out">
            <b>
              {out.toLocaleString(home.locale, { maximumFractionDigits: 2 })} {to}
            </b>
            <span>{note}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
