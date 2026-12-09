import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { DateField, ResultPanel, SelectField, TextField, ToolActions } from '../components/ui.jsx';
import { expiryStatus, todayISO } from '../lib/calc.js';
import { formatDate, plural } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const CATEGORIES = ['Food', 'Medicine', 'Documents', 'Cosmetics', 'Subscriptions', 'Other'];
const BADGE = { expired: 'badge--danger', soon: 'badge--warn', ok: 'badge--ok' };

function describe(daysLeft) {
  if (daysLeft < 0) return `Expired ${plural(-daysLeft, 'day')} ago`;
  if (daysLeft === 0) return 'Expires today';
  if (daysLeft === 1) return 'Expires tomorrow';
  return `${plural(daysLeft, 'day')} left`;
}

export default function ExpiryDateTracker() {
  const [items, setItems] = useStoredState('expiry-items', []);
  const [form, setForm] = useState({ name: '', date: '', category: 'Food' });
  const [errors, setErrors] = useState({});
  const [filter, setFilter] = useState('All');
  const today = todayISO();
  const set = (key) => (value) => setForm((s) => ({ ...s, [key]: value }));

  const add = (e) => {
    e.preventDefault();
    const next = { name: form.name.trim() ? '' : 'Please enter a name.', date: form.date ? '' : 'Please choose a date.' };
    setErrors(next);
    if (next.name || next.date) return;
    setItems((list) => [...list, { id: Date.now().toString(36), name: form.name.trim(), date: form.date, category: form.category }]);
    setForm((s) => ({ ...s, name: '', date: '' }));
  };

  const sorted = [...items]
    .filter((i) => filter === 'All' || i.category === filter)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((i) => ({ ...i, ...expiryStatus(i.date, today) }));
  const counts = items.reduce(
    (c, i) => {
      c[expiryStatus(i.date, today).status] += 1;
      return c;
    },
    { expired: 0, soon: 0, ok: 0, invalid: 0 },
  );

  const copyText = sorted.map((i) => `${i.name} (${i.category}): ${formatDate(i.date, { day: 'numeric', month: 'short', year: 'numeric' })} – ${describe(i.daysLeft)}`).join('\n');

  return (
    <>
      <form onSubmit={add}>
        <div className="form-grid">
          <TextField label="Item" value={form.name} onChange={set('name')} error={errors.name} placeholder="e.g. Milk, passport" maxLength={60} />
          <DateField label="Expiry date" value={form.date} onChange={set('date')} error={errors.date} />
          <SelectField label="Category" value={form.category} onChange={set('category')} options={CATEGORIES} />
        </div>
        <button type="submit" className="btn btn--primary">
          <Plus size={16} aria-hidden="true" /> Add item
        </button>
      </form>

      <div style={{ marginTop: 20 }}>
        {items.length === 0 ? (
          <ResultPanel empty="No items yet. Add something above. Your list is saved on this device only." />
        ) : (
          <>
            <div className="toolbar" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="badge badge--danger">{counts.expired} expired</span>
                <span className="badge badge--warn">{counts.soon} within 7 days</span>
                <span className="badge badge--ok">{counts.ok} fine</span>
              </div>
              <SelectField label="Show" value={filter} onChange={setFilter} options={['All', ...CATEGORIES]} className="field--compact" />
            </div>
            {sorted.length ? (
              <ul className="item-list" aria-label="Tracked items">
                {sorted.map((i) => (
                  <li key={i.id}>
                    <div className="item-list__main">
                      <div className="item-list__name">{i.name}</div>
                      <div className="item-list__meta">
                        {i.category} · {formatDate(i.date, { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <span className={`badge ${BADGE[i.status]}`}>{describe(i.daysLeft)}</span>
                    <button type="button" className="icon-btn" onClick={() => setItems((l) => l.filter((x) => x.id !== i.id))} aria-label={`Remove ${i.name}`}>
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">No items in this category.</p>
            )}
          </>
        )}
      </div>
      <ToolActions onReset={() => setItems([])} copyText={copyText} copyLabel="Copy list" confirmReset="Click again to delete all items" />
    </>
  );
}
