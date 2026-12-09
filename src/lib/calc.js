// All the maths behind the tools. Kept separate from the screens so it can be
// tested automatically (see tests/calc.test.js). Every function is "pure":
// same input, same output, no side effects.

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

// ───────────── Shopping & Money ─────────────

/** Discount: price after one or two stacked percentage discounts. */
export function discount(price, percent, extraPercent = 0) {
  const afterFirst = price * (1 - percent / 100);
  const final = afterFirst * (1 - extraPercent / 100);
  const saved = price - final;
  return {
    finalPrice: final,
    saved,
    effectivePercent: price > 0 ? (saved / price) * 100 : 0,
  };
}

// Units: everything is converted to grams, millilitres or items.
export const UNITS = {
  g: { label: 'g', type: 'weight', factor: 1 },
  kg: { label: 'kg', type: 'weight', factor: 1000 },
  oz: { label: 'oz', type: 'weight', factor: 28.349523125 },
  lb: { label: 'lb', type: 'weight', factor: 453.59237 },
  ml: { label: 'ml', type: 'volume', factor: 1 },
  l: { label: 'l', type: 'volume', factor: 1000 },
  floz: { label: 'fl oz (US)', type: 'volume', factor: 29.5735295625 },
  item: { label: 'items', type: 'count', factor: 1 },
};

// How the unit price is shown for each type.
export const DISPLAY_UNIT = {
  weight: { label: 'per kg', base: 1000 },
  volume: { label: 'per litre', base: 1000 },
  count: { label: 'per item', base: 1 },
};

/**
 * Unit price comparison.
 * items: [{ price, quantity, unit }]
 * Returns per-item unit prices, the cheapest index and how much more each one costs.
 */
export function compareUnitPrices(items) {
  const types = new Set(items.map((i) => UNITS[i.unit].type));
  if (types.size > 1) return { error: 'mixed', results: [] };
  const type = [...types][0];
  const { base } = DISPLAY_UNIT[type];
  const results = items.map((i) => {
    const baseQty = i.quantity * UNITS[i.unit].factor; // in g / ml / items
    return { unitPrice: (i.price / baseQty) * base };
  });
  let best = 0;
  results.forEach((r, i) => {
    if (r.unitPrice < results[best].unitPrice) best = i;
  });
  const bestPrice = results[best].unitPrice;
  results.forEach((r) => {
    r.moreThanBest = bestPrice > 0 ? ((r.unitPrice - bestPrice) / bestPrice) * 100 : 0;
  });
  const allEqual = results.every((r) => Math.abs(r.unitPrice - bestPrice) < 1e-9);
  return { type, best: allEqual ? -1 : best, results };
}

/** Tip: total and per-person share, optionally rounding each share up. */
export function tip(bill, tipPercent, people = 1, roundUp = false) {
  const tipAmount = (bill * tipPercent) / 100;
  let total = bill + tipAmount;
  let perPerson = total / people;
  if (roundUp) {
    // Round to cents first so 25.000000001 does not become 26.
    perPerson = Math.ceil(round2(perPerson));
    total = perPerson * people;
  }
  const finalTip = total - bill;
  return {
    tip: finalTip,
    total,
    perPerson,
    tipPerPerson: finalTip / people,
    effectivePercent: bill > 0 ? (finalTip / bill) * 100 : 0,
  };
}

/**
 * Bill splitter. Each person pays for their own items plus an equal part of shared items,
 * and tax and tip are added in proportion to what they had.
 * people: [{ name, amount }]
 */
export function splitBill(people, shared = 0, taxPercent = 0, tipPercent = 0) {
  const n = people.length;
  const sharedEach = n ? shared / n : 0;
  const subtotal = people.reduce((s, p) => s + p.amount, 0) + shared;
  const multiplier = 1 + taxPercent / 100 + tipPercent / 100;
  const shares = people.map((p) => {
    const base = p.amount + sharedEach;
    return {
      name: p.name,
      base,
      tax: (base * taxPercent) / 100,
      tip: (base * tipPercent) / 100,
      total: base * multiplier,
    };
  });
  return {
    subtotal,
    tax: (subtotal * taxPercent) / 100,
    tip: (subtotal * tipPercent) / 100,
    total: subtotal * multiplier,
    shares,
  };
}

// ───────────── Home & Household ─────────────

/** Electricity cost of running an appliance. */
export function electricityCost(watts, hoursPerDay, pricePerKwh, quantity = 1) {
  const kwhPerDay = (watts * hoursPerDay * quantity) / 1000;
  const costPerDay = kwhPerDay * pricePerKwh;
  return {
    kwhPerDay,
    costPerDay,
    kwhPerMonth: kwhPerDay * 30,
    costPerMonth: costPerDay * 30,
    kwhPerYear: kwhPerDay * 365,
    costPerYear: costPerDay * 365,
  };
}

