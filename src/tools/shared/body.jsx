// Shared inputs for the Health & Fitness tools: units, sex, age, height and weight.
// Values are remembered on this device only, so you type them once for every health tool.
import { Chips, NumberField, SelectField, numberError } from '../../components/ui.jsx';
import { parseNumber } from '../../lib/format.js';
import { ftInToCm, lbToKg } from '../../lib/health.js';
import { useStoredState } from '../../lib/storage.js';

export const EMPTY_BODY = { sex: 'female', age: '', cm: '', ft: '', inch: '', weight: '' };

export function useUnits() {
  return useStoredState('units', 'metric');
}

export function useBody() {
  const [units, setUnits] = useUnits();
  const [body, setBody] = useStoredState('body', EMPTY_BODY);
  const b = { ...EMPTY_BODY, ...body };
  const set = (key) => (value) => setBody((s) => ({ ...EMPTY_BODY, ...s, [key]: value }));
  const metric = units === 'metric';

  const errors = {
    age: numberError(b.age, { min: 15, max: 100, integer: true }),
    cm: metric ? numberError(b.cm, { min: 90, max: 250 }) : '',
    ft: !metric ? numberError(b.ft, { min: 3, max: 8, integer: true }) : '',
    inch: !metric ? numberError(b.inch, { min: 0, max: 11.9 }) : '',
    weight: numberError(b.weight, metric ? { min: 25, max: 350 } : { min: 55, max: 770 }),
  };

  const weight = parseNumber(b.weight);
  const kg = weight !== null && !errors.weight ? (metric ? weight : lbToKg(weight)) : null;
  let cm = null;
  if (metric) {
    const v = parseNumber(b.cm);
    cm = v !== null && !errors.cm ? v : null;
  } else {
    const ft = parseNumber(b.ft);
    const inch = parseNumber(b.inch) ?? 0;
    cm = ft !== null && !errors.ft && !errors.inch ? ftInToCm(ft, inch) : null;
  }
  const ageN = parseNumber(b.age);
  const age = ageN !== null && !errors.age ? ageN : null;

  return { units, setUnits, metric, values: b, set, errors, kg, cm, age, sex: b.sex, reset: () => setBody(EMPTY_BODY) };
}

export function UnitToggle({ units, setUnits }) {
  return (
    <div className="toolbar">
      <Chips
        label="Units"
        options={['metric', 'imperial']}
        value={units}
        onChange={setUnits}
        format={(o) => (o === 'metric' ? 'Metric (kg, cm)' : 'US (lb, ft)')}
      />
    </div>
  );
}

/** Renders the fields a tool needs. `fields` is a list like ['sex', 'age', 'height', 'weight']. */
export function BodyFields({ body, fields }) {
  const { values: v, set, errors, metric } = body;
  return (
    <>
      {fields.includes('sex') && (
        <SelectField
          label="Sex"
          value={v.sex}
          onChange={set('sex')}
          options={[
            { value: 'female', label: 'Female' },
            { value: 'male', label: 'Male' },
          ]}
        />
      )}
      {fields.includes('age') && <NumberField label="Age" value={v.age} onChange={set('age')} error={errors.age} suffix="years" placeholder="e.g. 32" />}
      {fields.includes('height') &&
        (metric ? (
          <NumberField label="Height" value={v.cm} onChange={set('cm')} error={errors.cm} suffix="cm" placeholder="e.g. 168" />
        ) : (
          <div className="field-pair">
            <NumberField label="Height (feet)" value={v.ft} onChange={set('ft')} error={errors.ft} suffix="ft" placeholder="5" />
            <NumberField label="Inches" value={v.inch} onChange={set('inch')} error={errors.inch} suffix="in" placeholder="6" />
          </div>
        ))}
      {fields.includes('weight') && (
        <NumberField label="Weight" value={v.weight} onChange={set('weight')} error={errors.weight} suffix={metric ? 'kg' : 'lb'} placeholder={metric ? 'e.g. 70' : 'e.g. 155'} />
      )}
    </>
  );
}

export function HealthNote() {
  return <p className="health-note">This is a general estimate, not medical advice. If you are pregnant, have a health condition or take medication, check with a doctor first.</p>;
}
