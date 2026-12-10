import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Checkbox, CopyButton, ResultPanel } from '../components/ui.jsx';
import { buildPool, entropyBits, generatePassword, strengthLabel } from '../lib/password.js';
import { useStoredState } from '../lib/storage.js';

const BADGE = { weak: 'badge--danger', fair: 'badge--warn', strong: 'badge--ok', great: 'badge--ok' };
const DEFAULTS = { length: 16, lower: true, upper: true, digits: true, symbols: true, avoidSimilar: false };

export default function PasswordGenerator() {
  // Only the settings are remembered, never the passwords.
  const [opt, setOpt] = useStoredState('password-options', DEFAULTS);
  const o = { ...DEFAULTS, ...opt };
  const [pw, setPw] = useState('');
  const set = (k) => (val) => setOpt((s) => ({ ...DEFAULTS, ...s, [k]: val }));
  const groups = buildPool(o);
  const poolSize = groups.join('').length;
  const bits = entropyBits(o.length, poolSize);
  const strength = strengthLabel(bits);

  const regenerate = useCallback(() => setPw(generatePassword(o.length, o)), [o.length, o.lower, o.upper, o.digits, o.symbols, o.avoidSimilar]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => regenerate(), [regenerate]);

  return (
    <>
      <ResultPanel empty="Choose at least one type of character.">
        {pw && (
          <>
            <div className="pw-output">
              <output className="pw-output__text" aria-label="Generated password">
                {pw}
              </output>
              <button type="button" className="icon-btn" onClick={regenerate} aria-label="Make a new password">
                <RefreshCw size={18} />
              </button>
            </div>
            <div className="pw-meta">
              <span className={`badge ${BADGE[strength.key]}`}>{strength.label}</span>
              <span className="muted small">{Math.round(bits)} bits of randomness</span>
            </div>
          </>
        )}
      </ResultPanel>
      <div className="field" style={{ marginTop: 16 }}>
        <label className="field__label" htmlFor="pw-length">
          Length: <strong>{o.length}</strong> characters
        </label>
        <input id="pw-length" type="range" min="6" max="64" value={o.length} onChange={(e) => set('length')(Number(e.target.value))} className="range" />
      </div>
      <div className="check-grid">
        <Checkbox label="Lowercase (a–z)" checked={o.lower} onChange={set('lower')} />
        <Checkbox label="Uppercase (A–Z)" checked={o.upper} onChange={set('upper')} />
        <Checkbox label="Numbers (0–9)" checked={o.digits} onChange={set('digits')} />
        <Checkbox label="Symbols (!@#$…)" checked={o.symbols} onChange={set('symbols')} />
        <Checkbox label="Avoid look-alikes (I, l, 1, O, 0)" checked={o.avoidSimilar} onChange={set('avoidSimilar')} />
      </div>
      <div className="tool-actions">
        {pw && <CopyButton text={pw} label="Copy password" />}
        <button type="button" className="btn btn--ghost" onClick={regenerate}>
          <RefreshCw size={16} aria-hidden="true" /> New password
        </button>
      </div>
      <p className="muted small">Passwords are made by your browser's secure random generator. They are never sent anywhere or saved.</p>
    </>
  );
}
