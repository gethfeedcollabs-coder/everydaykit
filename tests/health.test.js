import { describe, expect, it } from 'vitest';
import * as h from '../src/lib/health.js';

describe('Unit conversion', () => {
  it('converts pounds and feet', () => {
    expect(h.lbToKg(154)).toBeCloseTo(69.85, 2);
    expect(h.ftInToCm(5, 9)).toBeCloseTo(175.26, 2);
    expect(h.kgToLb(h.lbToKg(180))).toBeCloseTo(180, 6);
  });
});

describe('Calorie Calculator', () => {
  it('BMR matches Mifflin-St Jeor', () => {
    // 10*70 + 6.25*175 - 5*30 + 5 = 1648.75
    expect(h.bmr({ sex: 'male', kg: 70, cm: 175, age: 30 })).toBeCloseTo(1648.75, 6);
    // 10*60 + 6.25*165 - 5*30 - 161 = 1320.25
    expect(h.bmr({ sex: 'female', kg: 60, cm: 165, age: 30 })).toBeCloseTo(1320.25, 6);
  });
  it('maintenance and deficits', () => {
    const r = h.calorieTargets({ sex: 'male', kg: 70, cm: 175, age: 30, activity: 1.55 });
    expect(r.maintain).toBe(Math.round(1648.75 * 1.55));
    const half = r.goals.find((g) => g.key === 'lose-0.5');
    expect(half.kcal).toBe(Math.round(1648.75 * 1.55 - 550));
    expect(half.belowMinimum).toBe(false);
  });
  it('flags targets below the safe minimum', () => {
    const r = h.calorieTargets({ sex: 'female', kg: 50, cm: 155, age: 60, activity: 1.2 });
    expect(r.goals.find((g) => g.key === 'lose-1').belowMinimum).toBe(true);
  });
});

describe('BMI Calculator', () => {
  it('70 kg at 1.75 m is 22.9, healthy', () => {
    const r = h.bmi(70, 175);
    expect(r.value).toBeCloseTo(22.857, 3);
    expect(r.key).toBe('healthy');
    expect(r.healthyMinKg).toBeCloseTo(56.66, 2);
    expect(r.healthyMaxKg).toBeCloseTo(76.26, 2);
  });
  it('category boundaries', () => {
    expect(h.bmi(56.6, 175).key).toBe('under'); // 18.48
    expect(h.bmi(76.6, 175).key).toBe('over'); // 25.01
    expect(h.bmi(92, 175).key).toBe('obese'); // 30.04
  });
});

describe('Protein Calculator', () => {
  it('active 70 kg needs 84–112 g, split over meals', () => {
    const r = h.proteinNeeds(70, 'active', 4);
    expect([r.min, r.max, r.target]).toEqual([84, 112, 98]);
    expect([r.perMealMin, r.perMealMax]).toEqual([21, 28]);
  });
  it('unknown goal falls back to general', () => {
    expect(h.proteinNeeds(50, 'nope').min).toBe(40);
  });
});

describe('Water Intake Calculator', () => {
  it('70 kg, no exercise ≈ 2.3 L', () => {
    const r = h.waterIntake({ kg: 70 });
    expect(r.ml).toBe(2300); // 2310 rounded to 50 ml
    expect(r.glasses).toBe(9);
  });
  it('adds exercise and heat', () => {
    const r = h.waterIntake({ kg: 70, exerciseMinutes: 60, hot: true });
    expect(r.ml).toBe(3500); // 2310 + 700 + 500 = 3510
  });
});

describe('Weight Loss Tracker', () => {
  const entries = [
    { date: '2026-01-15', weight: 88 },
    { date: '2026-01-01', weight: 90 },
    { date: '2026-01-29', weight: 86 },
  ];
  it('progress, weekly trend and projected date', () => {
    const r = h.journeyStats(entries, 80);
    expect(r.start).toBe(90);
    expect(r.latest).toBe(86);
    expect(r.changed).toBe(-4);
    expect(r.remaining).toBe(-6);
    expect(r.percent).toBeCloseTo(40, 6);
    expect(r.perWeek).toBeCloseTo(-1, 6);
    expect(r.projectedDate).toBe('2026-03-12'); // 6 weeks after 29 Jan
    expect(r.reached).toBe(false);
  });
  it('goal reached and no goal', () => {
    expect(h.journeyStats(entries, 87).reached).toBe(true);
    const r = h.journeyStats(entries, NaN);
    expect(r.percent).toBeNull();
    expect(r.projectedDate).toBeNull();
  });
  it('no projection when moving away from the goal', () => {
    const r = h.journeyStats([{ date: '2026-01-01', weight: 80 }, { date: '2026-01-08', weight: 81 }], 75);
    expect(r.projectedDate).toBeNull();
  });
  it('single entry and empty list', () => {
    expect(h.journeyStats([{ date: '2026-01-01', weight: 80 }], 75).perWeek).toBeNull();
    expect(h.journeyStats([], 75)).toBeNull();
  });
  it('weight gain goals work too', () => {
    const r = h.journeyStats([{ date: '2026-01-01', weight: 50 }, { date: '2026-01-15', weight: 51 }], 55);
    expect(r.percent).toBeCloseTo(20, 6);
    expect(r.perWeek).toBeCloseTo(0.5, 6);
    expect(r.projectedDate).toBe('2026-03-12');
  });
});
