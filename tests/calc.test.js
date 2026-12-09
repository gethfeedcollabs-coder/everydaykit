import { describe, expect, it } from 'vitest';
import * as c from '../src/lib/calc.js';

const close = (a, b, digits = 6) => expect(a).toBeCloseTo(b, digits);

describe('Discount Calculator', () => {
  it('20% off 50 is 40', () => {
    const r = c.discount(50, 20);
    close(r.finalPrice, 40);
    close(r.saved, 10);
    close(r.effectivePercent, 20);
  });
  it('stacks discounts: 20% then 10% off 100 = 72 (28% total)', () => {
    const r = c.discount(100, 20, 10);
    close(r.finalPrice, 72);
    close(r.effectivePercent, 28);
  });
  it('100% off is free, 0% off is full price', () => {
    close(c.discount(80, 100).finalPrice, 0);
    close(c.discount(80, 0).finalPrice, 80);
  });
});

describe('Unit Price Comparison', () => {
  it('500 g for 2.00 vs 1 kg for 3.50 – the 1 kg pack wins', () => {
    const r = c.compareUnitPrices([
      { price: 2, quantity: 500, unit: 'g' },
      { price: 3.5, quantity: 1, unit: 'kg' },
    ]);
    close(r.results[0].unitPrice, 4);
    close(r.results[1].unitPrice, 3.5);
    expect(r.best).toBe(1);
    close(r.results[0].moreThanBest, (4 - 3.5) / 3.5 * 100);
  });
  it('converts pounds and ounces', () => {
    const r = c.compareUnitPrices([
      { price: 4.54, quantity: 1, unit: 'lb' }, // 4.54 per 453.6 g ≈ 10.009 per kg
      { price: 10, quantity: 1, unit: 'kg' },
    ]);
    close(r.results[0].unitPrice, 4.54 / 0.45359237, 6);
    expect(r.best).toBe(1);
  });
  it('litres vs fl oz', () => {
    const r = c.compareUnitPrices([
      { price: 1, quantity: 1, unit: 'l' },
      { price: 1, quantity: 33.814, unit: 'floz' },
    ]);
    close(r.results[1].unitPrice, 1, 3);
  });
  it('refuses to compare weight with volume', () => {
    expect(c.compareUnitPrices([{ price: 1, quantity: 1, unit: 'kg' }, { price: 1, quantity: 1, unit: 'l' }]).error).toBe('mixed');
  });
  it('reports a tie with best = -1', () => {
    expect(c.compareUnitPrices([{ price: 2, quantity: 2, unit: 'item' }, { price: 1, quantity: 1, unit: 'item' }]).best).toBe(-1);
  });
});

describe('Tip Calculator', () => {
  it('15% on 80 split 2 ways', () => {
    const r = c.tip(80, 15, 2);
    close(r.tip, 12);
    close(r.total, 92);
    close(r.perPerson, 46);
  });
  it('rounds each share up to a whole amount', () => {
    const r = c.tip(47.5, 18, 3); // 56.05 total, 18.6833 each
    close(r.perPerson, 18.683333, 5);
    const up = c.tip(47.5, 18, 3, true);
    expect(up.perPerson).toBe(19);
    close(up.total, 57);
    close(up.tip, 9.5);
    close(up.effectivePercent, 20);
  });
  it('does not round 25.00 up to 26 because of floating point', () => {
    expect(c.tip(100, 0, 4, true).perPerson).toBe(25);
  });
});

describe('Bill Splitter', () => {
  it('splits proportionally with shared items, tax and tip', () => {
    const r = c.splitBill([{ name: 'A', amount: 30 }, { name: 'B', amount: 10 }], 20, 10, 15);
    close(r.subtotal, 60);
    close(r.total, 75);
    close(r.shares[0].base, 40);
    close(r.shares[0].total, 50);
    close(r.shares[1].total, 25);
    close(r.shares.reduce((s, p) => s + p.total, 0), r.total);
  });
  it('even split when everything is shared', () => {
    const r = c.splitBill([{ name: 'A', amount: 0 }, { name: 'B', amount: 0 }, { name: 'C', amount: 0 }], 90);
    r.shares.forEach((s) => close(s.total, 30));
  });
});

describe('Electricity Cost Calculator', () => {
  it('2000 W for 3 h at 0.30/kWh', () => {
    const r = c.electricityCost(2000, 3, 0.3);
    close(r.kwhPerDay, 6);
    close(r.costPerDay, 1.8);
    close(r.costPerMonth, 54);
    close(r.costPerYear, 657);
  });
  it('multiplies by quantity', () => {
    close(c.electricityCost(10, 5, 0.2, 4).kwhPerDay, 0.2);
  });
});

