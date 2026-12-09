import { useState } from 'react';
import { BigResult, Checkbox, DateField, ResultPanel, ResultRows, ToolActions } from '../components/ui.jsx';
import { addDays, dateDifference, parseISODate, toISODate, todayISO } from '../lib/calc.js';
import { formatDate, formatNumber, plural } from '../lib/format.js';

export default function DateDifferenceCalculator() {
  const defaults = () => {
    const today = todayISO();
    return { start: today, end: toISODate(addDays(parseISODate(today), 30)), includeEnd: false };
  };
  const [v, setV] = useState(defaults);
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));

  const r = v.start && v.end ? dateDifference(v.start, v.end, v.includeEnd) : null;
  const ok = r && !r.error;
  const short = { day: 'numeric', month: 'short', year: 'numeric' };

  const ymd = ok ? [r.years && plural(r.years, 'year'), r.months && plural(r.months, 'month'), (r.monthDays || (!r.years && !r.months)) && plural(r.monthDays, 'day')].filter(Boolean).join(', ') : '';
  const copyText = ok
    ? `From ${formatDate(v.start, short)} to ${formatDate(v.end, short)}${v.includeEnd ? ' (end date included)' : ''}: ${plural(r.days, 'day')} (${ymd}), ${plural(r.weekdays, 'weekday')}`
    : '';

  return (
    <>
      <div className="form-grid form-grid--2">
        <DateField label="Start date" value={v.start} onChange={set('start')} error={r?.error ? 'Please enter valid dates.' : ''} />
        <DateField label="End date" value={v.end} onChange={set('end')} />
      </div>
      <Checkbox label="Include end date (count both days)" checked={v.includeEnd} onChange={set('includeEnd')} />

      <div style={{ marginTop: 16 }}>
        <ResultPanel empty="Choose two dates.">
          {ok && (
            <>
              {r.swapped && <p className="notice">The end date was before the start date, so we swapped them.</p>}
              <BigResult label="Difference" value={plural(r.days, 'day')} sub={ymd} />
              <ResultRows
                rows={[
                  ['Weeks', r.weeks ? `${plural(r.weeks, 'week')}${r.remDays ? `, ${plural(r.remDays, 'day')}` : ''}` : plural(r.remDays, 'day')],
                  ['Weekdays (Mon–Fri)', formatNumber(r.weekdays, 0)],
                  ['Weekend days', formatNumber(r.weekendDays, 0)],
                  ['Hours', formatNumber(r.hours, 0)],
                ]}
              />
            </>
          )}
        </ResultPanel>
      </div>
      <ToolActions onReset={() => setV(defaults())} copyText={copyText} />
    </>
  );
}
