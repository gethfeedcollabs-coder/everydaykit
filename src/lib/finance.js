// Pure maths for loans, mortgages, savings and percentages.

// Monthly payment for a loan (the "EMI" in India). rate = yearly %, months = term.
export function loanPayment(principal, ratePct, months) {
  const r = ratePct / 100 / 12;
  if (months <= 0) return NaN;
  if (r === 0) return principal / months;
  const f = (1 + r) ** months;
  return (principal * r * f) / (f - 1);
}

// Full loan summary with a year-by-year schedule.
export function loanSchedule(principal, ratePct, months, extraMonthly = 0) {
  const r = ratePct / 100 / 12;
  const payment = loanPayment(principal, ratePct, months);
  let balance = principal;
  let totalInterest = 0;
  let paidMonths = 0;
  const years = [];
  let yr = { year: 1, principal: 0, interest: 0, balance: principal };
  for (let m = 1; m <= months && balance > 0.005; m += 1) {
    const interest = balance * r;
    let toPrincipal = payment - interest + extraMonthly;
    if (toPrincipal > balance) toPrincipal = balance;
    balance -= toPrincipal;
    totalInterest += interest;
    paidMonths = m;
    yr.principal += toPrincipal;
    yr.interest += interest;
    yr.balance = Math.max(balance, 0);
    if (m % 12 === 0 || balance <= 0.005) {
      years.push(yr);
      yr = { year: years.length + 1, principal: 0, interest: 0, balance: Math.max(balance, 0) };
    }
  }
  return { payment, totalInterest, totalPaid: principal + totalInterest, months: paidMonths, years };
}

// Savings with compound interest and a regular deposit at the end of each month.
// compounding = times per year (1, 4, 12, 365).
export function compoundGrowth({ start, monthly = 0, ratePct, years, compounding = 12 }) {
  const months = Math.round(years * 12);
  // Effective monthly rate for the chosen compounding.
  const rm = (1 + ratePct / 100 / compounding) ** (compounding / 12) - 1;
  let balance = start;
  let deposits = start;
  const rows = [];
  for (let m = 1; m <= months; m += 1) {
    balance = balance * (1 + rm) + monthly;
    deposits += monthly;
    if (m % 12 === 0 || m === months) rows.push({ year: Math.ceil(m / 12), balance, deposits, interest: balance - deposits });
  }
  if (months === 0) rows.push({ year: 0, balance, deposits, interest: 0 });
  return { balance, deposits, interest: balance - deposits, rows };
}

// Percentages
export const percentOf = (p, x) => (p / 100) * x;
export const whatPercent = (part, whole) => (whole === 0 ? NaN : (part / whole) * 100);
export const percentChange = (from, to) => (from === 0 ? NaN : ((to - from) / Math.abs(from)) * 100);
export const addPercent = (x, p) => x * (1 + p / 100);
