import { useState } from 'react';
import { NumberField, ToolActions, numberError } from '../components/ui.jsx';
import { addPercent, percentChange, percentOf, whatPercent } from '../lib/finance.js';
import { formatNumber, parseNumber } from '../lib/format.js';

const n = (x) => formatNumber(x, 4);
const EMPTY = { a1: '', b1: '', a2: '', b2: '', a3: '', b3: '', a4: '', b4: '' };

function Row({ title, children, answer, id }) {
  return (
    <section className="pct-row" aria-labelledby={id}>
      <h2 id={id} className="pct-row__title">{title}</h2>
      <div className="pct-row__fields">{children}</div>
      <p className="pct-row__answer" aria-live="polite">{answer ?? <span className="muted">Fill in both boxes</span>}</p>
    </section>
  );
}

export default function PercentageCalculator() {
  const [v, setV] = useState(EMPTY);
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));
  const num = (key) => {
    const x = parseNumber(v[key]);
    return x === null || Number.isNaN(x) ? null : x;
  };
  const err = (key) => numberError(v[key], { min: -1e15 });
  const both = (a, b) => num(a) !== null && num(b) !== null;

  const r1 = both('a1', 'b1') ? percentOf(num('a1'), num('b1')) : null;
  const r2 = both('a2', 'b2') ? whatPercent(num('a2'), num('b2')) : null;
  const r3 = both('a3', 'b3') ? percentChange(num('a3'), num('b3')) : null;
  const r4 = both('a4', 'b4') ? addPercent(num('a4'), num('b4')) : null;

  const lines = [
    r1 !== null && `${n(num('a1'))}% of ${n(num('b1'))} = ${n(r1)}`,
    r2 !== null && Number.isFinite(r2) && `${n(num('a2'))} is ${n(r2)}% of ${n(num('b2'))}`,
    r3 !== null && Number.isFinite(r3) && `${n(num('a3'))} → ${n(num('b3'))}: ${r3 >= 0 ? '+' : ''}${n(r3)}%`,
    r4 !== null && `${n(num('a4'))} ${num('b4') >= 0 ? '+' : '−'} ${n(Math.abs(num('b4')))}% = ${n(r4)}`,
  ].filter(Boolean);

  return (
    <>
      <div className="pct-wrap">
        <div className="pct-rows">
          <Row id="pct-1" title="What is X% of Y?" answer={r1 !== null && <><strong>{n(r1)}</strong></>}>
            <NumberField label="Percent" value={v.a1} onChange={set('a1')} error={err('a1')} suffix="%" placeholder="20" />
            <span className="pct-row__word">of</span>
            <NumberField label="Number" value={v.b1} onChange={set('b1')} error={err('b1')} placeholder="150" />
          </Row>
          <Row id="pct-2" title="X is what percent of Y?" answer={r2 !== null && (Number.isFinite(r2) ? <><strong>{n(r2)}%</strong></> : 'Y cannot be 0')}>
            <NumberField label="Part" value={v.a2} onChange={set('a2')} error={err('a2')} placeholder="30" />
            <span className="pct-row__word">is what % of</span>
            <NumberField label="Whole" value={v.b2} onChange={set('b2')} error={err('b2')} placeholder="150" />
          </Row>
          <Row
            id="pct-3"
            title="Percentage change from X to Y"
            answer={r3 !== null && (Number.isFinite(r3) ? <><strong>{r3 >= 0 ? '+' : ''}{n(r3)}%</strong> {r3 >= 0 ? 'increase' : 'decrease'}</> : 'Starting value cannot be 0')}
          >
            <NumberField label="From" value={v.a3} onChange={set('a3')} error={err('a3')} placeholder="80" />
            <span className="pct-row__word">to</span>
            <NumberField label="To" value={v.b3} onChange={set('b3')} error={err('b3')} placeholder="100" />
          </Row>
          <Row id="pct-4" title="Increase or decrease X by Y%" answer={r4 !== null && <><strong>{n(r4)}</strong></>}>
            <NumberField label="Number" value={v.a4} onChange={set('a4')} error={err('a4')} placeholder="50" />
            <span className="pct-row__word">plus</span>
            <NumberField label="Percent (use − to decrease)" value={v.b4} onChange={set('b4')} error={err('b4')} suffix="%" placeholder="10" />
          </Row>
        </div>
      </div>
      <ToolActions onReset={() => setV(EMPTY)} copyText={lines.join('\n')} />
    </>
  );
}
