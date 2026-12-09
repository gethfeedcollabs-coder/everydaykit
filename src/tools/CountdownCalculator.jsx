import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { DateField, ResultPanel, TextField, ToolActions } from '../components/ui.jsx';
import { splitDuration, todayISO } from '../lib/calc.js';
import { useStoredState } from '../lib/storage.js';

const pad = (n) => String(n).padStart(2, '0');
// "2026-12-25" + "09:30" → a Date in the visitor's local time.
const toLocalDate = (date, time) => {
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mm] = (time || '00:00').split(':').map(Number);
  return new Date(y, m - 1, d, hh, mm);
};
const nextNewYear = () => `${new Date().getFullYear() + 1}-01-01`;

function Countdown({ event, now, onRemove }) {
  const target = toLocalDate(event.date, event.time);
  const d = splitDuration(target.getTime() - now);
  const when = target.toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  return (
    <div className="row-card" style={{ gridTemplateColumns: '1fr auto', alignItems: 'start' }}>
      <div>
        <strong>{event.name}</strong>
        <div className="muted" style={{ fontSize: '0.86rem' }}>
          {when}
        </div>
      </div>
      <button type="button" className="icon-btn" onClick={onRemove} aria-label={`Remove ${event.name}`}>
        <Trash2 size={16} />
      </button>
      <div style={{ gridColumn: '1 / -1' }}>
        {d.past ? (
          <p style={{ margin: 0 }}>
            <span className="badge badge--accent">Arrived</span>{' '}
            <span className="muted">
              {d.days ? `${d.days} days` : `${d.hours}h ${pad(d.minutes)}m`} ago
            </span>
          </p>
        ) : (
          <div className="stat-grid" style={{ marginBottom: 0 }} role="timer" aria-label={`${d.days} days ${d.hours} hours ${d.minutes} minutes left`}>
            {[
              ['days', d.days],
              ['hours', d.hours],
              ['minutes', d.minutes],
              ['seconds', d.seconds],
            ].map(([label, value]) => (
              <div className="stat" key={label}>
                <span className="stat__value">{label === 'days' ? value : pad(value)}</span>
                <span className="stat__label">{label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CountdownCalculator() {
  const [events, setEvents] = useStoredState('countdowns', []);
  const [form, setForm] = useState(() => ({ name: '', date: nextNewYear(), time: '' }));
  const [error, setError] = useState('');
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const set = (key) => (value) => setForm((s) => ({ ...s, [key]: value }));

  const add = (e) => {
    e.preventDefault();
    if (!form.date) return setError('Please choose a date.');
    setError('');
    const name = form.name.trim() || 'My event';
    setEvents((list) =>
      [...list, { id: Date.now().toString(36), name, date: form.date, time: form.time }].sort(
        (a, b) => toLocalDate(a.date, a.time) - toLocalDate(b.date, b.time),
      ),
    );
    setForm({ name: '', date: todayISO(), time: '' });
  };

  return (
    <>
      <form onSubmit={add}>
        <div className="form-grid">
          <TextField label="Event name" value={form.name} onChange={set('name')} placeholder="e.g. Summer holiday" maxLength={60} />
          <DateField label="Date" value={form.date} onChange={set('date')} error={error} />
          <DateField label="Time (optional)" type="time" value={form.time} onChange={set('time')} />
        </div>
        <button type="submit" className="btn btn--primary">
          <Plus size={16} aria-hidden="true" /> Add countdown
        </button>
      </form>

      <div style={{ marginTop: 20 }}>
        {events.length ? (
          <div className="rows">
            {events.map((ev) => (
              <Countdown key={ev.id} event={ev} now={now} onRemove={() => setEvents((l) => l.filter((x) => x.id !== ev.id))} />
            ))}
          </div>
        ) : (
          <ResultPanel empty="No countdowns yet. Add your first event above. It is saved on this device." />
        )}
      </div>
      <ToolActions onReset={() => setEvents([])} confirmReset="Click again to delete all" />
    </>
  );
}
