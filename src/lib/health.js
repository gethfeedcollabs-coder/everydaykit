// Pure maths for the Health & Fitness tools. Everything works in metric
// (kg, cm, ml) and the tools convert from pounds, feet and inches first.

export const KG_PER_LB = 0.45359237;
export const CM_PER_IN = 2.54;
export const ML_PER_FLOZ = 29.5735295625;

export const lbToKg = (lb) => lb * KG_PER_LB;
export const kgToLb = (kg) => kg / KG_PER_LB;
export const ftInToCm = (ft, inches = 0) => (ft * 12 + inches) * CM_PER_IN;

// ── Calories ───────────────────────────────────────────────
// Mifflin-St Jeor equation, the most widely recommended BMR formula.
export function bmr({ sex, kg, cm, age }) {
  return 10 * kg + 6.25 * cm - 5 * age + (sex === 'female' ? -161 : 5);
}

export const ACTIVITY_LEVELS = [
  { value: '1.2', label: 'Little or no exercise' },
  { value: '1.375', label: 'Light: exercise 1–3 days a week' },
  { value: '1.55', label: 'Moderate: exercise 3–5 days a week' },
  { value: '1.725', label: 'Very active: hard exercise 6–7 days a week' },
  { value: '1.9', label: 'Extra active: physical job plus training' },
];

// About 7,700 kcal of energy is stored in 1 kg of body fat.
export const KCAL_PER_KG = 7700;

export function calorieTargets({ sex, kg, cm, age, activity }) {
  const base = bmr({ sex, kg, cm, age });
  const maintain = base * activity;
  const minimum = sex === 'female' ? 1200 : 1500;
  const perDay = (kgPerWeek) => (kgPerWeek * KCAL_PER_KG) / 7;
  const goals = [
    { key: 'lose-1', label: 'Lose 1 kg (2.2 lb) a week', kcal: maintain - perDay(1) },
    { key: 'lose-0.5', label: 'Lose 0.5 kg (1.1 lb) a week', kcal: maintain - perDay(0.5) },
    { key: 'lose-0.25', label: 'Lose 0.25 kg (0.55 lb) a week', kcal: maintain - perDay(0.25) },
    { key: 'maintain', label: 'Stay at your weight', kcal: maintain },
    { key: 'gain-0.25', label: 'Gain 0.25 kg (0.55 lb) a week', kcal: maintain + perDay(0.25) },
    { key: 'gain-0.5', label: 'Gain 0.5 kg (1.1 lb) a week', kcal: maintain + perDay(0.5) },
  ].map((g) => ({ ...g, kcal: Math.round(g.kcal), belowMinimum: g.kcal < minimum }));
  return { bmr: Math.round(base), maintain: Math.round(maintain), minimum, goals };
}

// ── BMI ───────────────────────────────────────────────────
export const BMI_BANDS = [
  { max: 18.5, key: 'under', label: 'Underweight' },
  { max: 25, key: 'healthy', label: 'Healthy weight' },
  { max: 30, key: 'over', label: 'Overweight' },
  { max: Infinity, key: 'obese', label: 'Obesity' },
];

export function bmi(kg, cm) {
  const m = cm / 100;
  const value = kg / (m * m);
  const band = BMI_BANDS.find((b) => value < b.max);
  return {
    value,
    category: band.label,
    key: band.key,
    healthyMinKg: 18.5 * m * m,
    healthyMaxKg: 24.9 * m * m,
  };
}

// ── Protein ───────────────────────────────────────────────
// Grams of protein per kg of body weight per day, from common sports
// nutrition and dietary guidance.
export const PROTEIN_GOALS = [
  { value: 'general', label: 'General health (not very active)', min: 0.8, max: 1.0 },
  { value: 'active', label: 'Active (regular exercise)', min: 1.2, max: 1.6 },
  { value: 'lose', label: 'Losing weight (keep muscle)', min: 1.6, max: 2.2 },
  { value: 'muscle', label: 'Building muscle (strength training)', min: 1.6, max: 2.2 },
  { value: 'older', label: 'Over 65', min: 1.0, max: 1.2 },
];

export function proteinNeeds(kg, goalKey, meals = 3) {
  const goal = PROTEIN_GOALS.find((g) => g.value === goalKey) || PROTEIN_GOALS[0];
  const min = kg * goal.min;
  const max = kg * goal.max;
  return {
    min: Math.round(min),
    max: Math.round(max),
    target: Math.round((min + max) / 2),
    perMealMin: Math.round(min / meals),
    perMealMax: Math.round(max / meals),
    perKgMin: goal.min,
    perKgMax: goal.max,
  };
}

// ── Water ─────────────────────────────────────────────────
// About 33 ml per kg of body weight, plus roughly 350 ml for every
// 30 minutes of exercise and 500 ml extra in hot weather.
export function waterIntake({ kg, exerciseMinutes = 0, hot = false }) {
  const base = kg * 33;
  const exercise = (exerciseMinutes / 30) * 350;
  const heat = hot ? 500 : 0;
  const ml = Math.round((base + exercise + heat) / 50) * 50;
  return { ml, litres: ml / 1000, glasses: Math.round(ml / 250), flOz: Math.round(ml / ML_PER_FLOZ), base: Math.round(base), exercise: Math.round(exercise), heat };
}

// ── Weight loss journey ──────────────────────────────────
const DAY = 86400000;
const toDay = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / DAY;
const fromDay = (d) => new Date(d * DAY).toISOString().slice(0, 10);

// entries: [{ date: 'YYYY-MM-DD', weight }] in any unit; goal in the same unit.
export function journeyStats(entries, goal, startOverride = null) {
  const list = [...entries].filter((e) => e && e.date && Number.isFinite(e.weight)).sort((a, b) => a.date.localeCompare(b.date));
  if (!list.length) return null;
  const first = list[0];
  const latest = list[list.length - 1];
  const start = Number.isFinite(startOverride) ? startOverride : first.weight;
  const losing = Number.isFinite(goal) ? goal <= start : true;
  const changed = latest.weight - start; // negative = lost
  const hasGoal = Number.isFinite(goal);
  const total = hasGoal ? goal - start : null;
  const remaining = hasGoal ? goal - latest.weight : null;
  let percent = null;
  if (hasGoal) percent = total === 0 ? 100 : Math.max(0, Math.min(100, (changed / total) * 100));
  const reached = hasGoal && (losing ? latest.weight <= goal : latest.weight >= goal);

  // Trend: least-squares line through the entries, in units per week.
  let perWeek = null;
  const span = toDay(latest.date) - toDay(first.date);
  if (list.length >= 2 && span >= 1) {
    const xs = list.map((e) => toDay(e.date));
    const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
    const my = list.reduce((a, e) => a + e.weight, 0) / list.length;
    let num = 0;
    let den = 0;
    xs.forEach((x, i) => {
      num += (x - mx) * (list[i].weight - my);
      den += (x - mx) ** 2;
    });
    perWeek = den ? (num / den) * 7 : 0;
  }

  let projectedDate = null;
  if (hasGoal && !reached && perWeek && Math.sign(perWeek) === Math.sign(goal - latest.weight)) {
    const days = Math.ceil((remaining / perWeek) * 7);
    if (days > 0 && days < 3650) projectedDate = fromDay(toDay(latest.date) + days);
  }

  return { entries: list, start, latest: latest.weight, latestDate: latest.date, changed, remaining, percent, reached, perWeek, projectedDate, days: span };
}
