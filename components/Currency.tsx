'use client';
import { useEffect, useState } from 'react';
import Select from '@/components/Select';

// Units of each currency per 1 INR. VND, IDR, NPR, LKR and KHR are worth
// less than a rupee, so these numbers are big, not small.
const fallback: Record<string, number> = {
  INR: 1, THB: 0.37, VND: 285, IDR: 188, NPR: 1.6, AED: 0.044,
  SGD: 0.015, MYR: 0.047, LKR: 3.6, KHR: 46, USD: 0.011, EUR: 0.010,
  LAK: 245, GEL: 0.030, KZT: 5.6, MAD: 0.11,
};

// A live rate far from the saved one is bad data, not news. Keep the saved
// rate for that currency and say so.
function plausible(code: string, rate: unknown): rate is number {
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0) return false;
  if (code === 'INR') return rate > 0.99 && rate < 1.01;
  const base = fallback[code];
  return base !== undefined && rate > base * 0.4 && rate < base * 2.5;
}

const thousand: [string, string][] = [
  ['THB', 'Bangkok food, two days'],
  ['VND', 'Hanoi pho, coffee, Grab'],
  ['IDR', 'Bali meals, scooter day'],
  ['NPR', 'Kathmandu momos, sights'],
  ['LKR', 'Colombo train, lunch'],
];

export default function Currency() {
  const [rates, setRates] = useState(fallback);
  const [note, setNote] = useState('Saved rate');
  const [amt, setAmt] = useState(1000);
  const [from, setFrom] = useState('INR');
  const [to, setTo] = useState('THB');

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/INR')
      .then((r) => r.json())
      .then((d) => {
        if (!d?.rates) return;
        const next = { ...fallback };
        let accepted = 0;
        let rejected = 0;
        for (const code of Object.keys(fallback)) {
          if (plausible(code, d.rates[code])) {
            next[code] = d.rates[code];
            accepted += 1;
          } else if (d.rates[code] !== undefined) {
            rejected += 1;
          }
        }
        if (!accepted) return;
        setRates(next);
        setNote(rejected ? 'Live rate, some saved' : 'Live rate, updated daily');
      })
      .catch(() => {});
  }, []);

  const out = amt * (rates[to] / rates[from]);
  const options = Object.keys(fallback).map((c) => ({ value: c, label: c }));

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
                <Select id="from" value={from} onChange={setFrom} ariaLabel="From currency" options={options} />
              </div>
              <button
                type="button"
                className="btn ghost"
                aria-label="Swap currencies"
                onClick={() => { setFrom(to); setTo(from); }}
              >
                Swap
              </button>
              <div>
                <label htmlFor="to">To</label>
                <Select id="to" value={to} onChange={setTo} ariaLabel="To currency" options={options} />
              </div>
            </div>
          </div>
          <div className="currency-out">
            <b>
              {out.toLocaleString('en-IN', { maximumFractionDigits: 2 })} {to}
            </b>
            <span>{note}</span>
          </div>
        </div>

        <div className="currency-right">
          <h3>₹1,000 becomes</h3>
          <table>
            <tbody>
              {thousand.map(([c, w]) => (
                <tr key={c}>
                  <td>
                    {(1000 * rates[c]).toLocaleString('en-IN', { maximumFractionDigits: 0 })} {c}
                  </td>
                  <td>{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