describe('Paint Calculator', () => {
  it('4 × 3 m room, 2.5 m high, 1 door, 1 window, 2 coats, 10 m²/l', () => {
    const r = c.paintNeeded({ length: 4, width: 3, height: 2.5, doors: 1, windows: 1, coats: 2, coverage: 10 });
    close(r.wallArea, 35);
    close(r.paintableArea, 35 - 3.4);
    close(r.paint, 6.32);
  });
  it('includes the ceiling and works in feet', () => {
    const r = c.paintNeeded({ length: 12, width: 10, height: 8, doors: 1, windows: 2, coats: 2, coverage: 350, includeCeiling: true, system: 'imperial' });
    close(r.paintableArea, 352 - 21 - 30 + 120);
    close(r.paint, (421 * 2) / 350);
  });
  it('never returns negative area', () => {
    expect(c.paintNeeded({ length: 1, width: 1, height: 1, doors: 5, coats: 1, coverage: 10 }).paintableArea).toBe(0);
  });
});

describe('Dates', () => {
  it('rejects impossible dates', () => {
    expect(c.parseISODate('2025-02-29')).toBeNull();
    expect(c.parseISODate('2024-02-29')).not.toBeNull();
    expect(c.parseISODate('')).toBeNull();
  });
  it('adds months with clamping', () => {
    expect(c.toISODate(c.addMonths(c.parseISODate('2025-01-31'), 1))).toBe('2025-02-28');
    expect(c.toISODate(c.addMonths(c.parseISODate('2024-01-31'), 1))).toBe('2024-02-29');
    expect(c.toISODate(c.addMonths(c.parseISODate('2024-11-15'), 3))).toBe('2025-02-15');
  });
});

describe('Age Calculator', () => {
  it('simple age', () => {
    const r = c.age('1990-05-15', '2026-12-09');
    expect([r.years, r.months, r.days]).toEqual([36, 6, 24]);
    expect(r.nextBirthday).toBe('2027-05-15');
    expect(r.turning).toBe(37);
    expect(r.daysToBirthday).toBe(157);
    expect(r.bornWeekday).toBe(2); // Tuesday
  });
  it('birthday today', () => {
    const r = c.age('2000-12-09', '2026-12-09');
    expect([r.years, r.months, r.days]).toEqual([26, 0, 0]);
    expect(r.daysToBirthday).toBe(0);
    expect(r.turning).toBe(26);
  });
  it('day before birthday', () => {
    const r = c.age('2000-12-10', '2026-12-09');
    expect([r.years, r.months, r.days]).toEqual([25, 11, 29]);
    expect(r.daysToBirthday).toBe(1);
  });
  it('31 Jan to 1 Mar is 1 month 1 day', () => {
    const r = c.age('2025-01-31', '2025-03-01');
    expect([r.years, r.months, r.days]).toEqual([0, 1, 1]);
    expect(r.totalDays).toBe(29);
  });
  it('leap-day birthday', () => {
    const r = c.age('2000-02-29', '2025-02-28');
    expect([r.years, r.months, r.days]).toEqual([25, 0, 0]);
    expect(c.age('2000-02-29', '2025-03-01').nextBirthday).toBe('2026-02-28');
    expect(c.age('2000-02-29', '2027-06-01').nextBirthday).toBe('2028-02-29');
  });
  it('rejects a future birth date', () => {
    expect(c.age('2030-01-01', '2026-01-01').error).toBe('future');
  });
});

describe('Date Difference Calculator', () => {
  it('a normal year', () => {
    const r = c.dateDifference('2025-01-01', '2026-01-01');
    expect(r.days).toBe(365);
    expect([r.years, r.months, r.monthDays]).toEqual([1, 0, 0]);
    expect(r.weekdays).toBe(261);
  });
  it('Mon–Fri week, with and without end date', () => {
    const r = c.dateDifference('2026-12-07', '2026-12-11'); // Mon → Fri
    expect(r.days).toBe(4);
    expect(r.weekdays).toBe(4);
    const inc = c.dateDifference('2026-12-07', '2026-12-11', true);
    expect(inc.days).toBe(5);
    expect(inc.weekdays).toBe(5);
  });
  it('a weekend only', () => {
    const r = c.dateDifference('2026-12-12', '2026-12-13', true);
    expect(r.days).toBe(2);
    expect(r.weekdays).toBe(0);
  });
  it('swaps reversed dates', () => {
    const r = c.dateDifference('2026-12-31', '2026-12-01');
    expect(r.swapped).toBe(true);
    expect(r.days).toBe(30);
  });
  it('same day', () => {
    expect(c.dateDifference('2026-12-09', '2026-12-09').days).toBe(0);
    expect(c.dateDifference('2026-12-09', '2026-12-09', true).days).toBe(1);
  });
  it('crosses a leap day', () => {
    expect(c.dateDifference('2028-02-01', '2028-03-01').days).toBe(29);
  });
  it('weekdays agree with a slow day-by-day count', () => {
    const start = c.parseISODate('2026-01-01');
    for (let len = 0; len < 40; len += 1) {
      const end = c.addDays(start, len);
      let slow = 0;
      for (let i = 0; i <= len; i += 1) {
        const d = c.addDays(start, i).getUTCDay();
        if (d !== 0 && d !== 6) slow += 1;
      }
      expect(c.countWeekdays(start, end)).toBe(slow);
    }
  });
});

