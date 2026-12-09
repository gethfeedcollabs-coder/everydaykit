import { useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { BigResult, Chips, DateField, NumberField, ResultPanel, ResultRows, TextField, ToolActions, numberError } from '../components/ui.jsx';
import { makeICS, returnDeadline, todayISO } from '../lib/calc.js';
import { formatDate, parseNumber, plural } from '../lib/format.js';
import { useStoredState } from '../lib/storage.js';

const STATUS = {
  open: { cls: 'badge--ok', text: 'Return window open' },
  soon: { cls: 'badge--warn', text: 'Ending soon' },
  today: { cls: 'badge--warn', text: 'Last day is today' },
  closed: { cls: 'badge--danger', text: 'Return window closed' },
};

export default function ReturnDeadlineCalculator() {
  const [windowDays, setWindowDays] = useStoredState('return-window', '30');
  const [item, setItem] = useState('');
  const [date, setDate] = useState(todayISO);
  const winError = numberError(windowDays, { min: 1, max: 3650, integer: true, required: true });
  const r = date && !winError ? returnDeadline(date, parseNumber(windowDays), todayISO()) : null;
  const ok = r && !r.error;
  const label = item.trim() || 'my purchase';

  const downloadICS = () => {
    const ics = makeICS({
      title: `Last day to return ${label}`,
      dateISO: r.deadline,
      description: `Bought or delivered on ${date}. ${windowDays}-day return window. Created with EverydayKit.`,
    });
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'return-deadline.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copyText = ok ? `Last day to return ${label}: ${formatDate(r.deadline)}` : '';
  const left = ok ? (r.daysLeft > 0 ? `${plural(r.daysLeft, 'day')} left` : r.daysLeft === 0 ? 'Today is the last day' : `Ended ${plural(-r.daysLeft, 'day')} ago`) : '';

  return (
    <>
      <div className="form-grid">
        <TextField label="Item (optional)" value={item} onChange={setItem} placeholder="e.g. Running shoes" maxLength={60} />
        <DateField label="Purchase or delivery date" value={date} onChange={setDate} />
        <NumberField label="Return window" value={windowDays} onChange={setWindowDays} error={winError} suffix="days" />
      </div>
      <Chips label="Common return windows" options={[14, 30, 60, 90, 365]} value={windowDays} onChange={setWindowDays} format={(o) => `${o} days`} />

      <ResultPanel empty="Enter the purchase date and return window.">
        {ok && (
          <>
            <span className={`badge ${STATUS[r.status].cls}`} style={{ marginBottom: 10 }}>
              {STATUS[r.status].text}
            </span>
            <BigResult label="Last day to return" value={formatDate(r.deadline, { day: 'numeric', month: 'long', year: 'numeric' })} sub={left} />
            <ResultRows rows={[['Weekday', formatDate(r.deadline, { weekday: 'long' })], ['Window', `${windowDays} days from ${formatDate(date, { day: 'numeric', month: 'short', year: 'numeric' })}`]]} />
          </>
        )}
      </ResultPanel>
      <ToolActions
        onReset={() => {
          setItem('');
          setDate(todayISO());
          setWindowDays('30');
        }}
        copyText={copyText}
      >
        <button type="button" className="btn btn--ghost" onClick={downloadICS} disabled={!ok || r.status === 'closed'}>
          <CalendarPlus size={16} aria-hidden="true" /> Add to calendar
        </button>
      </ToolActions>
    </>
  );
}
