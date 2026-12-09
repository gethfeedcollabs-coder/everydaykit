import { useEffect, useRef, useState } from 'react';
import { Download, Trash2, Upload } from 'lucide-react';
import { SelectField, ToolActions } from '../components/ui.jsx';
import { fitWithin, formatBytes } from '../lib/calc.js';
import { useStoredState } from '../lib/storage.js';

const FORMATS = [
  { value: 'image/webp', label: 'WebP (smallest)', ext: 'webp' },
  { value: 'image/jpeg', label: 'JPEG (most compatible)', ext: 'jpg' },
];
const SIZES = [
  { value: '0', label: 'Keep original size' },
  { value: '3840', label: 'Max 3840 px wide (4K)' },
  { value: '1920', label: 'Max 1920 px wide (Full HD)' },
  { value: '1280', label: 'Max 1280 px wide' },
  { value: '800', label: 'Max 800 px wide' },
];
const MAX_FILES = 20;
const MAX_BYTES = 50 * 1024 * 1024;

// Draws the image on a hidden canvas and saves it again at the chosen quality.
// Everything happens in the browser; nothing is uploaded.
async function compress(file, { type, quality, maxWidth }) {
  const bitmap = await createImageBitmap(file);
  const { width, height } = fitWithin(bitmap.width, bitmap.height, maxWidth);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (type === 'image/jpeg') {
    ctx.fillStyle = '#ffffff'; // JPEG has no transparency
    ctx.fillRect(0, 0, width, height);
  }
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, type, quality));
  if (!blob) throw new Error('Your browser could not create this format.');
  return { blob, width, height, originalWidth: bitmap.width, originalHeight: bitmap.height };
}

let counter = 0;

