import { useState } from 'react';
import { BigResult, CurrencySelect, NumberField, ResultPanel, ResultRows, ToolActions, numberError, Chips } from '../components/ui.jsx';
import { discount } from '../lib/calc.js';
import { formatMoney, formatNumber, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const DEFAULTS = { price: '', percent: '20', extra: '' };

export default function DiscountCalculator() {
  const [v, setV] = useState(DEFAULTS);
  const [currency, setCurrency] = useStoredState('currency', 'USD');
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));

  const errors = {
    price: numberError(v.price),
    percent: numberError(v.percent, { max: 100 }),
    extra: numberError(v.extra, { max: 100 }),
  };
  const price = parseNumber(v.price);
  const percent = parseNumber(v.percent);
  const extra = parseNumber(v.extra) ?? 0;
  const valid = !errors.price && !errors.percent && !errors.extra && price !== null && percent !== null;
  const r = valid ? discount(price, percent, extra) : null;
  const money = (n) => formatMoney(n, currency);

  const copyText = r
    ? `Original price: ${money(price)}\nDiscount: ${formatNumber(r.effectivePercent)}% off\nYou save: ${money(r.saved)}\nFinal price: ${money(r.finalPrice)}`
    : '';

  return (
    <>
      <div className="toolbar">
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>
      <div className="form-grid">
        <NumberField label="Original price" value={v.price} onChange={set('price')} error={errors.price} placeholder="e.g. 79.99" />
        <NumberField label="Discount" value={v.percent} onChange={set('percent')} error={errors.percent} suffix="% off" />
      </div>
      <Chips label="Common discounts" options={[10, 15, 20, 25, 30, 40, 50, 70]} value={v.percent} onChange={set('percent')} format={(o) => `${o}%`} />
      <div className="form-grid">
        <NumberField
          label="Extra discount (optional)"
          value={v.extra}
          onChange={set('extra')}
          error={errors.extra}
          suffix="% off"
          hint='For deals like "an extra 10% off at checkout".'
        />
      </div>

      <ResultPanel empty="Enter the original price to see your sale price.">
        {r && (
          <>
            <BigResult label="You pay" value={money(r.finalPrice)} sub={`You save ${money(r.saved)}`} />
            <ResultRows
              rows={[
                ['Original price', money(price)],
                extra > 0 && ['Price after first discount', money(price * (1 - percent / 100))],
                ['Total discount', `${formatNumber(r.effectivePercent)}%`],
                ['You save', money(r.saved)],
              ]}
            />
          </>
        )}
      </ResultPanel>
      <ToolActions onReset={() => setV(DEFAULTS)} copyText={copyText} />
    </>
  );
}
