import { BigResult, CurrencySelect, NumberField, ResultPanel, ResultRows, ToolActions, numberError } from '../components/ui.jsx';
import { formatHM, parseTime, shiftMinutes } from '../lib/calc.js';
import { formatMoney, formatNumber, parseNumber } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const emptyWeek = () => DAYS.map(() => ({ start: '', end: '', break: '' }));

export default function WorkingHoursCalculator() {
  const [week, setWeek] = useStoredState('timesheet', emptyWeek());
  const [rate, setRate] = useStoredState('hourly-rate', '');
  const [currency, setCurrency] = useStoredState('currency', 'USD');

  const setDay = (i, key, value) => setWeek((w) => w.map((d, idx) => (idx === i ? { ...d, [key]: value } : d)));

  const rows = week.map((d) => {
    const touched = d.start || d.end;
    const breakErr = numberError(d.break, { integer: true, max: 1440 });
    if (!touched) return { minutes: 0, empty: true, error: breakErr };
    if (parseTime(d.start) === null || parseTime(d.end) === null) return { minutes: 0, error: 'Enter both times' };
    if (breakErr) return { minutes: 0, error: breakErr };
    const mins = shiftMinutes(d.start, d.end, parseNumber(d.break) ?? 0);
    return { minutes: mins, overnight: parseTime(d.end) <= parseTime(d.start) };
  });

  const total = rows.reduce((s, r) => s + r.minutes, 0);
  const daysWorked = rows.filter((r) => r.minutes > 0).length;
  const rateErr = numberError(rate);
  const hourly = parseNumber(rate);
  const pay = !rateErr && hourly ? (total / 60) * hourly : null;

  const copyText = total
    ? [...DAYS.map((d, i) => (rows[i].minutes ? `${d}: ${week[i].start}–${week[i].end} = ${formatHM(rows[i].minutes)}` : null)).filter(Boolean), `Total: ${formatHM(total)} (${formatNumber(total / 60)} hours)`, pay !== null ? `Pay: ${formatMoney(pay, currency)}` : null]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <>
      <div className="table-wrap">
        <table className="timesheet">
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">Start</th>
              <th scope="col">Finish</th>
              <th scope="col">Break (min)</th>
              <th scope="col">Hours</th>
            </tr>
          </thead>
          <tbody>
            {DAYS.map((day, i) => (
              <tr key={day} className={rows[i].error ? 'has-error' : ''}>
                <td>{day.slice(0, 3)}</td>
                <td data-label="Start">
                  <input type="time" className="input" value={week[i].start} aria-label={`${day} start time`} onChange={(e) => setDay(i, 'start', e.target.value)} />
                </td>
                <td data-label="Finish">
                  <input type="time" className="input" value={week[i].end} aria-label={`${day} finish time`} onChange={(e) => setDay(i, 'end', e.target.value)} />
                </td>
                <td data-label="Break (min)">
                  <input type="text" inputMode="numeric" className="input" value={week[i].break} placeholder="0" aria-label={`${day} break in minutes`} onChange={(e) => setDay(i, 'break', e.target.value)} />
                </td>
                <td>
                  {rows[i].error ? (
                    <span className="field__error">{rows[i].error}</span>
                  ) : rows[i].empty ? (
                    <span className="muted">–</span>
                  ) : (
                    <>
                      {formatHM(rows[i].minutes)}
                      {rows[i].overnight && <span className="muted" style={{ fontSize: '0.75rem' }}> (overnight)</span>}
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="toolbar">
        <NumberField label="Hourly rate (optional)" value={rate} onChange={setRate} error={rateErr} placeholder="e.g. 15" />
        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      <ResultPanel empty="Enter start and finish times for the days you worked.">
        {total > 0 && (
          <>
            <BigResult label="Total this week" value={formatHM(total)} sub={`${formatNumber(total / 60, 2)} decimal hours over ${daysWorked} ${daysWorked === 1 ? 'day' : 'days'}`} />
            <ResultRows
              rows={[
                ['Average per day worked', formatHM(total / daysWorked)],
                pay !== null && ['Pay before tax', formatMoney(pay, currency)],
              ]}
            />
          </>
        )}
      </ResultPanel>
      <ToolActions onReset={() => setWeek(emptyWeek())} copyText={copyText} confirmReset="Click again to clear the week" />
    </>
  );
}
