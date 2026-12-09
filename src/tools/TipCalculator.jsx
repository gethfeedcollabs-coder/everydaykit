import { useState } from 'react';
import { BigResult, Checkbox, Chips, CurrencySelect, NumberField, ResultPanel, ResultRows, ToolActions, numberError } from '../components/ui.jsx';
import { tip } from '../lib/calc.js';
import { formatMoney, formatNumber, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const DEFAULTS = { bill: '', percent: '15', people: '1', roundUp: false };

export default function TipCalculator() {
  const [v, setV] = useState(DEFAULTS);
  const [currency, setCurrency] = useStoredState('currency', 'USD');
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));

  const errors = {
    bill: numberError(v.bill),
    percent: numberError(v.percent, { max: 100 }),
    people: numberError(v.people, { min: 1, max: 100, integer: true, required: true }),
  };
  const bill = parseNumber(v.bill);
  const percent = parseNumber(v.percent);
  const people = parseNumber(v.people);
  const valid = !errors.bill && !errors.percent && !errors.people && bill !== null && percent !== null;
  const r = valid ? tip(bill, percent, people, v.roundUp) : null;
  const money = (n) => formatMoney(n, currency);

  const copyText = r
    ? [
        `Bill: ${money(bill)}`,
        `Tip (${formatNumber(r.effectivePercent, 1)}%): ${money(r.tip)}`,
        `Total: ${money(r.total)}`,
        people > 1 ? `Each of ${people} people pays: ${money(r.perPerson)}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <>
      <div className="toolbar">
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>
      <div className="form-grid">
        <NumberField label="Bill amount" value={v.bill} onChange={set('bill')} error={errors.bill} placeholder="e.g. 64.50" />
        <NumberField label="Tip" value={v.percent} onChange={set('percent')} error={errors.percent} suffix="%" />
        <NumberField label="Number of people" value={v.people} onChange={set('people')} error={errors.people} />
      </div>
      <Chips label="Tip percentage" options={[5, 10, 12, 15, 18, 20, 25]} value={v.percent} onChange={set('percent')} format={(o) => `${o}%`} />
      <Checkbox label="Round each person's share up to a whole amount" checked={v.roundUp} onChange={set('roundUp')} />

      <div style={{ marginTop: 16 }}>
        <ResultPanel empty="Enter your bill amount to see the tip.">
          {r && (
            <>
              <BigResult
                label={people > 1 ? 'Each person pays' : 'Total to pay'}
                value={money(people > 1 ? r.perPerson : r.total)}
                sub={people > 1 ? `Including ${money(r.tipPerPerson)} tip each` : `Including ${money(r.tip)} tip`}
              />
              <ResultRows
                rows={[
                  ['Bill', money(bill)],
                  [`Tip${v.roundUp ? ` (${formatNumber(r.effectivePercent, 1)}% after rounding)` : ''}`, money(r.tip)],
                  ['Total', money(r.total)],
                  people > 1 && ['People', formatNumber(people, 0)],
                ]}
              />
            </>
          )}
        </ResultPanel>
      </div>
      <ToolActions onReset={() => setV(DEFAULTS)} copyText={copyText} />
    </>
  );
}
