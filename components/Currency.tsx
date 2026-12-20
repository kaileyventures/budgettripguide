'use client';
import { useEffect, useState } from 'react';
import Select from '@/components/Select';

const fallback: Record<string, number> = {
  INR: 1, THB: 0.42, VND: 0.0034, IDR: 0.0053, NPR: 0.62, AED: 0.044,
  SGD: 0.015, MYR: 0.047, LKR: 0.26, USD: 0.011, EUR: 0.010,
};

const thousand: [string, string][] = [
  ['THB', 'Bangkok street food for two days'],
  ['VND', 'Hanoi pho, coffee and a Grab ride'],
  ['IDR', 'Bali warung meals and a scooter day'],
  ['NPR', 'Kathmandu momos and a day of sights'],
  ['LKR', 'Colombo train south plus lunch'],
];

export default function Currency() {
  const [rates, setRates] = useState(fallback);
  const [live, setLive] = useState(false);
  const [amt, setAmt] = useState(1000);
  const [from, setFrom] = useState('INR');
  const [to, setTo] = useState('THB');

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/INR')
      .then((r) => r.json())
      .then((d) => {
        if (d?.rates) {
          setRates({ ...fallback, ...d.rates });
          setLive(true);
        }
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
            <span>
              {live
                ? 'Live rate, updated daily'
                : 'Saved rate, live rate could not load'}
            </span>
          </div>
        </div>

        <div className="currency-right">
          <h3>₹1,000 becomes</h3>
          <p>What a thousand rupees buys where it goes furthest.</p>
          <table>
            <thead>
              <tr><th>Amount</th><th>Where it goes</th></tr>
            </thead>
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
