import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { DateField, ToolActions } from '../components/ui.jsx';
import { addDays, parseISODate, toISODate } from '../lib/calc.js';
import { formatDate } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

// Stages, with how many days before (−) or after (+) moving day they should be done.
const STAGES = [
  {
    id: 'w8', title: '8 weeks before', offset: -56,
    tasks: ['Set a moving budget', 'Get quotes from 3 removal companies', 'Start decluttering room by room', 'Make a folder for moving documents and receipts', 'Research schools, doctors and dentists near your new home'],
  },
  {
    id: 'w6', title: '6 weeks before', offset: -42,
    tasks: ['Book your removal company or van', 'Give notice to your landlord (if renting)', 'Order boxes, tape and packing paper', 'Sell or donate things you no longer need', 'Book time off work for moving day'],
  },
  {
    id: 'w4', title: '4 weeks before', offset: -28,
    tasks: ['Start packing things you rarely use', 'Arrange mail forwarding', 'Notify your bank, employer and insurance of your new address', 'Arrange internet installation at the new home', 'Book childcare or pet care for moving day'],
  },
  {
    id: 'w2', title: '2 weeks before', offset: -14,
    tasks: ['Tell electricity, gas and water suppliers your moving date', 'Update your address with the tax office and vehicle registration', 'Use up frozen and perishable food', 'Confirm the moving date and time with your movers', 'Return borrowed items and library books'],
  },
  {
    id: 'w1', title: '1 week before', offset: -7,
    tasks: ['Pack most rooms and label boxes by room', 'Pack an essentials bag (chargers, medicine, documents, clothes)', 'Defrost and clean the freezer', 'Plan where furniture goes in the new home', 'Get cash for tips and snacks for moving day'],
  },
  {
    id: 'day', title: 'Moving day', offset: 0,
    tasks: ['Take meter readings and photos at the old home', 'Do a final walk-through of every room and cupboard', 'Hand over or collect all keys', 'Take meter readings at the new home', 'Check that nothing was damaged in transit'],
  },
  {
    id: 'after', title: 'After the move', offset: 7,
    tasks: ['Unpack the kitchen and bedrooms first', 'Register with a local doctor', 'Change the locks if needed', 'Update your address on online shopping accounts', 'Meet your neighbours'],
  },
];

const builtInId = (stage, i) => `${stage}-${i}`;
const TOTAL_BUILT_IN = STAGES.reduce((n, s) => n + s.tasks.length, 0);
const EMPTY = { done: {}, custom: [], moveDate: '' };

export default function MovingChecklist() {
  const [data, setData] = useStoredState('moving-checklist', EMPTY);
  const [drafts, setDrafts] = useState({});
  const done = data.done || {};
  const custom = data.custom || [];

  const toggle = (id) => setData((d) => ({ ...d, done: { ...d.done, [id]: !d.done?.[id] } }));
  const addTask = (stage) => {
    const text = (drafts[stage] || '').trim();
    if (!text) return;
    setData((d) => ({ ...d, custom: [...(d.custom || []), { id: `c-${Date.now().toString(36)}`, stage, text }] }));
    setDrafts((x) => ({ ...x, [stage]: '' }));
  };
  const removeTask = (id) =>
    setData((d) => {
      const { [id]: _removed, ...rest } = d.done || {};
      return { ...d, custom: d.custom.filter((t) => t.id !== id), done: rest };
    });

  const tasksFor = (stage) => [
    ...stage.tasks.map((text, i) => ({ id: builtInId(stage.id, i), text })),
    ...custom.filter((t) => t.stage === stage.id),
  ];
  const total = TOTAL_BUILT_IN + custom.length;
  const completed = STAGES.flatMap(tasksFor).filter((t) => done[t.id]).length;
  const pct = total ? Math.round((completed / total) * 100) : 0;
  const move = parseISODate(data.moveDate);

  const copyText = STAGES.map((s) => {
    const open = tasksFor(s).filter((t) => !done[t.id]);
    return open.length ? `${s.title}:\n${open.map((t) => `- ${t.text}`).join('\n')}` : '';
  })
    .filter(Boolean)
    .join('\n\n');

  return (
    <>
      <div className="form-grid form-grid--2">
        <DateField label="Moving date (optional)" value={data.moveDate} onChange={(v) => setData((d) => ({ ...d, moveDate: v }))} hint="Shows a target date for each stage." />
        <div>
          <p className="field__label" style={{ margin: '0 0 6px' }}>
            Progress: {completed} of {total} tasks ({pct}%)
          </p>
          <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Checklist progress">
            <div className="progress__bar" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {STAGES.map((stage) => {
        const tasks = tasksFor(stage);
        const stageDone = tasks.filter((t) => done[t.id]).length;
        return (
          <section key={stage.id} className="checklist-stage" aria-labelledby={`stage-${stage.id}`}>
            <h3 id={`stage-${stage.id}`} className="checklist-stage__title">
              <span>{stage.title}</span>
              <span className="muted checklist-stage__meta">
                {move && `by ${formatDate(toISODate(addDays(move, stage.offset)), { day: 'numeric', month: 'short' })} · `}
                {stageDone}/{tasks.length}
              </span>
            </h3>
            <ul className="checklist">
              {tasks.map((t) => (
                <li key={t.id} className={done[t.id] ? 'is-done' : ''}>
                  <label className="checkbox">
                    <input type="checkbox" checked={Boolean(done[t.id])} onChange={() => toggle(t.id)} />
                    <span>{t.text}</span>
                  </label>
                  {t.id.startsWith('c-') && (
                    <button type="button" className="icon-btn" onClick={() => removeTask(t.id)} aria-label={`Delete task: ${t.text}`}>
                      <Trash2 size={15} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <form
              className="inline-add"
              onSubmit={(e) => {
                e.preventDefault();
                addTask(stage.id);
              }}
            >
              <input
                className="input"
                placeholder="Add your own task…"
                aria-label={`Add a task to ${stage.title}`}
                value={drafts[stage.id] || ''}
                maxLength={120}
                onChange={(e) => setDrafts((x) => ({ ...x, [stage.id]: e.target.value }))}
              />
              <button type="submit" className="btn btn--ghost btn--small" aria-label={`Add task to ${stage.title}`}>
                <Plus size={16} aria-hidden="true" /> Add
              </button>
            </form>
          </section>
        );
      })}

      <ToolActions onReset={() => setData(EMPTY)} copyText={copyText} copyLabel="Copy remaining tasks" confirmReset="Click again to clear everything" />
    </>
  );
}
