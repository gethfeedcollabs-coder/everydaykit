// Small building blocks shared by every tool: fields, results, copy and reset buttons.
import { useEffect, useId, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { CURRENCIES, parseNumber } from '../lib/format.js';

/** A labelled input with an optional hint and error message. */
export function Field({ label, hint, error, suffix, prefix, children, className = '' }) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  const control = typeof children === 'function' ? children({ id, describedBy, invalid: Boolean(error) }) : children;
  return (
    <div className={`field${error ? ' has-error' : ''} ${className}`}>
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <div className="field__control">
        {prefix && <span className="field__affix field__affix--pre">{prefix}</span>}
        {control}
        {suffix && <span className="field__affix">{suffix}</span>}
      </div>
      {hint && !error && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Checks a typed number. Returns an error message, or '' when it is fine.
 * Empty fields are allowed (the tool just waits for input) unless required.
 */
export function numberError(raw, { min = 0, max = Infinity, integer = false, required = false, allowZero = true } = {}) {
  const n = parseNumber(raw);
  if (n === null) return required ? 'Please enter a value.' : '';
  if (Number.isNaN(n)) return 'Please enter a number.';
  if (n < min) return min === 0 ? 'Please enter a positive number.' : `Must be at least ${min}.`;
  if (!allowZero && n === 0) return 'Must be more than 0.';
  if (n > max) return `Must be ${max} or less.`;
  if (integer && !Number.isInteger(n)) return 'Please enter a whole number.';
  return '';
}

export function NumberField({ label, value, onChange, hint, error, suffix, prefix, placeholder, className }) {
  return (
    <Field label={label} hint={hint} error={error} suffix={suffix} prefix={prefix} className={className}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className="input"
          value={value}
          placeholder={placeholder}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </Field>
  );
}

export function SelectField({ label, value, onChange, options, hint, className }) {
  return (
    <Field label={label} hint={hint} className={className}>
      {({ id, describedBy }) => (
        <select id={id} className="input select" value={value} aria-describedby={describedBy} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => {
            const opt = typeof o === 'string' ? { value: o, label: o } : o;
            return (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            );
          })}
        </select>
      )}
    </Field>
  );
}

export function DateField({ label, value, onChange, hint, error, type = 'date', className }) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          type={type}
          className="input"
          value={value}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </Field>
  );
}

export function TextField({ label, value, onChange, placeholder, hint, error, className, maxLength = 120 }) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          type="text"
          className="input"
          value={value}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </Field>
  );
}

export function Checkbox({ label, checked, onChange }) {
  return (
    <label className="checkbox">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

/** Row of quick-pick buttons, for example tip percentages. */
export function Chips({ label, options, value, onChange, format = (v) => v }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          className={`chip${String(value) === String(o) ? ' is-selected' : ''}`}
          aria-pressed={String(value) === String(o)}
          onClick={() => onChange(String(o))}
        >
          {format(o)}
        </button>
      ))}
    </div>
  );
}

export function CurrencySelect({ value, onChange }) {
  return <SelectField label="Currency" value={value} onChange={onChange} options={CURRENCIES} className="field--compact" />;
}

/** The highlighted result area. Screen readers announce changes politely. */
export function ResultPanel({ children, empty }) {
  return (
    <section className="result" aria-live="polite" aria-label="Result">
      {children || <p className="result__empty">{empty || 'Enter your values to see the result.'}</p>}
    </section>
  );
}

export function BigResult({ label, value, sub }) {
  return (
    <div className="big-result">
      <span className="big-result__label">{label}</span>
      <span className="big-result__value">{value}</span>
      {sub && <span className="big-result__sub">{sub}</span>}
    </div>
  );
}

export function ResultRows({ rows }) {
  return (
    <dl className="result-rows">
      {rows.filter(Boolean).map(([k, v]) => (
        <div key={k} className="result-rows__row">
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CopyButton({ text, label = 'Copy result' }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers: fall back to a hidden textarea.
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
  };

  return (
    <button type="button" className="btn btn--primary" onClick={copy} disabled={!text}>
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied!' : label}</span>
    </button>
  );
}

/** Reset + Copy buttons shown under every tool.
 *  confirmReset: text shown after the first click, for tools where Reset deletes saved data. */
export function ToolActions({ onReset, copyText, copyLabel, confirmReset, children }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return undefined;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);

  const reset = () => {
    if (confirmReset && !armed) {
      setArmed(true);
      return;
    }
    setArmed(false);
    onReset();
  };

  return (
    <div className="tool-actions">
      {copyText !== undefined && <CopyButton text={copyText} label={copyLabel} />}
      {children}
      <button type="button" className={`btn btn--ghost${armed ? ' btn--danger' : ''}`} onClick={reset}>
        <RotateCcw size={16} aria-hidden="true" />
        <span aria-live="polite">{armed ? confirmReset : 'Reset'}</span>
      </button>
    </div>
  );
}
