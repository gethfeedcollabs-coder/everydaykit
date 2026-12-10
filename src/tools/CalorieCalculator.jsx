import { BigResult, ResultPanel, ResultRows, SelectField, ToolActions } from '../components/ui.jsx';
import { formatNumber } from '../lib/format.js';
import { ACTIVITY_LEVELS, calorieTargets } from '../lib/health.js';
import { useStoredState } from '../lib/storage.js';
import { BodyFields, HealthNote, UnitToggle, useBody } from './shared/body.jsx';

const kcal = (n) => `${formatNumber(n, 0)} kcal`;

export default function CalorieCalculator() {
  const body = useBody();
  const [activity, setActivity] = useStoredState('activity', '1.375');
  const ready = body.kg && body.cm && body.age;
  const r = ready ? calorieTargets({ sex: body.sex, kg: body.kg, cm: body.cm, age: body.age, activity: Number(activity) }) : null;

  const copyText = r ? [`Calories to stay at your weight: ${kcal(r.maintain)} a day`, ...r.goals.filter((g) => g.key !== 'maintain').map((g) => `${g.label}: ${kcal(g.kcal)} a day`)].join('\n') : '';

  return (
    <>
      <UnitToggle units={body.units} setUnits={body.setUnits} />
      <div className="form-grid">
        <BodyFields body={body} fields={['sex', 'age', 'height', 'weight']} />
      </div>
      <div className="form-grid">
        <SelectField label="How active are you?" value={activity} onChange={setActivity} options={ACTIVITY_LEVELS} />
      </div>
      <ResultPanel empty="Enter your age, height and weight to see your daily calories.">
        {r && (
          <>
            <BigResult label="Calories to stay at your weight" value={kcal(r.maintain)} sub={`Per day. Your body burns about ${kcal(r.bmr)} at complete rest.`} />
            <ResultRows
              rows={r.goals
                .filter((g) => g.key !== 'maintain')
                .map((g) => [g.label, g.belowMinimum ? <span key={g.key} className="badge badge--warn">{kcal(g.kcal)} · too low</span> : kcal(g.kcal)])}
            />
            {r.goals.some((g) => g.belowMinimum) && (
              <p className="muted small">Targets marked "too low" go under {kcal(r.minimum)} a day. Eating that little is hard to keep up and is best done with a doctor's advice. Choose a slower pace instead.</p>
            )}
          </>
        )}
      </ResultPanel>
      <HealthNote />
      <ToolActions onReset={body.reset} copyText={copyText} />
    </>
  );
}
