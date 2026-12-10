import { BigResult, Chips, ResultPanel, ResultRows, SelectField, ToolActions } from '../components/ui.jsx';
import { formatNumber } from '../lib/format.js';
import { PROTEIN_GOALS, proteinNeeds } from '../lib/health.js';
import { useStoredState } from '../lib/storage.js';
import { BodyFields, HealthNote, UnitToggle, useBody } from './shared/body.jsx';

// Rough protein per typical serving, to make the number feel real.
const FOODS = [
  ['Chicken breast, 100 g (3.5 oz)', 31],
  ['Greek yogurt, 1 cup', 20],
  ['Lentils or beans, 1 cup cooked', 18],
  ['Tofu, 100 g (3.5 oz)', 13],
  ['Eggs, 2 large', 12],
  ['Milk, 1 glass (250 ml)', 8],
];

export default function ProteinCalculator() {
  const body = useBody();
  const [goal, setGoal] = useStoredState('protein-goal', 'active');
  const [meals, setMeals] = useStoredState('protein-meals', '3');
  const r = body.kg ? proteinNeeds(body.kg, goal, Number(meals)) : null;

  const copyText = r ? `Protein: ${r.min}–${r.max} g a day (about ${r.target} g)\nPer meal (${meals} meals): ${r.perMealMin}–${r.perMealMax} g` : '';

  return (
    <>
      <UnitToggle units={body.units} setUnits={body.setUnits} />
      <div className="form-grid">
        <BodyFields body={body} fields={['weight']} />
        <SelectField label="Your goal" value={goal} onChange={setGoal} options={PROTEIN_GOALS} />
      </div>
      <Chips label="Meals a day" options={[2, 3, 4, 5]} value={meals} onChange={setMeals} format={(o) => `${o} meals`} />
      <div style={{ marginTop: 16 }}>
        <ResultPanel empty="Enter your weight to see how much protein you need.">
          {r && (
            <>
              <BigResult label="Protein per day" value={`${r.min}–${r.max} g`} sub={`Aim for about ${r.target} g. That is ${formatNumber(r.perKgMin, 1)}–${formatNumber(r.perKgMax, 1)} g per kg of body weight.`} />
              <ResultRows rows={[[`Per meal (${meals} meals)`, `${r.perMealMin}–${r.perMealMax} g`]]} />
              <h3 className="result__subhead">What that looks like</h3>
              <ResultRows rows={FOODS.map(([f, g]) => [f, `≈ ${g} g`])} />
            </>
          )}
        </ResultPanel>
      </div>
      <HealthNote />
      <ToolActions onReset={body.reset} copyText={copyText} />
    </>
  );
}