describe('Countdown', () => {
  it('splits a duration', () => {
    expect(c.splitDuration((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000)).toEqual({ past: false, days: 2, hours: 3, minutes: 4, seconds: 5 });
    expect(c.splitDuration(-61000)).toEqual({ past: true, days: 0, hours: 0, minutes: 1, seconds: 1 });
  });
});

describe('Return Deadline Calculator', () => {
  it('30 days from 1 June is 1 July', () => {
    const r = c.returnDeadline('2026-06-01', 30, '2026-06-20');
    expect(r.deadline).toBe('2026-07-01');
    expect(r.daysLeft).toBe(11);
    expect(r.status).toBe('open');
  });
  it('status today / soon / closed', () => {
    expect(c.returnDeadline('2026-12-01', 8, '2026-12-09').status).toBe('today');
    expect(c.returnDeadline('2026-12-01', 10, '2026-12-09').status).toBe('soon');
    expect(c.returnDeadline('2026-11-01', 14, '2026-12-09').status).toBe('closed');
  });
  it('makes a valid calendar file', () => {
    const ics = c.makeICS({ title: 'Return: shoes, size 9', dateISO: '2026-12-31' });
    expect(ics).toContain('DTSTART;VALUE=DATE:20261231');
    expect(ics).toContain('DTEND;VALUE=DATE:20270101');
    expect(ics).toContain('SUMMARY:Return: shoes\\, size 9');
    expect(ics).toContain('TRIGGER:-P2D');
  });
});

describe('Expiry Date Tracker', () => {
  it('statuses', () => {
    expect(c.expiryStatus('2026-12-08', '2026-12-09')).toEqual({ status: 'expired', daysLeft: -1 });
    expect(c.expiryStatus('2026-12-09', '2026-12-09').status).toBe('soon');
    expect(c.expiryStatus('2026-12-16', '2026-12-09').status).toBe('soon');
    expect(c.expiryStatus('2026-12-17', '2026-12-09').status).toBe('ok');
  });
});

describe('Working Hours Calculator', () => {
  it('normal day with break', () => {
    expect(c.shiftMinutes('09:00', '17:30', 30)).toBe(480);
  });
  it('overnight shift', () => {
    expect(c.shiftMinutes('22:00', '06:00', 0)).toBe(480);
  });
  it('invalid times', () => {
    expect(c.shiftMinutes('25:00', '06:00')).toBeNull();
    expect(c.shiftMinutes('', '06:00')).toBeNull();
  });
  it('formats hours', () => {
    expect(c.formatHM(465)).toBe('7h 45m');
    expect(c.formatHM(60)).toBe('1h 00m');
  });
});

describe('Trip Budget Calculator', () => {
  it('adds everything up', () => {
    const r = c.tripBudget({ travellers: 2, nights: 3, transport: 400, accommodationPerNight: 100, foodPerPersonPerDay: 30, localPerPersonPerDay: 10, activities: 120, other: 0, bufferPercent: 10 });
    expect(r.days).toBe(4);
    expect(r.lines.food).toBe(240);
    expect(r.lines.local).toBe(80);
    expect(r.subtotal).toBe(1140);
    close(r.total, 1254);
    close(r.perPerson, 627);
    close(r.perDay, 313.5);
  });
});

describe('Image helpers', () => {
  it('keeps aspect ratio when resizing', () => {
    expect(c.fitWithin(4000, 3000, 1600)).toEqual({ width: 1600, height: 1200 });
    expect(c.fitWithin(800, 600, 1600)).toEqual({ width: 800, height: 600 });
    expect(c.fitWithin(800, 600, 0)).toEqual({ width: 800, height: 600 });
  });
  it('formats bytes', () => {
    expect(c.formatBytes(500)).toBe('500 B');
    expect(c.formatBytes(2048)).toBe('2.0 KB');
    expect(c.formatBytes(3 * 1024 * 1024)).toBe('3.00 MB');
  });
});