export default function ImageCompressor() {
  const [images, setImages] = useState([]);
  const [settings, setSettings] = useStoredState('image-settings', { type: 'image/webp', quality: 0.75, maxWidth: '1920' });
  const [notice, setNotice] = useState('');
  const [over, setOver] = useState(false);
  const inputRef = useRef(null);
  const urls = useRef(new Set());

  const track = (url) => {
    urls.current.add(url);
    return url;
  };
  const release = (url) => {
    if (url) {
      URL.revokeObjectURL(url);
      urls.current.delete(url);
    }
  };
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), []);

  const process = async (item, opts) => {
    setImages((list) => list.map((i) => (i.id === item.id ? { ...i, status: 'working' } : i)));
    try {
      const out = await compress(item.file, { type: opts.type, quality: Number(opts.quality), maxWidth: Number(opts.maxWidth) });
      const url = track(URL.createObjectURL(out.blob));
      setImages((list) =>
        list.map((i) => {
          if (i.id !== item.id) return i;
          release(i.outUrl);
          return { ...i, status: 'done', outUrl: url, outSize: out.blob.size, width: out.width, height: out.height, ow: out.originalWidth, oh: out.originalHeight, outType: opts.type };
        }),
      );
    } catch {
      setImages((list) => list.map((i) => (i.id === item.id ? { ...i, status: 'error' } : i)));
    }
  };

  const addFiles = (fileList) => {
    const files = [...fileList];
    const accepted = [];
    const skipped = [];
    for (const f of files) {
      if (!f.type.startsWith('image/')) skipped.push(`${f.name} is not an image`);
      else if (f.size > MAX_BYTES) skipped.push(`${f.name} is larger than 50 MB`);
      else accepted.push(f);
    }
    const room = MAX_FILES - images.length;
    if (accepted.length > room) skipped.push(`only ${MAX_FILES} images at a time`);
    const items = accepted.slice(0, Math.max(0, room)).map((file) => ({
      id: ++counter,
      file,
      name: file.name,
      size: file.size,
      thumb: track(URL.createObjectURL(file)),
      status: 'waiting',
    }));
    setNotice(skipped.length ? `Skipped: ${skipped.join('; ')}.` : '');
    setImages((list) => [...list, ...items]);
    items.forEach((item) => process(item, settings));
  };

  // Re-compress everything when the settings change.
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const t = setTimeout(() => images.forEach((i) => process(i, settings)), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.type, settings.quality, settings.maxWidth]);

  const remove = (id) =>
    setImages((list) => {
      const item = list.find((i) => i.id === id);
      if (item) {
        release(item.thumb);
        release(item.outUrl);
      }
      return list.filter((i) => i.id !== id);
    });

  const reset = () => {
    images.forEach((i) => {
      release(i.thumb);
      release(i.outUrl);
    });
    setImages([]);
    setNotice('');
    setSettings({ type: 'image/webp', quality: 0.75, maxWidth: '1920' });
  };

  const outName = (item) => {
    const ext = FORMATS.find((f) => f.value === item.outType)?.ext ?? 'jpg';
    return `${item.name.replace(/\.[^.]+$/, '')}-compressed.${ext}`;
  };

  const totalBefore = images.reduce((s, i) => s + i.size, 0);
  const totalAfter = images.reduce((s, i) => s + (i.outSize ?? 0), 0);
  const allDone = images.length > 0 && images.every((i) => i.status === 'done');

  return (
    <>
      <div className="form-grid">
        <SelectField label="Format" value={settings.type} onChange={(type) => setSettings((s) => ({ ...s, type }))} options={FORMATS} />
        <SelectField label="Size" value={settings.maxWidth} onChange={(maxWidth) => setSettings((s) => ({ ...s, maxWidth }))} options={SIZES} />
        <div className="field">
          <label className="field__label" htmlFor="quality">
            Quality: {Math.round(settings.quality * 100)}%
          </label>
          <input
            id="quality"
            type="range"
            min="0.3"
            max="0.95"
            step="0.05"
            value={settings.quality}
            onChange={(e) => setSettings((s) => ({ ...s, quality: Number(e.target.value) }))}
            style={{ accentColor: 'var(--accent)', height: 46 }}
          />
        </div>
      </div>

      <label
        className={`dropzone${over ? ' is-over' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          addFiles(e.dataTransfer.files);
        }}
      >
        <Upload size={28} aria-hidden="true" />
        <strong>Choose images or drop them here</strong>
        <span style={{ fontSize: '0.86rem' }}>JPG, PNG, WebP · up to {MAX_FILES} images · never uploaded</span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          aria-label="Choose images to compress"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </label>
      {notice && (
        <p className="notice" style={{ marginTop: 12 }}>
          {notice}
        </p>
      )}

      {images.length > 0 && (
        <>
          <ul className="item-list" style={{ marginTop: 16 }} aria-label="Images">
            {images.map((i) => {
              const saved = i.outSize != null ? Math.round((1 - i.outSize / i.size) * 100) : null;
              return (
                <li key={i.id}>
                  <img className="thumb" src={i.thumb} alt="" />
                  <div className="item-list__main">
                    <div className="item-list__name">{i.name}</div>
                    <div className="item-list__meta">
                      {i.status === 'error' && <span className="field__error">Could not read this image. Try a JPG or PNG.</span>}
                      {i.status !== 'done' && i.status !== 'error' && 'Compressing…'}
                      {i.status === 'done' && (
                        <>
                          {formatBytes(i.size)} → <strong style={{ color: 'var(--text)' }}>{formatBytes(i.outSize)}</strong> · {i.width}×{i.height}
                        </>
                      )}
                    </div>
                  </div>
                  {i.status === 'done' &&
                    (saved > 0 ? <span className="badge badge--ok">−{saved}%</span> : <span className="badge badge--warn">Not smaller</span>)}
                  {i.status === 'done' && (
                    <a className="btn btn--primary btn--small" href={i.outUrl} download={outName(i)} aria-label={`Download ${outName(i)}`}>
                      <Download size={15} aria-hidden="true" />
                      <span className="hide-xs">Download</span>
                    </a>
                  )}
                  <button type="button" className="icon-btn" onClick={() => remove(i.id)} aria-label={`Remove ${i.name}`}>
                    <Trash2 size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
          {allDone && (
            <section className="result" aria-live="polite" style={{ marginTop: 16 }}>
              <p style={{ margin: 0 }}>
                Total: {formatBytes(totalBefore)} → <strong style={{ color: 'var(--accent-text)' }}>{formatBytes(totalAfter)}</strong>
                {totalAfter < totalBefore && ` (${Math.round((1 - totalAfter / totalBefore) * 100)}% smaller)`}
              </p>
            </section>
          )}
        </>
      )}
      <ToolActions onReset={reset} />
    </>
  );
}
