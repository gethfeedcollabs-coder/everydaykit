// "01:02:03.45" style formatting for timers and stopwatches.
export function formatClock(ms, { hundredths = false } = {}) {
  const neg = ms < 0;
  let t = Math.abs(ms);
  const h = Math.floor(t / 3600000);
  t -= h * 3600000;
  const m = Math.floor(t / 60000);
  t -= m * 60000;
  const s = Math.floor(t / 1000);
  const cs = Math.floor((t - s * 1000) / 10);
  const pad = (n) => String(n).padStart(2, '0');
  const main = h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  return (neg ? '-' : '') + main + (hundredths ? `.${pad(cs)}` : '');
}
