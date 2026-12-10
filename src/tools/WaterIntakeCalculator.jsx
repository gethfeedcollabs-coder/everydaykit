import { useState } from 'react';
import { BigResult, Checkbox, Chips, NumberField, ResultPanel, ResultRows, ToolActions, numberError } from '../components/ui.jsx';
import { formatNumber, parseNumber } from '../lib/format.js';
import { waterIntake } from '../lib/health.js';
import { BodyFields, HealthNote, UnitToggle, useBody } from './shared/body.jsx';

export default function WaterIntakeCalculator() {
  const body = useBody();
  const [minutes, setMinutes] = useState('0');
  const [hot, setHot] = useState(false);
  const minErr = numberError(minutes, { max: 600 });
  const mins = minErr ? 0 : parseNumber(minutes) ?? 0;
  const r = body.kg ? waterIntake({ kg: body.kg, exerciseMinutes: mins, hot }) : null;
  const main = (ml) => (body.metric ? `${formatNumber(ml / 1000, 1)} L` : `${formatNumber(ml / 29.5735, 0)} fl oz`);

  const copyText = r ? `Water a day: ${main(r.ml)} (about ${r.glasses} glasses of 250 ml)` : '';

  return (
    <>
      <UnitToggle units={body.units} setUnits={body.setUnits} />
      <div className="form-grid">
        <BodyFields body={body} fields={['weight']} />
        <NumberField label="Exercise today" value={minutes} onChange={setMinutes} error={minErr} suffix="min" />
      </div>
      <Chips label="Exercise minutes" options={[0, 30, 60, 90]} value={minutes} onChange={setMinutes} format={(o) => (o ? `${o} min` : 'None')} />
      <Checkbox label="It's hot or humid where I am" checked={hot} onChange={setHot} />
      <div style={{ marginTop: 16 }}>
        <ResultPanel empty="Enter your weight to see how much water to drink.">
          {r && (
            <>
              <BigResult label="Water to drink today" value={main(r.ml)} sub={`About ${r.glasses} glasses (250 ml / 8 oz each)`} />
              <div className="glasses" aria-hidden="true">
                {Array.from({ length: Math.min(r.glasses, 20) }, (_, i) => (
                  <span key={i} />
                ))}
              </div>
              <ResultRows
                rows={[
                  ['For your body weight', main(r.base)],
                  r.exercise > 0 && ['For exercise', `+ ${main(r.exercise)}`],
                  r.heat > 0 && ['For hot weather', `+ ${main(r.heat)}`],
                ]}
              />
              <p className="muted small">Tea, coffee, milk and watery foods like fruit and soup count too. Pale yellow pee is a good sign you are drinking enough.</p>
            </>
          )}
        </ResultPanel>
      </div>
      <HealthNote />
      <ToolActions
        onReset={() => {
          body.reset();
          setMinutes('0');
          setHot(false);
        }}
        copyText={copyText}
      />
    </>
  );
}
