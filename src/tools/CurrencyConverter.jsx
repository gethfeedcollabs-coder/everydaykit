import { useEffect, useState } from 'react';
import { ArrowLeftRight, RefreshCw } from 'lucide-react';
import { NumberField, ResultPanel, SelectField, ToolActions, numberError } from '../components/ui.jsx';
import { formatMoney, formatNumber, parseNumber } from '../lib/format.js';
import { loadValue, saveValue, useStoredState } from '../lib/storage.js';

// Free, no-key daily exchange rates (attribution required by the provider).
export const RATES_URL = 'https://open.er-api.com/v6/latest/USD';
const CACHE_KEY = 'fx-rates';
const MAX_AGE = 6 * 3600 * 1000;

const POPULAR = ['USD', 'EUR', 'GBP', 'CAD', 'INR', 'AUD', 'JPY', 'CNY', 'MXN', 'AED', 'CHF', 'SGD', 'PHP', 'PKR', 'NGN', 'BRL'];

function currencyName(code) {
  try {
    return new Intl.DisplayNames(undefined, { type: 'currency' }).of(code);
  } catch {
    return code;
  }
}

export function convert(rates, amount, from, to) {
  return (amount / rates[from]) * rates[to];
}

export default function CurrencyConverter() {
  const [data, setData] = useState(() => loadValue(CACHE_KEY, null));
  const [status, setStatus] = useState('idle');
  const [amount, setAmount] = useState('100');
  const [pair, setPair] = useStoredState('fx-pair', ['USD', 'CAD']);
  const [from, to] = pair;

  const load = async (force = false) => {
    const cached = loadValue(CACHE_KEY, null);
    if (!force && cached && Date.now() - cached.fetchedAt < MAX_AGE) {
      setData(cached);
      return;
    }
    setStatus('loading');
    try {
      const res = await fetch(RATES_URL);
      const json = await res.json();
      if (json.result !== 'success' || !json.rates) throw new Error('bad data');
      const next = { rates: json.rates, updated: json.time_last_update_unix * 1000, fetchedAt: Date.now() };
      saveValue(CACHE_KEY, next);
      setData(next);
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const err = numberError(amount);
  const x = parseNumber(amount);
  const rates = data?.rates;
  const ready = rates && rates[from] && rates[to];
  const result = ready && x !== null && !err ? convert(rates, x, from, to) : null;
  const unit = ready ? convert(rates, 1, from, to) : null;

  const codes = rates ? Object.keys(rates).sort() : POPULAR;
  const options = [...POPULAR.filter((c) => codes.includes(c)), ...codes.filter((c) => !POPULAR.includes(c))].map((c) => ({ value: c, label: `${c} – ${currencyName(c)}` }));
  const updated = data ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(data.updated)) : null;
  const copyText = result !== null ? `${formatMoney(x, from)} = ${formatMoney(result, to)} (1 ${from} = ${formatNumber(unit, 4)} ${to}, rates from ${updated})` : '';

  return (
    <>
      <div className="convert-row">
        <NumberField label="Amount" value={amount} onChange={setAmount} error={err} />
        <SelectField label="From" value={from} onChange={(c) => setPair([c, to])} options={options} />
        <button type="button" className="icon-btn convert-row__swap" onClick={() => setPair([to, from])} aria-label="Swap currencies">
          <ArrowLeftRight size={18} />
        </button>
        <SelectField label="To" value={to} onChange={(c) => setPair([from, c])} options={options} />
      </div>
      <ResultPanel empty={status === 'error' ? 'Could not load exchange rates. Check your connection and try again.' : 'Loading today’s exchange rates…'}>
        {result !== null && (
          <>
            <div className="big-result">
              <span className="big-result__label">{formatMoney(x, from)} =</span>
              <span className="big-result__value">{formatMoney(result, to)}</span>
              <span className="big-result__sub">
                1 {from} = {formatNumber(unit, 4)} {to} · 1 {to} = {formatNumber(1 / unit, 4)} {from}
              </span>
            </div>
            <h2 className="result__subhead">Common amounts</h2>
            <dl className="result-rows result-rows--grid">
              {[1, 5, 10, 20, 50, 100, 500, 1000].map((a) => (
                <div key={a} className="result-rows__row">
                  <dt>{formatMoney(a, from)}</dt>
                  <dd>{formatMoney(convert(rates, a, from, to), to)}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </ResultPanel>
      {data && (
        <p className="muted small fx-note">
          Mid-market rates updated {updated}.{status === 'error' && ' Showing the last rates saved on this device.'} Banks and card providers usually add a fee of 1–3%.{' '}
          <a href="https://www.exchangerate-api.com" rel="noopener" target="_blank">Rates by Exchange Rate API</a>
        </p>
      )}
      <ToolActions onReset={() => setAmount('100')} copyText={copyText}>
        <button type="button" className="btn btn--ghost" onClick={() => load(true)} disabled={status === 'loading'}>
          <RefreshCw size={16} aria-hidden="true" /> {status === 'loading' ? 'Updating…' : 'Update rates'}
        </button>
      </ToolActions>
    </>
  );
}
