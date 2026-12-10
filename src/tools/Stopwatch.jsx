import { useEffect, useRef, useState } from 'react';
import { Flag, Pause, Play, RotateCcw } from 'lucide-react';
import { ToolActions } from '../components/ui.jsx';
import { formatClock } from '../lib/timefmt.js';

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(0); // ms banked while paused
  const [startedAt, setStartedAt] = useState(null);
  const [now, setNow] = useState(0);
  const [laps, setLaps] = useState([]);
  const raf = useRef(0);
  const running = startedAt !== null;
  const time = running ? elapsed + (now - startedAt) : elapsed;

  useEffect(() => {
    if (!running) return undefined;
    const tick = () => {
      setNow(Date.now());
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    const iv = setInterval(() => setNow(Date.now()), 250);
    return () => {
      cancelAnimationFrame(raf.current);
      clearInterval(iv);
    };
  }, [running]);

  const start = () => {
    const t = Date.now();
    setNow(t);
    setStartedAt(t);
  };
  const pause = () => {
    setElapsed(time);
    setStartedAt(null);
  };
  const reset = () => {
    setElapsed(0);
    setStartedAt(null);
    setLaps([]);
  };
  const lap = () => setLaps((l) => [...l, time]);

  const lapRows = laps.map((t, i) => ({ n: i + 1, split: t - (laps[i - 1] || 0), total: t }));
  const splits = lapRows.map((r) => r.split);
  const best = splits.length > 1 ? Math.min(...splits) : null;
  const worst = splits.length > 1 ? Math.max(...splits) : null;
  const copyText = [`Total: ${formatClock(time, { hundredths: true })}`, ...lapRows.map((r) => `Lap ${r.n}: ${formatClock(r.split, { hundredths: true })} (${formatClock(r.total, { hundredths: true })})`)].join('\n');

  return (
    <>
      <div className="clock-face clock-face--plain" role="timer" aria-live="off">
        <span className="clock-face__time">{formatClock(time, { hundredths: true })}</span>
      </div>
      <div className="clock-controls">
        {running ? (
          <>
            <button type="button" className="btn btn--primary btn--big" onClick={pause}>
              <Pause size={18} aria-hidden="true" /> Stop
            </button>
            <button type="button" className="btn btn--ghost btn--big" onClick={lap}>
              <Flag size={18} aria-hidden="true" /> Lap
            </button>
          </>
        ) : (
          <>
            <button type="button" className="btn btn--primary btn--big" onClick={start}>
              <Play size={18} aria-hidden="true" /> {time > 0 ? 'Resume' : 'Start'}
            </button>
            <button type="button" className="btn btn--ghost btn--big" onClick={reset} disabled={time === 0}>
              <RotateCcw size={18} aria-hidden="true" /> Reset
            </button>
          </>
        )}
      </div>
      {lapRows.length > 0 && (
        <div className="table-wrap" tabIndex={0}>
          <table className="data-table">
            <caption className="result__subhead">Laps</caption>
            <thead>
              <tr>
                <th scope="col">Lap</th>
                <th scope="col">Lap time</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {[...lapRows].reverse().map((r) => (
                <tr key={r.n}>
                  <th scope="row">{r.n}</th>
                  <td>
                    {formatClock(r.split, { hundredths: true })}
                    {r.split === best && <span className="badge badge--ok"> Fastest</span>}
                    {r.split === worst && <span className="badge badge--warn"> Slowest</span>}
                  </td>
                  <td>{formatClock(r.total, { hundredths: true })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ToolActions copyText={time > 0 ? copyText : ''} copyLabel="Copy times" onReset={reset} />
    </>
  );
}
