import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { BigResult, DateField, NumberField, ResultPanel, ResultRows, ToolActions, numberError } from '../components/ui.jsx';
import { todayISO } from '../lib/calc.js';
import { formatDate, formatNumber, parseNumber } from '../lib/format.js';
import { journeyStats, kgToLb, lbToKg } from '../lib/health.js';
import { useStoredState } from '../lib/storage.js';
import { HealthNote, UnitToggle, useUnits } from './shared/body.jsx';

const EMPTY = { goalKg: null, entries: [] };
const short = (iso) => formatDate(iso, { day: 'numeric', month: 'short', year: 'numeric' });

function Chart({ stats, goal, show }) {
  const pts = stats.entries;
  if (pts.length < 2) return null;
  const values = pts.map((p) => p.weight).concat(Number.isFinite(goal) ? [goal] : []);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = Math.max((max - min) * 0.12, 0.5);
  min -= pad;
  max += pad;
  const t0 = Date.parse(pts[0].date);
  const t1 = Date.parse(pts[pts.length - 1].date);
  const x = (d) => (t1 === t0 ? 0 : ((Date.parse(d) - t0) / (t1 - t0)) * 100);
  const y = (w) => ((max - w) / (max - min)) * 100;
  const line = pts.map((p) => `${x(p.date)},${y(p.weight)}`).join(' ');
  return (
    <figure className="wt-chart">
      <div className="wt-chart__axis" aria-hidden="true">
        <span>{show(max)}</span>
        <span>{show(min)}</span>
      </div>
      <div className="wt-chart__plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={`Weight from ${show(pts[0].weight)} on ${short(pts[0].date)} to ${show(pts[pts.length - 1].weight)} on ${short(pts[pts.length - 1].date)}`}>
          {Number.isFinite(goal) && <line x1="0" x2="100" y1={y(goal)} y2={y(goal)} className="wt-chart__goal" vectorEffect="non-scaling-stroke" />}
          <polyline points={line} className="wt-chart__line" vectorEffect="non-scaling-stroke" />
        </svg>
        {pts.map((p) => (
          <span key={p.date} className="wt-chart__dot" style={{ left: `${x(p.date)}%`, top: `${y(p.weight)}%` }} aria-hidden="true" />
        ))}
      </div>
      <figcaption className="wt-chart__caption">
        <span>{short(pts[0].date)}</span>
        {Number.isFinite(goal) && <span className="wt-chart__legend">Goal {show(goal)}</span>}
        <span>{short(pts[pts.length - 1].date)}</span>
      </figcaption>
    </figure>
  );
}

