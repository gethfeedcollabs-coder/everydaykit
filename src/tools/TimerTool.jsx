import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { Chips, NumberField, numberError } from '../components/ui.jsx';
import { formatClock } from '../lib/timefmt.js';
import { parseNumber } from '../lib/format.js';

const PRESETS = [1, 3, 5, 10, 15, 25, 30, 60];

function beep() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    [0, 0.35, 0.7].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.28);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.3);
    });
    setTimeout(() => ctx.close(), 1500);
  } catch {
    // Sound is not available. The screen still shows that time is up.
  }
}

export default function TimerTool() {
  const [f, setF] = useState({ h: '0', m: '5', s: '0' });
  const [total, setTotal] = useState(5 * 60000);
  const [left, setLeft] = useState(5 * 60000);
  const [endAt, setEndAt] = useState(null); // timestamp while running
  const [done, setDone] = useState(false);
  const raf = useRef(0);

  const errors = {
    h: numberError(f.h, { max: 99, integer: true }),
    m: numberError(f.m, { max: 59, integer: true }),
    s: numberError(f.s, { max: 59, integer: true }),
  };
  const fieldsOk = !errors.h && !errors.m && !errors.s;

  useEffect(() => {
    if (endAt === null) return undefined;
    let alive = true;
    const tick = () => {
      if (!alive) return;
      const rem = endAt - Date.now();
      if (rem <= 0) {
        setLeft(0);
        setEndAt(null);
        setDone(true);
        beep();
        return;
      }
      setLeft(rem);
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    // Keep counting correctly when the tab is in the background.
    const iv = setInterval(tick, 500);
    return () => {
      alive = false;
      cancelAnimationFrame(raf.current);
      clearInterval(iv);
    };
  }, [endAt]);

  useEffect(() => {
    const base = 'Timer';
    if (endAt !== null || (left < total && left > 0)) document.title = `${formatClock(Math.ceil(left / 1000) * 1000)} · ${base} | EverydayKit`;
    else if (done) document.title = `⏰ Time's up · ${base} | EverydayKit`;
  }, [left, endAt, done, total]);

  const setTime = (ms) => {
    setEndAt(null);
    setDone(false);
    setTotal(ms);
    setLeft(ms);
  };
  const start = () => {
    if (total <= 0) return;
    const ms = done || left <= 0 ? total : left;
    setLeft(ms);
    setDone(false);
    setEndAt(Date.now() + ms);
  };
  const pause = () => setEndAt(null);
  const reset = () => setTime(total);
  const running = endAt !== null;
  const pct = total ? (left / total) * 100 : 0;

  const updateField = (k) => (val) => {
    const next = { ...f, [k]: val };
    setF(next);
    if (!running) {
      const ms = ((parseNumber(next.h) || 0) * 3600 + (parseNumber(next.m) || 0) * 60 + (parseNumber(next.s) || 0)) * 1000;
      if (Number.isFinite(ms)) setTime(ms);
    }
  };

  return (
    <>
      <div className={`clock-face${done ? ' is-done' : ''}`} role="timer" aria-live={done ? 'assertive' : 'off'}>
        <div className="clock-face__ring" style={{ '--p': `${pct}%` }} aria-hidden="true" />
        <span className="clock-face__time">{done ? "Time's up!" : formatClock(Math.ceil(left / 1000) * 1000)}</span>
      </div>
      <div className="clock-controls">
        {running ? (
          <button type="button" className="btn btn--primary btn--big" onClick={pause}>
            <Pause size={18} aria-hidden="true" /> Pause
          </button>
        ) : (
          <button type="button" className="btn btn--primary btn--big" onClick={start} disabled={!fieldsOk || total <= 0}>
            <Play size={18} aria-hidden="true" /> {left < total && left > 0 && !done ? 'Resume' : 'Start'}
          </button>
        )}
        <button type="button" className="btn btn--ghost btn--big" onClick={reset}>
          <RotateCcw size={18} aria-hidden="true" /> Reset
        </button>
      </div>
      <Chips
        label="Quick times"
        options={PRESETS}
        value={!running && total % 60000 === 0 ? String(total / 60000) : ''}
        onChange={(m) => {
          setF({ h: m === '60' ? '1' : '0', m: m === '60' ? '0' : m, s: '0' });
          setTime(Number(m) * 60000);
        }}
        format={(m) => (m === 60 ? '1 hour' : `${m} min`)}
      />
      <div className="form-grid form-grid--three" style={{ marginTop: 16 }}>
        <NumberField label="Hours" value={f.h} onChange={updateField('h')} error={errors.h} />
        <NumberField label="Minutes" value={f.m} onChange={updateField('m')} error={errors.m} />
        <NumberField label="Seconds" value={f.s} onChange={updateField('s')} error={errors.s} />
      </div>
      <p className="muted small">An alarm sounds when time is up. Keep this tab open. It keeps counting even when you switch tabs.</p>
    </>
  );
}
