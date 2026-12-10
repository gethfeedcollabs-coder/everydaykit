import { BigResult, ResultPanel, ResultRows, ToolActions } from '../components/ui.jsx';
import { formatNumber } from '../lib/format.js';
import { bmi, kgToLb } from '../lib/health.js';
import { BodyFields, HealthNote, UnitToggle, useBody } from './shared/body.jsx';

const BADGE = { under: 'badge--warn', healthy: 'badge--ok', over: 'badge--warn', obese: 'badge--danger' };

export default function BmiCalculator() {
  const body = useBody();
  const r = body.kg && body.cm ? bmi(body.kg, body.cm) : null;
  const w = (kg) => (body.metric ? `${formatNumber(kg, 1)} kg` : `${formatNumber(kgToLb(kg), 0)} lb`);
  // Marker position on the 15–40 scale.
  const pos = r ? Math.max(0, Math.min(100, ((r.value - 15) / 25) * 100)) : 0;

  const copyText = r ? `BMI: ${formatNumber(r.value, 1)} (${r.category})\nHealthy weight for your height: ${w(r.healthyMinKg)} – ${w(r.healthyMaxKg)}` : '';

  return (
    <>
      <UnitToggle units={body.units} setUnits={body.setUnits} />
      <div className="form-grid">
        <BodyFields body={body} fields={['height', 'weight']} />
      </div>
      <ResultPanel empty="Enter your height and weight to see your BMI.">
        {r && (
          <>
            <BigResult label="Your BMI" value={formatNumber(r.value, 1)} sub={<span className={`badge ${BADGE[r.key]}`}>{r.category}</span>} />
            <div className="bmi-scale" aria-hidden="true">
              <div className="bmi-scale__bar">
                <span style={{ flex: 3.5 }} />
                <span style={{ flex: 6.5 }} />
                <span style={{ flex: 5 }} />
                <span style={{ flex: 10 }} />
                <i style={{ left: `${pos}%` }} />
              </div>
              <div className="bmi-scale__labels">
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
              </div>
            </div>
            <ResultRows rows={[['Healthy weight for your height', `${w(r.healthyMinKg)} – ${w(r.healthyMaxKg)}`]]} />
          </>
        )}
      </ResultPanel>
      <HealthNote />
      <ToolActions onReset={body.reset} copyText={copyText} />
    </>
  );
}
