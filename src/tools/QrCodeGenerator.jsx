import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import QRCode from 'qrcode';
import { Chips, ResultPanel, SelectField, TextField, ToolActions } from '../components/ui.jsx';

const TYPES = [
  ['url', 'Website link'],
  ['text', 'Text'],
  ['wifi', 'Wi-Fi'],
  ['email', 'Email'],
  ['phone', 'Phone'],
];
const EMPTY = { url: '', text: '', ssid: '', pass: '', enc: 'WPA', hidden: false, email: '', subject: '', phone: '' };
const esc = (s) => s.replace(/([\;,:"])/g, '\\$1');

export function qrPayload(type, v) {
  switch (type) {
    case 'url': {
      const u = v.url.trim();
      if (!u) return '';
      return /^[a-z][a-z0-9+.-]*:/i.test(u) ? u : `https://${u}`;
    }
    case 'text':
      return v.text;
    case 'wifi':
      return v.ssid ? `WIFI:T:${v.enc === 'nopass' ? 'nopass' : v.enc};S:${esc(v.ssid)};${v.enc === 'nopass' ? '' : `P:${esc(v.pass)};`}${v.hidden ? 'H:true;' : ''};` : '';
    case 'email':
      return v.email.trim() ? `mailto:${v.email.trim()}${v.subject ? `?subject=${encodeURIComponent(v.subject)}` : ''}` : '';
    case 'phone':
      return v.phone.trim() ? `tel:${v.phone.replace(/[^\d+]/g, '')}` : '';
    default:
      return '';
  }
}

export default function QrCodeGenerator() {
  const [type, setType] = useState('url');
  const [v, setV] = useState(EMPTY);
  const [color, setColor] = useState('#000000');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));
  const payload = qrPayload(type, v);

  useEffect(() => {
    let alive = true;
    if (!payload) {
      setSvg('');
      setError('');
      return undefined;
    }
    QRCode.toString(payload, { type: 'svg', margin: 2, errorCorrectionLevel: 'M', color: { dark: color, light: '#ffffff' } })
      .then((s) => alive && (setSvg(s), setError('')))
      .catch(() => alive && (setSvg(''), setError('That is too much text for one QR code. Try something shorter.')));
    return () => {
      alive = false;
    };
  }, [payload, color]);

  const download = async (format) => {
    const name = 'qr-code';
    let href;
    if (format === 'svg') href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    else href = await QRCode.toDataURL(payload, { width: 1024, margin: 2, errorCorrectionLevel: 'M', color: { dark: color, light: '#ffffff' } });
    const a = document.createElement('a');
    a.href = href;
    a.download = `${name}.${format}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (format === 'svg') setTimeout(() => URL.revokeObjectURL(href), 1000);
  };

  return (
    <>
      <Chips label="QR code type" options={TYPES.map((t) => t[0])} value={type} onChange={setType} format={(k) => TYPES.find((t) => t[0] === k)[1]} />
      <div className="form-grid" style={{ marginTop: 12 }}>
        {type === 'url' && <TextField label="Website address" value={v.url} onChange={set('url')} placeholder="e.g. everydaykit.xyz" maxLength={1000} />}
        {type === 'text' && <TextField label="Text" value={v.text} onChange={set('text')} placeholder="Any message" maxLength={1000} />}
        {type === 'wifi' && (
          <>
            <TextField label="Network name (SSID)" value={v.ssid} onChange={set('ssid')} maxLength={64} />
            <SelectField
              label="Security"
              value={v.enc}
              onChange={set('enc')}
              options={[
                { value: 'WPA', label: 'WPA / WPA2 / WPA3' },
                { value: 'WEP', label: 'WEP' },
                { value: 'nopass', label: 'No password' },
              ]}
            />
            {v.enc !== 'nopass' && <TextField label="Password" value={v.pass} onChange={set('pass')} maxLength={64} />}
          </>
        )}
        {type === 'email' && (
          <>
            <TextField label="Email address" value={v.email} onChange={set('email')} maxLength={200} />
            <TextField label="Subject (optional)" value={v.subject} onChange={set('subject')} maxLength={200} />
          </>
        )}
        {type === 'phone' && <TextField label="Phone number" value={v.phone} onChange={set('phone')} placeholder="+1 416 555 0123" maxLength={30} />}
        <div className="field">
          <label className="field__label" htmlFor="qr-color">
            Colour
          </label>
          <input id="qr-color" type="color" className="color-input" value={color} onChange={(e) => setColor(e.target.value)} />
        </div>
      </div>
      <ResultPanel empty={error || 'Fill in the details above and your QR code appears here.'}>
        {svg && (
          <div className="qr-result">
            <div className="qr-result__img" role="img" aria-label={`QR code for ${payload}`} dangerouslySetInnerHTML={{ __html: svg }} />
            <div className="qr-result__actions">
              <button type="button" className="btn btn--primary" onClick={() => download('png')}>
                <Download size={16} aria-hidden="true" /> Download PNG
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => download('svg')}>
                <Download size={16} aria-hidden="true" /> Download SVG
              </button>
              <p className="muted small">Test it with your phone camera before you print it. Dark colours on white scan best.</p>
            </div>
          </div>
        )}
      </ResultPanel>
      <ToolActions onReset={() => setV(EMPTY)} copyText={payload || undefined} copyLabel="Copy content" />
    </>
  );
}
