import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router.jsx';
import { categoryStyle } from '../data/categories.js';
import { diffDays, discount, parseISODate, todayISO } from '../lib/calc.js';
import { loanPayment } from '../lib/finance.js';
import { formatMoney, parseNumber, plural } from '../lib/format.js';
import { loadValue } from '../lib/storage.js';

// A small "try it now" calculator in the homepage hero.
const TABS = [
  { id: 'mortgage', label: 'Mortgage', slug: 'mortgage-calculator', category: 'shopping-money' },
  { id: 'discount', label: '% off', slug: 'discount-calculator', category: 'shopping-money' },
  { id: 'days', label: 'Days until', slug: 'date-difference-calculator', category: 'time-dates' },
];

export default function QuickAnswer() {
  const [tab, setTab] = useState('mortgage');
  const [price, setPrice] = useState('80');
  const [pct, setPct] = useState('25');
  const [home, setHome] = useState('450000');
  const [rate, setRate] = useState('5');
  const [date, setDate] = useState('');
  const [today, setToday] = useState('');
  const [currency, setCurrency] = useState('USD');

  // Browser-only values are read after the page loads, so the pre-built HTML matches.
  useEffect(() => {
    const t = todayISO();
    setToday(t);
    setDate(`${Number(t.slice(0, 4)) + 1}-01-01`);
    setCurrency(loadValue('currency', 'USD'));
  }, []);

  const current = TABS.find((t) => t.id === tab);
  const money = (n) => formatMoney(n, currency);
  let big = '–';
  let sub = '';
  if (tab === 'discount') {
    const p = parseNumber(price);
    const d = parseNumber(pct);
    if (p > 0 && d >= 0 && d <= 100) {
      const r = discount(p, d);
      big = money(r.finalPrice);
      sub = `You save ${money(r.saved)}`;
    }
  } else if (tab === 'mortgage') {
    const h = parseNumber(home);
    const r = parseNumber(rate);
    if (h > 0 && r >= 0 && r <= 30) {
      big = money(loanPayment(h * 0.8, r, 300));
      sub = 'a month, with 20% down over 25 years';
    }
  } else if (date && today) {
    const a = parseISODate(today);
    const b = parseISODate(date);
    if (a && b) {
      const n = diffDays(a, b);
      big = plural(Math.abs(n), 'day');
      sub = n >= 0 ? 'to go' : 'ago';
    }
  }

  return (
    <section className="quick card" style={categoryStyle(current.category)} aria-label="Quick calculator">
      <div className="quick__tabs" role="tablist" aria-label="Choose a quick calculation">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`quick__tab${tab === t.id ? ' is-on' : ''}`}
            style={categoryStyle(t.category)}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="quick__inputs" role="tabpanel">
        {tab === 'discount' && (
          <>
            <label className="quick__field">
              <span>Price</span>
              <input className="input" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
            </label>
            <label className="quick__field">
              <span>% off</span>
              <input className="input" inputMode="decimal" value={pct} onChange={(e) => setPct(e.target.value)} />
            </label>
          </>
        )}
        {tab === 'mortgage' && (
          <>
            <label className="quick__field">
              <span>Home price</span>
              <input className="input" inputMode="decimal" value={home} onChange={(e) => setHome(e.target.value)} />
            </label>
            <label className="quick__field">
              <span>Interest rate %</span>
              <input className="input" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
            </label>
          </>
        )}
        {tab === 'days' && (
          <label className="quick__field quick__field--wide">
            <span>Date</span>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
        )}
      </div>

      <div className="quick__result" aria-live="polite">
        <span className="quick__big">{big}</span>
        <span className="quick__sub">{sub}</span>
      </div>

      <Link to={`/tools/${current.slug}/`} className="quick__more">
        Open the full tool <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </section>
  );
}
