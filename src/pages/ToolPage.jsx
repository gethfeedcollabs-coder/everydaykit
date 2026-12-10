import { Suspense, useEffect, useState } from 'react';
import { ShieldCheck, Star } from 'lucide-react';
import { markUsed, toggleFavorite, useMyTools } from '../lib/myTools.js';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { ToolGrid } from '../components/Cards.jsx';
import { CoffeeCard } from '../components/CoffeeButton.jsx';
import AdSlot from '../components/AdSlot.jsx';
import { getCategory, categoryStyle } from '../data/categories.js';
import { getTool } from '../data/tools.js';
import { toolComponents } from '../tools/index.js';
import { Icon } from '../lib/icons.jsx';

// The shared layout for every tool page: title, the tool itself, how-to, FAQs and related tools.
export default function ToolPage({ tool }) {
  const category = getCategory(tool.category);
  const Widget = toolComponents[tool.slug];
  const related = tool.related.map(getTool).filter(Boolean);

  // The interactive tool only runs in the browser (it may use today's date or saved data).
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    markUsed(tool.slug);
  }, [tool.slug]);
  const { favorites } = useMyTools();
  const starred = favorites.includes(tool.slug);

  return (
    <div className="container page tool-page themed" style={categoryStyle(tool.category)}>
      <Breadcrumbs items={[{ to: `/categories/${category.slug}/`, label: category.name }, { label: tool.name }]} />

      <header className="tool-head">
        <span className="tool-head__icon">
          <Icon name={tool.icon} size={28} />
        </span>
        <div className="tool-head__text">
          <div className="tool-head__row">
            <h1>{tool.name}</h1>
            <button
              type="button"
              className={`star-btn${starred ? ' is-on' : ''}`}
              aria-pressed={starred}
              onClick={() => toggleFavorite(tool.slug)}
              title={starred ? 'Remove from your tools' : 'Save to your tools'}
            >
              <Star size={16} aria-hidden="true" fill={starred ? 'currentColor' : 'none'} />
              <span>{starred ? 'Saved' : 'Save'}</span>
            </button>
          </div>
          <p className="tool-head__intro">{tool.intro}</p>
        </div>
      </header>

      <div className="tool-layout">
        <section className="tool-card-main card" aria-label={tool.name}>
          {ready ? (
            <Suspense fallback={<div className="tool-loading" aria-hidden="true" />}>
              <Widget />
            </Suspense>
          ) : (
            <div className="tool-loading" aria-hidden="true" />
          )}
        </section>

        <aside className="tool-side">
          <div className="card side-card">
            <h2>How to use</h2>
            <ol className="steps">
              {tool.howTo.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <p className="privacy-note">
            <ShieldCheck size={16} aria-hidden="true" />
            Runs in your browser. Nothing you enter is sent to a server.
          </p>
          <CoffeeCard />
          <AdSlot name="tool-side" />
        </aside>
      </div>

      <section className="section faq" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Frequently asked questions</h2>
        <div className="faq__list">
          {tool.faqs.map((f) => (
            <details key={f.q} className="faq__item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-heading">
          <div className="section__head">
            <h2 id="related-heading">Related tools</h2>
          </div>
          <ToolGrid tools={related} />
        </section>
      )}
    </div>
  );
}
