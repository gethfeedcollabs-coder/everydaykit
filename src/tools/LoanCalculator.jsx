import { useState } from 'react';
import { BigResult, Chips, CurrencySelect, NumberField, ResultPanel, ResultRows, ToolActions, numberError } from '../components/ui.jsx';
import { loanSchedule } from '../lib/finance.js';
import { formatMoney, formatNumber, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const LOAN_DEFAULTS = { amount: '', rate: '', years: '5', extra: '' };
const MORTGAGE_DEFAULTS = { price: '', down: '20', rate: '', years: '25', extra: '' };

export function LoanTool({ mortgage = false }) {
  const [v, setV] = useState(mortgage ? MORTGAGE_DEFAULTS : LOAN_DEFAULTS);
  const [currency, setCurrency] = useStoredState('currency', 'USD');
  const [showAll, setShowAll] = useState(false);
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));
  const money = (n) => formatMoney(n, currency);

  const errors = {
    amount: mortgage ? '' : numberError(v.amount, { allowZero: false }),
    price: mortgage ? numberError(v.price, { allowZero: false }) : '',
    down: mortgage ? numberError(v.down, { max: 99.9 }) : '',
    rate: numberError(v.rate, { max: 100 }),
    years: numberError(v.years, { min: 0.1, max: 50, required: true }),
    extra: numberError(v.extra),
  };
  const price = parseNumber(v.price);
  const downPct = parseNumber(v.down) ?? 0;
  const principal = mortgage ? (price !== null && !errors.price && !errors.down ? price * (1 - downPct / 100) : null) : parseNumber(v.amount);
  const rate = parseNumber(v.rate);
  const years = parseNumber(v.years);
  const extra = parseNumber(v.extra) ?? 0;
  const valid = Object.values(errors).every((e) => !e) && principal > 0 && rate !== null && years > 0;
  const months = valid ? Math.round(years * 12) : 0;
  const r = valid ? loanSchedule(principal, rate, months, extra) : null;
  const plain = valid && extra > 0 ? loanSchedule(principal, rate, months, 0) : null;

  const copyText = r
    ? [
        mortgage && `Home price: ${money(price)} (${formatNumber(downPct, 1)}% down)`,
        `Loan: ${money(principal)} at ${formatNumber(rate, 3)}% for ${formatNumber(years, 1)} years`,
        `Monthly payment: ${money(r.payment + extra)}`,
        `Total interest: ${money(r.totalInterest)}`,
        `Total paid: ${money(r.totalPaid)}`,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const rows = r ? (showAll ? r.years : r.years.slice(0, 5)) : [];

  return (
    <>
      <div className="toolbar">
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>
      <div className="form-grid">
        {mortgage ? (
          <>
            <NumberField label="Home price" value={v.price} onChange={set('price')} error={errors.price} placeholder="e.g. 450000" />
            <NumberField label="Down payment" value={v.down} onChange={set('down')} error={errors.down} suffix="%" hint={price > 0 && !errors.down ? `${money((price * downPct) / 100)} down` : undefined} />
          </>
        ) : (
          <NumberField label="Loan amount" value={v.amount} onChange={set('amount')} error={errors.amount} placeholder="e.g. 20000" />
        )}
        <NumberField label="Interest rate (yearly)" value={v.rate} onChange={set('rate')} error={errors.rate} suffix="%" placeholder="e.g. 6.5" />
        <NumberField label={mortgage ? 'Amortization period' : 'Loan term'} value={v.years} onChange={set('years')} error={errors.years} suffix="years" />
      </div>
      <Chips label="Term in years" options={mortgage ? [10, 15, 20, 25, 30] : [1, 2, 3, 5, 7, 10]} value={v.years} onChange={set('years')} format={(o) => `${o} yr`} />
      <div className="form-grid" style={{ marginTop: 12 }}>
        <NumberField label="Extra payment each month (optional)" value={v.extra} onChange={set('extra')} error={errors.extra} placeholder="0" />
      </div>

      <ResultPanel empty={mortgage ? 'Enter the home price and interest rate to see your monthly payment.' : 'Enter the loan amount and interest rate to see your monthly payment.'}>
        {r && (
          <>
            <BigResult label="Monthly payment" value={money(r.payment + extra)} sub={extra > 0 ? `${money(r.payment)} + ${money(extra)} extra` : `For ${plural(months)}`} />
            <ResultRows
              rows={[
                mortgage && ['Mortgage amount', money(principal)],
                ['Total interest', money(r.totalInterest)],
                ['Total paid', money(r.totalPaid)],
                plain && ['Paid off', `${formatNumber(r.months / 12, 1)} years (${formatNumber((months - r.months) / 12, 1)} years sooner)`],
                plain && ['Interest saved', money(plain.totalInterest - r.totalInterest)],
              ]}
            />
            <div className="table-wrap" tabIndex={0}>
              <table className="data-table">
                <caption className="result__subhead">Year by year</caption>
                <thead>
                  <tr>
                    <th scope="col">Year</th>
                    <th scope="col">Principal paid</th>
                    <th scope="col">Interest paid</th>
                    <th scope="col">Balance left</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((y) => (
                    <tr key={y.year}>
                      <th scope="row">{y.year}</th>
                      <td>{money(y.principal)}</td>
                      <td>{money(y.interest)}</td>
                      <td>{money(y.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {r.years.length > 5 && (
              <button type="button" className="btn btn--ghost btn--small" onClick={() => setShowAll((s) => !s)}>
                {showAll ? 'Show fewer years' : `Show all ${r.years.length} years`}
              </button>
            )}
          </>
        )}
      </ResultPanel>
      <ToolActions onReset={() => setV(mortgage ? MORTGAGE_DEFAULTS : LOAN_DEFAULTS)} copyText={copyText} />
    </>
  );
}

const plural = (m) => (m % 12 === 0 ? `${m / 12} year${m === 12 ? '' : 's'}` : `${m} months`);

export default function LoanCalculator() {
  return <LoanTool />;
}
