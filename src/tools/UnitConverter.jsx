import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { Chips, NumberField, ResultPanel, SelectField, ToolActions, numberError } from '../components/ui.jsx';
import { formatNumber, parseNumber } from '../lib/format.js';
import { UNIT_GROUPS, convertUnit } from '../lib/units.js';
import { useStoredState } from '../lib/storage.js';

const GROUP_KEYS = Object.keys(UNIT_GROUPS);
const fmt = (x) => (Math.abs(x) >= 1e-4 || x === 0 ? formatNumber(x, Math.abs(x) < 1 ? 6 : 4) : x.toExponential(4));

export default function UnitConverter() {
  const [group, setGroup] = useStoredState('unit-group', 'length');
  const g = UNIT_GROUPS[group] || UNIT_GROUPS.length;
  const [pairs, setPairs] = useStoredState('unit-pairs', {});
  const [from, to] = pairs[group] || g.defaults;
  const [value, setValue] = useState('1');
  const setPair = (f, t) => setPairs((p) => ({ ...p, [group]: [f, t] }));
  const err = numberError(value, { min: group === 'temperature' ? -1e9 : 0 });
  const x = parseNumber(value);
  const valid = x !== null && !err;
  const result = valid ? convertUnit(group, x, from, to) : null;
  const label = (k) => g.units.find((u) => u[0] === k)[1];
  const short = (k) => (label(k).match(/\(([^)]+)\)/) || [null, label(k)])[1];

  const table = valid
    ? g.units.filter((u) => u[0] !== from).map((u) => [u[1], fmt(convertUnit(group, x, from, u[0]))])
    : [];
  const copyText = valid ? `${fmt(x)} ${short(from)} = ${fmt(result)} ${short(to)}` : '';
  const opts = g.units.map((u) => ({ value: u[0], label: u[1] }));

  return (
    <>
      <Chips label="What to convert" options={GROUP_KEYS} value={group} onChange={setGroup} format={(k) => UNIT_GROUPS[k].label} />
      <div className="convert-row">
        <NumberField label="Value" value={value} onChange={setValue} error={err} />
        <SelectField label="From" value={from} onChange={(f) => setPair(f, to)} options={opts} />
        <button type="button" className="icon-btn convert-row__swap" onClick={() => setPair(to, from)} aria-label="Swap units">
          <ArrowLeftRight size={18} />
        </button>
        <SelectField label="To" value={to} onChange={(t) => setPair(from, t)} options={opts} />
      </div>
      <ResultPanel empty="Type a number to convert.">
        {valid && (
          <>
            <div className="big-result">
              <span className="big-result__label">{fmt(x)} {short(from)} =</span>
              <span className="big-result__value">
                {fmt(result)} {short(to)}
              </span>
            </div>
            <h2 className="result__subhead">In every {g.label.toLowerCase()} unit</h2>
            <dl className="result-rows">
              {table.map(([k, val]) => (
                <div key={k} className="result-rows__row">
                  <dt>{k}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
            {group === 'cooking' && <p className="muted small">Cups, spoons and fluid ounces are US sizes. A metric cup (used in Canada, Australia and the UK) is 250 ml.</p>}
          </>
        )}
      </ResultPanel>
      <ToolActions onReset={() => setValue('1')} copyText={copyText} />
    </>
  );
}