export const PAINT_DEFAULTS = {
  metric: { door: 1.9, window: 1.5, coverage: 10, unit: 'm', area: 'm²', paint: 'litres' },
  imperial: { door: 21, window: 15, coverage: 350, unit: 'ft', area: 'sq ft', paint: 'gallons' },
};

/** Paint needed for a rectangular room. */
export function paintNeeded({ length, width, height, doors = 0, windows = 0, coats = 2, coverage, includeCeiling = false, system = 'metric' }) {
  const d = PAINT_DEFAULTS[system];
  const wallArea = 2 * (length + width) * height;
  const openings = doors * d.door + windows * d.window;
  const walls = Math.max(0, wallArea - openings);
  const ceiling = includeCeiling ? length * width : 0;
  const area = walls + ceiling;
  const paint = (area * coats) / coverage;
  return { wallArea, openings, paintableArea: area, paint, paintWithExtra: paint * 1.1 };
}

// ───────────── Time & Dates ─────────────
// Dates are handled as "YYYY-MM-DD" strings and calculated in UTC,
// so daylight-saving changes never shift a day.

export const DAY_MS = 86400000;

export function parseISODate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return null;
  const [y, m, d] = s.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
  return date;
}

export const toISODate = (date) => date.toISOString().slice(0, 10);

/** Today's date in the visitor's own time zone, as YYYY-MM-DD. */
export function todayISO(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const daysInMonth = (y, m) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); // m is 0-based

/** Add months, keeping the day but clamping to the month's last day (31 Jan + 1 month = 28/29 Feb). */
export function addMonths(date, months) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + months;
  const targetY = y + Math.floor(m / 12);
  const targetM = ((m % 12) + 12) % 12;
  const day = Math.min(date.getUTCDate(), daysInMonth(targetY, targetM));
  return new Date(Date.UTC(targetY, targetM, day));
}

export const addDays = (date, days) => new Date(date.getTime() + days * DAY_MS);
export const diffDays = (a, b) => Math.round((b.getTime() - a.getTime()) / DAY_MS);

/** Years, months and days from a to b (a ≤ b). */
export function ymdBetween(a, b) {
  let months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth());
  if (addMonths(a, months) > b) months -= 1;
  const anchor = addMonths(a, months);
  return { years: Math.floor(months / 12), months: months % 12, days: diffDays(anchor, b), totalMonths: months };
}

/** Exact age on a given date. */
export function age(birthISO, onISO) {
  const birth = parseISODate(birthISO);
  const on = parseISODate(onISO);
  if (!birth || !on) return { error: 'invalid' };
  if (birth > on) return { error: 'future' };
  const { years, months, days, totalMonths } = ymdBetween(birth, on);
  const totalDays = diffDays(birth, on);

  // Next birthday (29 Feb birthdays are celebrated on 28 Feb in non-leap years).
  let nextYear = on.getUTCFullYear();
  let next = addMonths(birth, (nextYear - birth.getUTCFullYear()) * 12);
  if (next < on) {
    nextYear += 1;
    next = addMonths(birth, (nextYear - birth.getUTCFullYear()) * 12);
  }
  const daysToBirthday = diffDays(on, next);

  return {
    years,
    months,
    days,
    totalMonths,
    totalWeeks: Math.floor(totalDays / 7),
    totalDays,
    nextBirthday: toISODate(next),
    daysToBirthday,
    turning: nextYear - birth.getUTCFullYear(),
    bornWeekday: birth.getUTCDay(),
  };
}

/** Count Monday–Friday days from a to b inclusive. */
export function countWeekdays(a, b) {
  const total = diffDays(a, b) + 1;
  if (total <= 0) return 0;
  const fullWeeks = Math.floor(total / 7);
  let count = fullWeeks * 5;
  const startDay = a.getUTCDay();
  for (let i = 0; i < total % 7; i += 1) {
    const day = (startDay + i) % 7;
    if (day !== 0 && day !== 6) count += 1;
  }
  return count;
}

