import { useState } from 'react';
import { DateField, ResultPanel, ResultRows, ToolActions } from '../components/ui.jsx';
import { age, todayISO } from '../lib/calc.js';
import { formatDate, formatNumber, plural } from '../lib/format.js';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function AgeCalculator() {
  const defaults = () => ({ birth: '', on: todayISO() });
  const [v, setV] = useState(defaults);
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));

  const r = v.birth && v.on ? age(v.birth, v.on) : null;
  const error = r?.error === 'future' ? 'The date of birth is after the second date.' : r?.error === 'invalid' ? 'Please enter a valid date.' : '';
  const ok = r && !r.error;

  const ageText = ok ? `${plural(r.years, 'year')}, ${plural(r.months, 'month')} and ${plural(r.days, 'day')}` : '';
  const copyText = ok ? `Age: ${ageText} (born ${formatDate(v.birth)}, as of ${formatDate(v.on)})` : '';

  return (
    <>
      <div className="form-grid form-grid--2">
        <DateField label="Date of birth" value={v.birth} onChange={set('birth')} error={error} />
        <DateField label="Age on this date" value={v.on} onChange={set('on')} hint="Today, unless you change it." />
      </div>

      <ResultPanel empty="Enter a date of birth to see the exact age.">
        {ok && (
          <>
            <div className="big-result">
              <span className="big-result__label">Age</span>
              <span className="big-result__value">{plural(r.years, 'year')}</span>
              <span className="big-result__sub">
                {plural(r.months, 'month')} and {plural(r.days, 'day')}
              </span>
            </div>
            <div className="stat-grid">
              <div className="stat">
                <span className="stat__value">{formatNumber(r.totalMonths, 0)}</span>
                <span className="stat__label">months</span>
              </div>
              <div className="stat">
                <span className="stat__value">{formatNumber(r.totalWeeks, 0)}</span>
                <span className="stat__label">weeks</span>
              </div>
              <div className="stat">
                <span className="stat__value">{formatNumber(r.totalDays, 0)}</span>
                <span className="stat__label">days</span>
              </div>
            </div>
            <ResultRows
              rows={[
                ['Born on a', WEEKDAYS[r.bornWeekday]],
                [
                  'Next birthday',
                  r.daysToBirthday === 0 ? `Today! Turning ${r.turning} 🎉` : `${formatDate(r.nextBirthday, { day: 'numeric', month: 'short', year: 'numeric' })} · in ${plural(r.daysToBirthday, 'day')} (turning ${r.turning})`,
                ],
              ]}
            />
          </>
        )}
      </ResultPanel>
      <ToolActions onReset={() => setV(defaults())} copyText={copyText} />
    </>
  );
}
