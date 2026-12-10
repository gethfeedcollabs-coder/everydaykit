// Small illustrated previews of what each tool does, used on the big homepage cards.
// Pure HTML and CSS in the category's colour, so they load instantly.
import { Check } from 'lucide-react';

const Row = ({ a, b, strong }) => (
  <div className={`pv-row${strong ? ' pv-row--strong' : ''}`}>
    <span>{a}</span>
    <span>{b}</span>
  </div>
);

const previews = {
  'discount-calculator': () => (
    <div className="pv-center">
      <div className="pv-tag">
        <s>$80.00</s>
        <strong>$60.00</strong>
      </div>
      <span className="pv-chip">−25%</span>
    </div>
  ),
  'unit-price-comparison': () => (
    <div className="pv-stack">
      <div className="pv-bar" style={{ '--w': '100%' }}>
        <span>500 g</span>
        <span>$4.00/kg</span>
      </div>
      <div className="pv-bar pv-bar--best" style={{ '--w': '82%' }}>
        <span>1 kg</span>
        <span>$3.50/kg ✓</span>
      </div>
    </div>
  ),
  'tip-calculator': () => (
    <div className="pv-receipt">
      <Row a="Bill" b="$64.00" />
      <Row a="Tip 15%" b="$9.60" />
      <Row a="Total" b="$73.60" strong />
    </div>
  ),
  'bill-splitter': () => (
    <div className="pv-people">
      {[
        ['A', '$34.50'],
        ['R', '$22.10'],
        ['M', '$13.80'],
      ].map(([n, v]) => (
        <div key={n} className="pv-person">
          <span className="pv-avatar">{n}</span>
          <span>{v}</span>
        </div>
      ))}
    </div>
  ),
  'electricity-cost-calculator': () => (
    <div className="pv-center pv-col">
      <strong className="pv-big">$54/mo</strong>
      <div className="pv-meter">
        <span style={{ width: '68%' }} />
      </div>
      <span className="pv-small">2,000 W · 3 h a day</span>
    </div>
  ),
  'paint-calculator': () => (
    <div className="pv-center">
      <div className="pv-swatches">
        <span style={{ background: '#ffd8a8' }} />
        <span style={{ background: '#ffa94d' }} />
        <span style={{ background: 'var(--cat)' }} />
      </div>
      <strong className="pv-big">6.3 L</strong>
    </div>
  ),
  'age-calculator': () => (
    <div className="pv-center pv-digits">
      {[
        ['36', 'years'],
        ['6', 'months'],
        ['24', 'days'],
      ].map(([v, l]) => (
        <div key={l}>
          <strong>{v}</strong>
          <span>{l}</span>
        </div>
      ))}
    </div>
  ),
  'date-difference-calculator': () => (
    <div className="pv-center pv-col">
      <div className="pv-cal">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className={i >= 3 && i <= 10 ? 'on' : ''} />
        ))}
      </div>
      <strong className="pv-big">30 days</strong>
    </div>
  ),
  'countdown-calculator': () => (
    <div className="pv-center pv-digits pv-digits--boxed">
      {[
        ['16', 'd'],
        ['04', 'h'],
        ['22', 'm'],
        ['10', 's'],
      ].map(([v, l]) => (
        <div key={l}>
          <strong>{v}</strong>
          <span>{l}</span>
        </div>
      ))}
    </div>
  ),
  'return-deadline-calculator': () => (
    <div className="pv-center pv-col">
      <span className="pv-small">Return by</span>
      <strong className="pv-big">15 Dec</strong>
      <span className="pv-chip">6 days left</span>
    </div>
  ),
  'moving-checklist': () => (
    <div className="pv-stack">
      {['Book movers', 'Order boxes', 'Forward mail'].map((t, i) => (
        <div key={t} className={`pv-check${i < 2 ? ' done' : ''}`}>
          <span>{i < 2 && <Check size={11} strokeWidth={3} />}</span>
          {t}
        </div>
      ))}
    </div>
  ),
  'expiry-date-tracker': () => (
    <div className="pv-stack">
      <Row a="Milk" b={<span className="pv-dot pv-dot--bad">Expired</span>} />
      <Row a="Tablets" b={<span className="pv-dot pv-dot--warn">3 days</span>} />
      <Row a="Passport" b={<span className="pv-dot pv-dot--ok">448 days</span>} />
    </div>
  ),
  'working-hours-calculator': () => (
    <div className="pv-center pv-col">
      <div className="pv-bars">
        {[80, 95, 70, 100, 60].map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
      <strong className="pv-big">38h 30m</strong>
    </div>
  ),
  'trip-budget-calculator': () => (
    <div className="pv-center pv-col">
      <strong className="pv-big">$1,254</strong>
      <div className="pv-split">
        <span style={{ flex: 4 }} />
        <span style={{ flex: 3 }} />
        <span style={{ flex: 2 }} />
        <span style={{ flex: 1 }} />
      </div>
      <span className="pv-small">Travel · Stay · Food · Fun</span>
    </div>
  ),
  'image-compressor': () => (
    <div className="pv-center">
      <div className="pv-file pv-file--big">4.2 MB</div>
      <span className="pv-arrow">→</span>
      <div className="pv-file">980 KB</div>
    </div>
  ),
  'calorie-calculator': () => (
    <div className="pv-center pv-col">
      <strong className="pv-big">2,140 kcal</strong>
      <span className="pv-small">a day to stay the same</span>
      <span className="pv-chip">−0.5 kg/wk · 1,590</span>
    </div>
  ),
  'protein-calculator': () => (
    <div className="pv-center pv-col">
      <strong className="pv-big">112 g</strong>
      <div className="pv-split">
        <span style={{ flex: 1 }} />
        <span style={{ flex: 1 }} />
        <span style={{ flex: 1 }} />
      </div>
      <span className="pv-small">≈ 37 g per meal</span>
    </div>
  ),
  'bmi-calculator': () => (
    <div className="pv-center pv-col">
      <strong className="pv-big">22.9</strong>
      <div className="pv-bmi">
        <span style={{ flex: 3.5 }} />
        <span style={{ flex: 6.5 }} />
        <span style={{ flex: 5 }} />
        <span style={{ flex: 10 }} />
        <i style={{ left: '32%' }} />
      </div>
      <span className="pv-small">Healthy weight</span>
    </div>
  ),
  'water-intake-calculator': () => (
    <div className="pv-center pv-col">
      <div className="pv-glasses">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className={i < 5 ? 'on' : ''} />
        ))}
      </div>
      <strong className="pv-big">2.6 L</strong>
    </div>
  ),
  'weight-loss-tracker': () => (
    <div className="pv-center pv-col">
      <svg className="pv-trend" viewBox="0 0 120 50" preserveAspectRatio="none">
        <line x1="0" x2="120" y1="44" y2="44" />
        <polyline points="0,6 20,12 40,11 60,20 80,24 100,30 120,33" />
      </svg>
      <span className="pv-chip">−6.4 kg · 71% there</span>
    </div>
  ),
  'currency-converter': () => (
    <div className="pv-stack">
      <div className="pv-bar" style={{ '--w': '100%' }}>
        <span>100 USD</span>
        <span>🇺🇸</span>
      </div>
      <div className="pv-bar pv-bar--best" style={{ '--w': '100%' }}>
        <span>137.40 CAD</span>
        <span>🇨🇦</span>
      </div>
    </div>
  ),
  'loan-calculator': () => (
    <div className="pv-receipt">
      <Row a="Loan" b="$20,000" />
      <Row a="6.5% · 5 yrs" b="" />
      <Row a="Monthly" b="$391" strong />
    </div>
  ),
  'mortgage-calculator': () => (
    <div className="pv-center pv-col">
      <span className="pv-small">$450k home · 20% down</span>
      <strong className="pv-big">$2,105/mo</strong>
      <div className="pv-split">
        <span style={{ flex: 3 }} />
        <span style={{ flex: 2 }} />
      </div>
    </div>
  ),
  'compound-interest-calculator': () => (
    <div className="pv-center pv-col">
      <div className="pv-bars">
        {[18, 30, 42, 56, 72, 100].map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
      <strong className="pv-big">$41,320</strong>
    </div>
  ),
  'percentage-calculator': () => (
    <div className="pv-center pv-col">
      <span className="pv-small">20% of 150</span>
      <strong className="pv-big">30</strong>
      <span className="pv-chip">80 → 100 = +25%</span>
    </div>
  ),
  'unit-converter': () => (
    <div className="pv-stack">
      <Row a="10 cm" b="3.94 in" />
      <Row a="70 kg" b="154.3 lb" />
      <Row a="1 cup" b="237 ml" />
      <Row a="20 °C" b="68 °F" strong />
    </div>
  ),
  timer: () => (
    <div className="pv-center pv-digits pv-digits--boxed">
      {[
        ['04', 'min'],
        ['59', 'sec'],
      ].map(([v, l]) => (
        <div key={l}>
          <strong>{v}</strong>
          <span>{l}</span>
        </div>
      ))}
    </div>
  ),
  stopwatch: () => (
    <div className="pv-center pv-col">
      <strong className="pv-big">01:23.45</strong>
      <span className="pv-chip">Lap 3 · fastest</span>
    </div>
  ),
  'qr-code-generator': () => (
    <div className="pv-center">
      <div className="pv-qr">
        {'1110111101100101111011010111001010111110111'.split('').concat('10110'.split('')).map((b, i) => (
          <span key={i} className={b === '1' ? 'on' : ''} />
        ))}
      </div>
    </div>
  ),
  'password-generator': () => (
    <div className="pv-center pv-col">
      <code className="pv-code">k7#Qm!x2Lp9@vR4z</code>
      <span className="pv-chip">Very strong</span>
    </div>
  ),
};

export default function ToolPreview({ slug }) {
  const P = previews[slug];
  return <div className="pv" aria-hidden="true">{P ? <P /> : null}</div>;
}
