import { useState } from 'react';
import { BigResult, Checkbox, Chips, NumberField, ResultPanel, ResultRows, ToolActions, numberError } from '../components/ui.jsx';
import { PAINT_DEFAULTS, paintNeeded } from '../lib/calc.js';
import { formatNumber, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const DEFAULTS = { length: '', width: '', height: '', doors: '1', windows: '1', coats: '2', ceiling: false };

export default function PaintCalculator() {
  const [system, setSystem] = useStoredState('units', 'metric');
  const [v, setV] = useState(DEFAULTS);
  const [coverage, setCoverage] = useState(String(PAINT_DEFAULTS[system].coverage));
  const d = PAINT_DEFAULTS[system];
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));

  const changeSystem = (next) => {
    setSystem(next);
    setCoverage(String(PAINT_DEFAULTS[next].coverage));
  };

  const errors = {
    length: numberError(v.length, { max: 1000 }),
    width: numberError(v.width, { max: 1000 }),
    height: numberError(v.height, { max: 100 }),
    doors: numberError(v.doors, { integer: true, max: 50 }),
    windows: numberError(v.windows, { integer: true, max: 50 }),
    coats: numberError(v.coats, { min: 1, max: 10, integer: true, required: true }),
    coverage: numberError(coverage, { allowZero: false, required: true }),
  };
  const nums = Object.fromEntries(['length', 'width', 'height', 'doors', 'windows', 'coats'].map((k) => [k, parseNumber(v[k])]));
  const valid = !Object.values(errors).some(Boolean) && nums.length && nums.width && nums.height;
  const r = valid
    ? paintNeeded({ ...nums, doors: nums.doors ?? 0, windows: nums.windows ?? 0, coverage: parseNumber(coverage), includeCeiling: v.ceiling, system })
    : null;

  const copyText = r
    ? `Area to paint: ${formatNumber(r.paintableArea, 1)} ${d.area}\nPaint needed (${nums.coats} coats): ${formatNumber(r.paint, 1)} ${d.paint}\nWith 10% extra: ${formatNumber(r.paintWithExtra, 1)} ${d.paint}`
    : '';

  return (
    <>
      <Chips
        label="Units"
        options={['metric', 'imperial']}
        value={system}
        onChange={changeSystem}
        format={(o) => (o === 'metric' ? 'Metres & litres' : 'Feet & gallons')}
      />
      <div className="form-grid">
        <NumberField label="Room length" value={v.length} onChange={set('length')} error={errors.length} suffix={d.unit} />
        <NumberField label="Room width" value={v.width} onChange={set('width')} error={errors.width} suffix={d.unit} />
        <NumberField label="Wall height" value={v.height} onChange={set('height')} error={errors.height} suffix={d.unit} />
      </div>
      <div className="form-grid">
        <NumberField label="Doors" value={v.doors} onChange={set('doors')} error={errors.doors} />
        <NumberField label="Windows" value={v.windows} onChange={set('windows')} error={errors.windows} />
        <NumberField label="Coats" value={v.coats} onChange={set('coats')} error={errors.coats} />
        <NumberField
          label="Paint coverage"
          value={coverage}
          onChange={setCoverage}
          error={errors.coverage}
          suffix={system === 'metric' ? 'm²/l' : 'sq ft/gal'}
          hint="Check your paint tin."
        />
      </div>
      <Checkbox label="Paint the ceiling too" checked={v.ceiling} onChange={set('ceiling')} />

      <div style={{ marginTop: 16 }}>
        <ResultPanel empty="Enter the room's length, width and height.">
          {r && (
            <>
              <BigResult
                label="Paint needed"
                value={`${formatNumber(r.paint, 1)} ${d.paint}`}
                sub={`We suggest buying ${formatNumber(r.paintWithExtra, 1)} ${d.paint} (10% extra for touch-ups)`}
              />
              <ResultRows
                rows={[
                  ['Total wall area', `${formatNumber(r.wallArea, 1)} ${d.area}`],
                  ['Doors and windows', `− ${formatNumber(r.openings, 1)} ${d.area}`],
                  v.ceiling && ['Ceiling', `+ ${formatNumber(nums.length * nums.width, 1)} ${d.area}`],
                  ['Area to paint', `${formatNumber(r.paintableArea, 1)} ${d.area}`],
                  ['Coats', formatNumber(nums.coats, 0)],
                ]}
              />
            </>
          )}
        </ResultPanel>
      </div>
      <ToolActions
        onReset={() => {
          setV(DEFAULTS);
          setCoverage(String(d.coverage));
        }}
        copyText={copyText}
      />
    </>
  );
}
