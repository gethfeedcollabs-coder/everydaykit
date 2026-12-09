// Number, money and date formatting helpers, using the visitor's own locale.

export const CURRENCIES = [
  'USD', 'EUR', 'GBP', 'INR', 'JPY', 'CNY', 'CAD', 'AUD', 'NZD', 'CHF', 'SEK', 'NOK', 'DKK',
  'PLN', 'BRL', 'MXN', 'ZAR', 'SGD', 'HKD', 'AED', 'SAR', 'KRW', 'TRY', 'IDR', 'PHP', 'THB', 'MYR', 'NGN', 'KES', 'PKR', 'BDT', 'EGP',
];

export function formatMoney(value, currency = 'USD') {
  if (!Number.isFinite(value)) return '–';
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(value);
  } catch {
    return value.toFixed(2);
  }
}

export function formatNumber(value, maxDecimals = 2) {
  if (!Number.isFinite(value)) return '–';
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: maxDecimals }).format(value);
}

// "2026-12-09" → "Wednesday, 9 December 2026" (in the visitor's language)
export function formatDate(isoDate, opts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat(undefined, { ...opts, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)));
}

export const plural = (n, word, many = `${word}s`) => `${formatNumber(n, 0)} ${n === 1 ? word : many}`;

// Parse what someone typed into a number field. Empty → null, junk → NaN.
export function parseNumber(raw) {
  if (raw === '' || raw === null || raw === undefined) return null;
  const n = Number(String(raw).replace(',', '.'));
  return Number.isFinite(n) ? n : NaN;
}
