import { describe, expect, it } from 'vitest';
import * as f from '../src/lib/finance.js';
import { convertUnit } from '../src/lib/units.js';
import * as pw from '../src/lib/password.js';
import { formatClock } from '../src/lib/timefmt.js';
import { qrPayload } from '../src/tools/QrCodeGenerator.jsx';
import { convert } from '../src/tools/CurrencyConverter.jsx';

describe('Loan', () => {
  it('20,000 at 6.5% for 5 years ≈ 391.32 a month', () => {
    expect(f.loanPayment(20000, 6.5, 60)).toBeCloseTo(391.32, 2);
  });
  it('0% interest is a straight split', () => {
    expect(f.loanPayment(1200, 0, 12)).toBe(100);
  });
  it('schedule adds up and ends at zero', () => {
    const r = f.loanSchedule(20000, 6.5, 60);
    expect(r.years).toHaveLength(5);
    expect(r.years.at(-1).balance).toBeCloseTo(0, 2);
    expect(r.totalInterest).toBeCloseTo(391.32 * 60 - 20000, 0);
  });
  it('extra payments finish sooner with less interest', () => {
    const a = f.loanSchedule(300000, 5, 300);
    const b = f.loanSchedule(300000, 5, 300, 200);
    expect(b.months).toBeLessThan(300);
    expect(b.totalInterest).toBeLessThan(a.totalInterest);
  });
  it('mortgage 360,000 at 5% over 25 years ≈ 2,104.53', () => {
    expect(f.loanPayment(360000, 5, 300)).toBeCloseTo(2104.52, 2);
  });
});

describe('Compound interest', () => {
  it('10,000 at 5% yearly for 10 years = 16,288.95', () => {
    expect(f.compoundGrowth({ start: 10000, ratePct: 5, years: 10, compounding: 1 }).balance).toBeCloseTo(16288.95, 2);
  });
  it('monthly deposits with monthly compounding (FV of annuity)', () => {
    const r = f.compoundGrowth({ start: 0, monthly: 100, ratePct: 12, years: 1, compounding: 12 });
    expect(r.balance).toBeCloseTo(1268.25, 2);
    expect(r.deposits).toBe(1200);
  });
  it('rows per year', () => {
    expect(f.compoundGrowth({ start: 1000, ratePct: 7, years: 30 }).rows).toHaveLength(30);
  });
});

describe('Percentages', () => {
  it('basic forms', () => {
    expect(f.percentOf(20, 150)).toBe(30);
    expect(f.whatPercent(30, 150)).toBe(20);
    expect(f.percentChange(80, 100)).toBe(25);
    expect(f.percentChange(100, 80)).toBe(-20);
    expect(f.addPercent(50, 10)).toBeCloseTo(55, 10);
    expect(f.addPercent(50, -10)).toBe(45);
    expect(Number.isNaN(f.whatPercent(1, 0))).toBe(true);
  });
});

describe('Units', () => {
  it('converts common units', () => {
    expect(convertUnit('length', 10, 'cm', 'in')).toBeCloseTo(3.937, 3);
    expect(convertUnit('weight', 70, 'kg', 'lb')).toBeCloseTo(154.32, 2);
    expect(convertUnit('cooking', 1, 'cup', 'ml')).toBeCloseTo(236.59, 2);
    expect(convertUnit('cooking', 1, 'tbsp', 'tsp')).toBeCloseTo(3, 10);
    expect(convertUnit('temperature', 20, 'c', 'f')).toBeCloseTo(68, 10);
    expect(convertUnit('temperature', -40, 'f', 'c')).toBeCloseTo(-40, 10);
    expect(convertUnit('temperature', 0, 'c', 'k')).toBeCloseTo(273.15, 10);
    expect(convertUnit('area', 1, 'acre', 'ft2')).toBeCloseTo(43560, 3);
    expect(convertUnit('speed', 100, 'kmh', 'mph')).toBeCloseTo(62.14, 2);
  });
});

describe('Password', () => {
  it('right length, one of each chosen group', () => {
    for (let i = 0; i < 50; i += 1) {
      const p = pw.generatePassword(12, { lower: true, upper: true, digits: true, symbols: true });
      expect(p).toHaveLength(12);
      expect(/[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p) && /[^a-zA-Z0-9]/.test(p)).toBe(true);
    }
  });
  it('respects options', () => {
    const p = pw.generatePassword(30, { lower: false, upper: false, digits: true, symbols: false });
    expect(/^\d{30}$/.test(p)).toBe(true);
    const q = pw.generatePassword(200, { avoidSimilar: true });
    expect(/[Il1O0o]/.test(q)).toBe(false);
    expect(pw.generatePassword(10, { lower: false, upper: false, digits: false, symbols: false })).toBe('');
  });
  it('strength', () => {
    expect(pw.strengthLabel(pw.entropyBits(16, 86)).key).toBe('great');
    expect(pw.strengthLabel(pw.entropyBits(6, 26)).key).toBe('weak');
  });
});

describe('Clock, QR and currency helpers', () => {
  it('formats clock', () => {
    expect(formatClock(65000)).toBe('01:05');
    expect(formatClock(3723450, { hundredths: true })).toBe('1:02:03.45');
  });
  it('builds QR payloads', () => {
    expect(qrPayload('url', { url: 'everydaykit.xyz' })).toBe('https://everydaykit.xyz');
    expect(qrPayload('wifi', { ssid: 'Home;Net', pass: 'p:w', enc: 'WPA' })).toBe('WIFI:T:WPA;S:Home\\;Net;P:p\\:w;;');
    expect(qrPayload('phone', { phone: '+1 (416) 555-0123' })).toBe('tel:+14165550123');
  });
  it('cross-converts currencies through USD', () => {
    const rates = { USD: 1, CAD: 1.374, EUR: 0.92 };
    expect(convert(rates, 100, 'USD', 'CAD')).toBeCloseTo(137.4, 6);
    expect(convert(rates, 92, 'EUR', 'CAD')).toBeCloseTo(137.4, 6);
  });
});
