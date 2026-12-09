import { useState } from 'react';
import { BigResult, CurrencySelect, NumberField, ResultPanel, ResultRows, ToolActions, numberError } from '../components/ui.jsx';
import { tripBudget } from '../lib/calc.js';
import { formatMoney, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const DEFAULTS = { travellers: '2', nights: '5', transport: '', accommodation: '', food: '', local: '', activities: '', other: '', buffer: '10' };

export default function TripBudgetCalculator() {
  const [v, setV] = useState(DEFAULTS);
  const [currency, setCurrency] = useStoredState('currency', 'USD');
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));
  const money = (n) => formatMoney(n, currency);

  const errors = {
    travellers: numberError(v.travellers, { min: 1, max: 100, integer: true, required: true }),
    nights: numberError(v.nights, { max: 365, integer: true, required: true }),
    transport: numberError(v.transport),
    accommodation: numberError(v.accommodation),
    food: numberError(v.food),
    local: numberError(v.local),
    activities: numberError(v.activities),
    other: numberError(v.other),
    buffer: numberError(v.buffer, { max: 100 }),
  };
  const n = (k) => parseNumber(v[k]) ?? 0;
  const valid = !Object.values(errors).some(Boolean);
  const r = valid
    ? tripBudget({
        travellers: n('travellers'),
        nights: n('nights'),
        transport: n('transport'),
        accommodationPerNight: n('accommodation'),
        foodPerPersonPerDay: n('food'),
        localPerPersonPerDay: n('local'),
        activities: n('activities'),
        other: n('other'),
        bufferPercent: n('buffer'),
      })
    : null;
  const show = r && r.subtotal > 0;

  const rows = show
    ? [
        ['Getting there and back', money(r.lines.transport)],
        [`Accommodation (${n('nights')} nights)`, money(r.lines.accommodation)],
        [`Food (${r.days} days)`, money(r.lines.food)],
        ['Local transport', money(r.lines.local)],
        ['Activities', money(r.lines.activities)],
        r.lines.other > 0 && ['Other', money(r.lines.other)],
        r.lines.buffer > 0 && [`Buffer (${n('buffer')}%)`, money(r.lines.buffer)],
        ['Per person', money(r.perPerson)],
        ['Per day', money(r.perDay)],
      ]
    : [];
  const copyText = show ? [`Trip budget: ${money(r.total)}`, ...rows.filter(Boolean).map(([k, val]) => `${k}: ${val}`)].join('\n') : '';

  return (
    <>
      <div className="toolbar">
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>
      <div className="form-grid">
        <NumberField label="Travellers" value={v.travellers} onChange={set('travellers')} error={errors.travellers} />
        <NumberField label="Nights" value={v.nights} onChange={set('nights')} error={errors.nights} />
        <NumberField label="Travel there and back" value={v.transport} onChange={set('transport')} error={errors.transport} hint="Total for everyone: flights, train, fuel." />
        <NumberField label="Accommodation" value={v.accommodation} onChange={set('accommodation')} error={errors.accommodation} suffix="/ night" hint="For the whole group." />
        <NumberField label="Food and drink" value={v.food} onChange={set('food')} error={errors.food} suffix="/ person / day" />
        <NumberField label="Local transport" value={v.local} onChange={set('local')} error={errors.local} suffix="/ person / day" />
        <NumberField label="Activities and tickets" value={v.activities} onChange={set('activities')} error={errors.activities} hint="Total for everyone." />
        <NumberField label="Other (insurance, visas…)" value={v.other} onChange={set('other')} error={errors.other} />
        <NumberField label="Safety buffer" value={v.buffer} onChange={set('buffer')} error={errors.buffer} suffix="%" />
      </div>

      <ResultPanel empty="Enter your costs to see your trip budget.">
        {show && (
          <>
            <BigResult label="Total trip budget" value={money(r.total)} sub={`${money(r.perPersonPerDay)} per person per day`} />
            <ResultRows rows={rows} />
          </>
        )}
      </ResultPanel>
      <ToolActions onReset={() => setV(DEFAULTS)} copyText={copyText} />
    </>
  );
}
