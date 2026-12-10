import { useState } from 'react';
import { BigResult, CurrencySelect, NumberField, ResultPanel, ResultRows, SelectField, ToolActions, numberError } from '../components/ui.jsx';
import { compoundGrowth } from '../lib/finance.js';
import { formatMoney, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const DEFAULTS = { start: '', monthly: '', rate: '', years: '10', compounding: '12' };
const COMPOUNDING = [
  { value: '1', label: 'Yearly' },
  { value: '4', label: 'Quarterly' },
  { value: '12', label: 'Monthly' },
  { value: '365', label: 'Daily' },
];

export default function CompoundInterestCalculator() {
  const [v, setV] = useState(DEFAULTS);
  const [currency, setCurrency] = useStoredState('currency', 'USD');
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));
  const money = (n) => formatMoney(n, currency);
  const errors = {
    start: numberError(v.start),
    monthly: numberError(v.monthly),
    rate: numberError(v.rate, { max: 100 }),
    years: numberError(v.years, { min: 1, max: 80, integer: true, required: true }),
  };
  const start = parseNumber(v.start) ?? 0;
  const monthly = parseNumber(v.monthly) ?? 0;
  const rate = parseNumber(v.rate);
  const years = parseNumber(v.years);
  const valid = Object.values(errors).every((e) => !e) && rate !== null && (start > 0 || monthly > 0);
  const r = valid ? compoundGrowth({ start, monthly, ratePct: rate, years, compounding: Number(v.compounding) }) : null;
  const max = r ? r.rows[r.rows.length - 1].balance : 1;

  const copyText = r ? `After ${years} years: ${money(r.balance)}\nYou put in: ${money(r.deposits)}\nInterest earned: ${money(r.interest)}` : '';

  return (
    <>
      <div className="toolbar">
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>
      <div className="form-grid">
        <NumberField label="Starting amount" value={v.start} onChange={set('start')} error={errors.start} placeholder="e.g. 5000" />
        <NumberField label="Added each month" value={v.monthly} onChange={set('monthly')} error={errors.monthly} placeholder="e.g. 200" />
        <NumberField label="Interest rate (yearly)" value={v.rate} onChange={set('rate')} error={errors.rate} suffix="%" placeholder="e.g. 7" />
        <NumberField label="Years" value={v.years} onChange={set('years')} error={errors.years} suffix="years" />
        <SelectField label="Interest is added" value={v.compounding} onChange={set('compounding')} options={COMPOUNDING} />
      </div>
      <ResultPanel empty="Enter a starting amount or a monthly deposit, and an interest rate.">
        {r && (
          <>
            <BigResult label={`After ${years} years`} value={money(r.balance)} sub={`${money(r.interest)} of that is interest`} />
            <ResultRows
              rows={[
                ['You put in', money(r.deposits)],
                ['Interest earned', money(r.interest)],
              ]}
            />
            <div className="growth-bars" role="img" aria-label={`Balance grows from ${money(r.rows[0].balance)} after year 1 to ${money(r.balance)} after year ${years}`}>
              {r.rows.map((row) => (
                <div key={row.year} className="growth-bars__col" title={`Year ${row.year}: ${money(row.balance)}`}>
                  <span className="growth-bars__interest" style={{ height: `${(Math.max(row.interest, 0) / max) * 100}%` }} />
                  <span className="growth-bars__deposits" style={{ height: `${(row.deposits / max) * 100}%` }} />
                </div>
              ))}
            </div>
            <div className="growth-legend" aria-hidden="true">
              <span className="growth-legend__deposits">Your deposits</span>
              <span className="growth-legend__interest">Interest</span>
            </div>
          </>
        )}
      </ResultPanel>
      <ToolActions onReset={() => setV(DEFAULTS)} copyText={copyText} />
    </>
  );
}
