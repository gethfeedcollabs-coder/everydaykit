import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { BigResult, CurrencySelect, NumberField, ResultPanel, TextField, ToolActions, numberError } from '../components/ui.jsx';
import { splitBill } from '../lib/calc.js';
import { formatMoney, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

let nextId = 1;
const person = (n) => ({ id: nextId++, name: `Person ${n}`, amount: '' });
const defaults = () => ({ people: [person(1), person(2)], shared: '', tax: '', tip: '' });

export default function BillSplitter() {
  const [v, setV] = useState(defaults);
  const [currency, setCurrency] = useStoredState('currency', 'USD');
  const money = (n) => formatMoney(n, currency);

  const setField = (key) => (value) => setV((s) => ({ ...s, [key]: value }));
  const setPerson = (id, key) => (value) =>
    setV((s) => ({ ...s, people: s.people.map((p) => (p.id === id ? { ...p, [key]: value } : p)) }));
  const addPerson = () => setV((s) => ({ ...s, people: [...s.people, person(s.people.length + 1)] }));
  const removePerson = (id) => setV((s) => ({ ...s, people: s.people.filter((p) => p.id !== id) }));

  const personErrors = v.people.map((p) => numberError(p.amount));
  const errors = { shared: numberError(v.shared), tax: numberError(v.tax, { max: 100 }), tip: numberError(v.tip, { max: 100 }) };
  const hasError = personErrors.some(Boolean) || Object.values(errors).some(Boolean);

  const people = v.people.map((p) => ({ name: p.name.trim() || 'Someone', amount: parseNumber(p.amount) ?? 0 }));
  const shared = parseNumber(v.shared) ?? 0;
  const r = hasError ? null : splitBill(people, shared, parseNumber(v.tax) ?? 0, parseNumber(v.tip) ?? 0);
  const show = r && r.subtotal > 0;

  const copyText = show
    ? [...r.shares.map((s) => `${s.name}: ${money(s.total)}`), `Total: ${money(r.total)}`].join('\n')
    : '';

  return (
    <>
      <div className="toolbar">
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>
      <p className="subhead">Who ordered what</p>
      <div className="rows">
        {v.people.map((p, idx) => (
          <div key={p.id} className="row-card" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr) auto' }}>
            <TextField label="Name" value={p.name} onChange={setPerson(p.id, 'name')} maxLength={30} />
            <NumberField label="Their items" value={p.amount} onChange={setPerson(p.id, 'amount')} error={personErrors[idx]} placeholder="0.00" />
            <button
              type="button"
              className="icon-btn"
              onClick={() => removePerson(p.id)}
              aria-label={`Remove ${p.name}`}
              disabled={v.people.length <= 1}
              style={{ marginBottom: 4, visibility: v.people.length <= 1 ? 'hidden' : 'visible' }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="btn btn--ghost btn--small" onClick={addPerson} disabled={v.people.length >= 30}>
        <Plus size={16} aria-hidden="true" /> Add person
      </button>

      <p className="subhead" style={{ marginTop: 24 }}>Shared, tax and tip</p>
      <div className="form-grid">
        <NumberField label="Shared items" value={v.shared} onChange={setField('shared')} error={errors.shared} hint="Split equally between everyone." placeholder="0.00" />
        <NumberField label="Tax" value={v.tax} onChange={setField('tax')} error={errors.tax} suffix="%" placeholder="0" />
        <NumberField label="Tip" value={v.tip} onChange={setField('tip')} error={errors.tip} suffix="%" placeholder="0" />
      </div>

      <ResultPanel empty="Enter what each person ordered, or put the whole bill in Shared items to split it evenly.">
        {show && (
          <>
            <BigResult label="Bill total" value={money(r.total)} sub={`Food and drinks ${money(r.subtotal)} · tax ${money(r.tax)} · tip ${money(r.tip)}`} />
            <dl className="result-rows">
              {r.shares.map((s, i) => (
                <div key={v.people[i].id} className="result-rows__row">
                  <dt>{s.name}</dt>
                  <dd>{money(s.total)}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </ResultPanel>
      <ToolActions onReset={() => setV(defaults())} copyText={copyText} copyLabel="Copy summary" />
    </>
  );
}
