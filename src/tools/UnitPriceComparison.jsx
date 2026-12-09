import { useState } from 'react';
import { Plus, Trash2, Trophy } from 'lucide-react';
import { CurrencySelect, NumberField, ResultPanel, SelectField, TextField, ToolActions, numberError } from '../components/ui.jsx';
import { compareUnitPrices, DISPLAY_UNIT, UNITS } from '../lib/calc.js';
import { formatMoney, formatNumber, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const UNIT_OPTIONS = Object.entries(UNITS).map(([value, u]) => ({ value, label: u.label }));
const newItem = (n, unit = 'g') => ({ id: Math.random().toString(36).slice(2), name: `Option ${n}`, price: '', quantity: '', unit });
const defaults = () => [newItem(1), newItem(2)];

export default function UnitPriceComparison() {
  const [items, setItems] = useState(defaults);
  const [currency, setCurrency] = useStoredState('currency', 'USD');

  const update = (id, key) => (value) => setItems((list) => list.map((i) => (i.id === id ? { ...i, [key]: value } : i)));
  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id));
  const add = () => setItems((list) => [...list, newItem(list.length + 1, list[list.length - 1]?.unit)]);

  const errors = items.map((i) => ({
    price: numberError(i.price),
    quantity: numberError(i.quantity, { allowZero: false }),
  }));
  const complete = items.filter((i, idx) => !errors[idx].price && !errors[idx].quantity && parseNumber(i.price) !== null && parseNumber(i.quantity) !== null);
  const ready = complete.length >= 2 && complete.length === items.length;
  const r = ready ? compareUnitPrices(items.map((i) => ({ price: parseNumber(i.price), quantity: parseNumber(i.quantity), unit: i.unit }))) : null;
  const per = r && !r.error ? DISPLAY_UNIT[r.type].label : '';

  const copyText =
    r && !r.error
      ? items
          .map((i, idx) => `${i.name}: ${formatMoney(r.results[idx].unitPrice, currency)} ${per}${idx === r.best ? ' (best value)' : ''}`)
          .join('\n')
      : '';

  return (
    <>
      <div className="toolbar">
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>
      <div className="rows">
        {items.map((item, idx) => {
          const res = r && !r.error ? r.results[idx] : null;
          const isBest = r && !r.error && r.best === idx;
          return (
            <div key={item.id} className={`row-card${isBest ? ' is-best' : ''}`} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))' }}>
              <TextField label="Name" value={item.name} onChange={update(item.id, 'name')} maxLength={40} />
              <NumberField label="Price" value={item.price} onChange={update(item.id, 'price')} error={errors[idx].price} placeholder="0.00" />
              <NumberField label="Size" value={item.quantity} onChange={update(item.id, 'quantity')} error={errors[idx].quantity} placeholder="e.g. 500" />
              <SelectField label="Unit" value={item.unit} onChange={update(item.id, 'unit')} options={UNIT_OPTIONS} />
              <div className="row-card__foot">
                <span>
                  {res ? (
                    <>
                      <strong style={{ color: 'var(--text)' }}>{formatMoney(res.unitPrice, currency)}</strong> {per}
                      {isBest && (
                        <span className="badge badge--accent" style={{ marginLeft: 8 }}>
                          <Trophy size={12} aria-hidden="true" /> Best value
                        </span>
                      )}
                      {!isBest && r.best !== -1 && res.moreThanBest > 0 && (
                        <span className="badge badge--warn" style={{ marginLeft: 8 }}>
                          {formatNumber(res.moreThanBest, 1)}% more
                        </span>
                      )}
                    </>
                  ) : (
                    'Unit price will appear here'
                  )}
                </span>
                {items.length > 2 && (
                  <button type="button" className="icon-btn" onClick={() => remove(item.id)} aria-label={`Remove ${item.name}`}>
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <button type="button" className="btn btn--ghost btn--small" onClick={add} disabled={items.length >= 8}>
        <Plus size={16} aria-hidden="true" /> Add another product
      </button>

      <div style={{ marginTop: 16 }}>
        <ResultPanel empty="Enter the price and size of each product to compare them.">
          {r?.error === 'mixed' && (
            <p className="notice notice--error" style={{ margin: 0 }}>
              You are comparing a weight with a volume (or items). Use the same kind of unit for every product.
            </p>
          )}
          {r && !r.error && (
            <p style={{ margin: 0 }}>
              {r.best === -1 ? (
                <strong>All options cost the same per unit.</strong>
              ) : (
                <>
                  <strong style={{ color: 'var(--accent-text)' }}>{items[r.best].name}</strong> is the best value at{' '}
                  <strong>{formatMoney(r.results[r.best].unitPrice, currency)}</strong> {per}.
                </>
              )}
            </p>
          )}
        </ResultPanel>
      </div>
      <ToolActions onReset={() => setItems(defaults())} copyText={copyText} />
    </>
  );
}