/** Difference between two dates. */
export function dateDifference(startISO, endISO, includeEnd = false) {
  let start = parseISODate(startISO);
  let end = parseISODate(endISO);
  if (!start || !end) return { error: 'invalid' };
  const swapped = start > end;
  if (swapped) [start, end] = [end, start];

  const effectiveEnd = includeEnd ? addDays(end, 1) : end;
  const days = diffDays(start, effectiveEnd);
  const ymd = ymdBetween(start, effectiveEnd);
  // Weekdays: count start..end, then drop the end day if it should not be included.
  let weekdays = countWeekdays(start, end);
  if (!includeEnd && days >= 0) {
    const endDay = end.getUTCDay();
    if (endDay !== 0 && endDay !== 6) weekdays -= 1;
  }
  return {
    swapped,
    days,
    weeks: Math.floor(days / 7),
    remDays: days % 7,
    years: ymd.years,
    months: ymd.months,
    monthDays: ymd.days, // leftover days after whole years and months
    weekdays: Math.max(0, weekdays),
    weekendDays: days - Math.max(0, weekdays),
    hours: days * 24,
  };
}

/** Breaks a number of milliseconds into days, hours, minutes and seconds. */
export function splitDuration(ms) {
  const past = ms < 0;
  let s = Math.floor(Math.abs(ms) / 1000);
  const days = Math.floor(s / 86400);
  s -= days * 86400;
  const hours = Math.floor(s / 3600);
  s -= hours * 3600;
  const minutes = Math.floor(s / 60);
  return { past, days, hours, minutes, seconds: s - minutes * 60 };
}

/** Last day to return an item: the window starts the day after purchase. */
export function returnDeadline(purchaseISO, windowDays, todayIso) {
  const purchase = parseISODate(purchaseISO);
  const today = parseISODate(todayIso);
  if (!purchase || !today) return { error: 'invalid' };
  const deadline = addDays(purchase, windowDays);
  const daysLeft = diffDays(today, deadline);
  let status = 'open';
  if (daysLeft < 0) status = 'closed';
  else if (daysLeft === 0) status = 'today';
  else if (daysLeft <= 3) status = 'soon';
  return { deadline: toISODate(deadline), daysLeft, status };
}

/** A small calendar file (.ics) for a reminder on a given date. */
export function makeICS({ title, dateISO, description = '', alarmDaysBefore = 2 }) {
  const d = dateISO.replace(/-/g, '');
  const next = toISODate(addDays(parseISODate(dateISO), 1)).replace(/-/g, '');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const esc = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//EverydayKit//Return Deadline//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${d}-${Math.random().toString(36).slice(2)}@everydaykit`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${d}`,
    `DTEND;VALUE=DATE:${next}`,
    `SUMMARY:${esc(title)}`,
    `DESCRIPTION:${esc(description)}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(title)}`,
    `TRIGGER:-P${alarmDaysBefore}D`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

/** Expiry status for a tracked item. */
export function expiryStatus(expiryISO, todayIso) {
  const exp = parseISODate(expiryISO);
  const today = parseISODate(todayIso);
  if (!exp || !today) return { status: 'invalid', daysLeft: NaN };
  const daysLeft = diffDays(today, exp);
  let status = 'ok';
  if (daysLeft < 0) status = 'expired';
  else if (daysLeft <= 7) status = 'soon';
  return { status, daysLeft };
}

// ───────────── Work ─────────────

/** "HH:MM" → minutes since midnight, or null. */
export function parseTime(t) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t || '');
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

/** Minutes worked in one shift. Overnight shifts (end before start) finish the next day. */
export function shiftMinutes(start, end, breakMinutes = 0) {
  const s = parseTime(start);
  const e = parseTime(end);
  if (s === null || e === null) return null;
  let span = e - s;
  if (span <= 0) span += 24 * 60;
  return Math.max(0, span - breakMinutes);
}

export const formatHM = (minutes) => `${Math.floor(minutes / 60)}h ${String(Math.round(minutes % 60)).padStart(2, '0')}m`;

// ───────────── Travel ─────────────

export function tripBudget({ travellers, nights, transport, accommodationPerNight, foodPerPersonPerDay, localPerPersonPerDay, activities, other, bufferPercent }) {
  const days = nights + 1;
  const food = foodPerPersonPerDay * travellers * days;
  const local = localPerPersonPerDay * travellers * days;
  const accommodation = accommodationPerNight * nights;
  const subtotal = transport + accommodation + food + local + activities + other;
  const buffer = (subtotal * bufferPercent) / 100;
  const total = subtotal + buffer;
  return {
    days,
    lines: { transport, accommodation, food, local, activities, other, buffer },
    subtotal,
    total,
    perPerson: travellers ? total / travellers : 0,
    perDay: total / days,
    perPersonPerDay: travellers ? total / travellers / days : 0,
  };
}

// ───────────── Images ─────────────

/** New width and height that fit within maxWidth, keeping the shape. */
export function fitWithin(width, height, maxWidth) {
  if (!maxWidth || width <= maxWidth) return { width, height };
  const scale = maxWidth / width;
  return { width: maxWidth, height: Math.max(1, Math.round(height * scale)) };
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return '–';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