export default function WeightLossTracker() {
  const [units, setUnits] = useUnits();
  const metric = units === 'metric';
  const [data, setData] = useStoredState('weight-journey', EMPTY);
  const d = { ...EMPTY, ...data };
  const [form, setForm] = useState({ date: todayISO(), weight: '' });
  const [errors, setErrors] = useState({});
  const toUnit = (kg) => (metric ? kg : kgToLb(kg));
  const fromUnit = (v) => (metric ? v : lbToKg(v));
  const show = (v) => `${formatNumber(v, 1)} ${metric ? 'kg' : 'lb'}`;
  const range = metric ? { min: 25, max: 350 } : { min: 55, max: 770 };

  const [goalText, setGoalText] = useState(() => (Number.isFinite(d.goalKg) ? formatNumber(toUnit(d.goalKg), 1).replace(/,/g, '') : ''));
  const goalErr = numberError(goalText, range);
  const changeUnits = (u) => {
    setUnits(u);
    if (Number.isFinite(d.goalKg)) setGoalText(formatNumber(u === 'metric' ? d.goalKg : kgToLb(d.goalKg), 1).replace(/,/g, ''));
  };
  const changeGoal = (text) => {
    setGoalText(text);
    const n = parseNumber(text);
    const bad = numberError(text, range);
    setData((s) => ({ ...EMPTY, ...s, goalKg: n !== null && !bad ? fromUnit(n) : null }));
  };

  const add = (e) => {
    e.preventDefault();
    const n = parseNumber(form.weight);
    const next = {
      date: form.date ? (form.date > todayISO() ? 'The date cannot be in the future.' : '') : 'Please choose a date.',
      weight: n === null ? 'Please enter your weight.' : numberError(form.weight, range),
    };
    setErrors(next);
    if (next.date || next.weight) return;
    const entry = { id: Date.now().toString(36), date: form.date, kg: fromUnit(n) };
    // One weigh-in per day: a new one replaces the old one.
    setData((s) => ({ ...EMPTY, ...s, entries: [...(s.entries || []).filter((x) => x.date !== form.date), entry] }));
    setForm({ date: todayISO(), weight: '' });
  };

  const goal = Number.isFinite(d.goalKg) ? toUnit(d.goalKg) : NaN;
  const stats = journeyStats(
    d.entries.map((x) => ({ date: x.date, weight: toUnit(x.kg) })),
    goal,
  );
  const list = [...d.entries].sort((a, b) => b.date.localeCompare(a.date));
  const changeText = (v) => (Math.abs(v) < 0.05 ? 'No change' : `${v < 0 ? '−' : '+'}${show(Math.abs(v))}`);

  let headline = null;
  if (stats) {
    if (stats.reached) headline = { label: 'Goal reached 🎉', value: show(stats.latest), sub: `You changed ${changeText(stats.changed)} since you started.` };
    else if (Number.isFinite(goal)) headline = { label: 'Left to your goal', value: show(Math.abs(stats.remaining)), sub: `${formatNumber(stats.percent, 0)}% of the way there` };
    else headline = { label: 'Change so far', value: changeText(stats.changed), sub: 'Add a goal weight to see your progress.' };
  }

  const copyText = stats
    ? [
        `Start: ${show(stats.start)}`,
        `Now: ${show(stats.latest)} (${short(stats.latestDate)})`,
        `Change: ${changeText(stats.changed)}`,
        Number.isFinite(goal) ? `Goal: ${show(goal)}${stats.projectedDate ? `, expected around ${short(stats.projectedDate)}` : ''}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <>
      <UnitToggle units={units} setUnits={changeUnits} />
      <div className="form-grid">
        <NumberField label="Goal weight" value={goalText} onChange={changeGoal} error={goalErr} suffix={metric ? 'kg' : 'lb'} placeholder={metric ? 'e.g. 65' : 'e.g. 145'} />
      </div>
      <form onSubmit={add} className="wt-form">
        <div className="form-grid">
          <DateField label="Date" value={form.date} onChange={(v) => setForm((s) => ({ ...s, date: v }))} error={errors.date} />
          <NumberField label="Weight" value={form.weight} onChange={(v) => setForm((s) => ({ ...s, weight: v }))} error={errors.weight} suffix={metric ? 'kg' : 'lb'} placeholder={metric ? 'e.g. 72.4' : 'e.g. 160'} />
        </div>
        <button type="submit" className="btn btn--primary">
          <Plus size={16} aria-hidden="true" /> Add weigh-in
        </button>
      </form>

      <div style={{ marginTop: 20 }}>
        <ResultPanel empty="Add your first weigh-in above. Your journey is saved on this device only.">
          {stats && (
            <>
              <BigResult label={headline.label} value={headline.value} sub={headline.sub} />
              {Number.isFinite(goal) && !stats.reached && (
                <div className="wt-progress" role="progressbar" aria-label="Progress to goal" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(stats.percent)}>
                  <span style={{ width: `${stats.percent}%` }} />
                </div>
              )}
              <Chart stats={stats} goal={goal} show={show} />
              <ResultRows
                rows={[
                  ['Start', show(stats.start)],
                  ['Now', `${show(stats.latest)} · ${short(stats.latestDate)}`],
                  ['Change', changeText(stats.changed)],
                  stats.perWeek !== null && ['Average per week', changeText(stats.perWeek)],
                  stats.projectedDate && ['At this pace you reach your goal', short(stats.projectedDate)],
                ]}
              />
              {stats.perWeek !== null && Math.abs(stats.perWeek) > (metric ? 1 : 2.2) && (
                <p className="muted small">That is faster than 1 kg (2.2 lb) a week. A slower, steady pace is easier to keep up and to keep off.</p>
              )}
            </>
          )}
        </ResultPanel>
      </div>

      {list.length > 0 && (
        <ul className="item-list" aria-label="Weigh-ins" style={{ marginTop: 16 }}>
          {list.map((x, i) => {
            const prev = list[i + 1];
            const diff = prev ? toUnit(x.kg) - toUnit(prev.kg) : null;
            return (
              <li key={x.id}>
                <div className="item-list__main">
                  <div className="item-list__name">{show(toUnit(x.kg))}</div>
                  <div className="item-list__meta">{short(x.date)}</div>
                </div>
                {diff !== null && <span className={`badge ${diff < -0.04 ? 'badge--ok' : diff > 0.04 ? 'badge--warn' : ''}`}>{changeText(diff)}</span>}
                <button type="button" className="icon-btn" onClick={() => setData((s) => ({ ...EMPTY, ...s, entries: s.entries.filter((e) => e.id !== x.id) }))} aria-label={`Remove weigh-in from ${short(x.date)}`}>
                  <Trash2 size={16} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <HealthNote />
      <ToolActions
        onReset={() => {
          setData(EMPTY);
          setGoalText('');
        }}
        copyText={copyText}
        copyLabel="Copy progress"
        confirmReset="Click again to delete your journey"
      />
    </>
  );
}
