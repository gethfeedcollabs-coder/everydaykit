import { ArrowRight, CloudOff, History, Lock, Star, UserX, WifiOff } from 'lucide-react';
import SearchCombobox from '../components/SearchCombobox.jsx';
import { ToolGrid, ToolRow } from '../components/Cards.jsx';
import AdSlot from '../components/AdSlot.jsx';
import { categories, categoryStyle } from '../data/categories.js';
import { getTool, popularTools, toolsInCategory } from '../data/tools.js';
import { Icon } from '../lib/icons.jsx';
import { Link } from '../lib/router.jsx';
import { clearRecent, useMyTools } from '../lib/myTools.js';

const QUICK = ['Calculate discount', 'Split restaurant bill', 'Calculate age', 'Compress image'];

const FAQ = [
  {
    q: 'Is EverydayKit really free?',
    a: 'Yes. Every tool is free to use, with no account, no trial and no limits.',
  },
  {
    q: 'Do you see what I type or upload?',
    a: 'No. The tools run inside your browser, so numbers, dates and images stay on your device. Nothing is sent to a server.',
  },
  {
    q: 'How do I save my favourite tools?',
    a: 'Open a tool and press Save next to its name. It will appear under "Your tools" on this page, in this browser.',
  },
  {
    q: 'Can I suggest a new tool?',
    a: 'Please do. Use the Suggest a Tool page and tell us what everyday problem you would like solved.',
  },
];

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

function MyToolsPanel({ title, icon, slugs, loaded, empty, action }) {
  const list = slugs.map(getTool).filter(Boolean);
  return (
    <section className="card panel" aria-labelledby={`panel-${title}`}>
      <div className="panel__head">
        <h2 id={`panel-${title}`}>
          {icon} {title}
        </h2>
        {list.length > 0 && action}
      </div>
      {loaded && list.length > 0 ? (
        <div className="row-list">
          {list.map((t) => (
            <ToolRow key={t.slug} tool={t} compact />
          ))}
        </div>
      ) : (
        <p className="panel__empty">{empty}</p>
      )}
    </section>
  );
}

export default function Home() {
  const { favorites, recent, loaded } = useMyTools();
  const withTools = categories.filter((c) => toolsInCategory(c.slug).length > 0);

  return (
    <div className="container home">
      <aside className="home__side" aria-label="Categories">
        <p className="home__side-title">Categories</p>
        <nav>
          {categories.map((c) => {
            const n = toolsInCategory(c.slug).length;
            return (
              <Link key={c.slug} to={`/categories/${c.slug}/`} className="side-link" style={categoryStyle(c.slug)}>
                <span className="side-link__dot" aria-hidden="true" />
                <span className="side-link__name">{c.name}</span>
                <span className="side-link__count">{n || 'Soon'}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="home__main">
        <section className="hero">
          <p className="hero__eyebrow">Free · No sign-up · Runs in your browser</p>
          <h1 className="hero__title">What do you need help with?</h1>
          <p className="hero__subtitle">Simple tools for life's little problems.</p>
          <SearchCombobox variant="hero" />
          <div className="hero__quick" aria-label="Popular searches">
            {QUICK.map((q) => (
              <Link key={q} to={`/tools/?q=${encodeURIComponent(q)}`} className="hero__quick-link">
                {q}
              </Link>
            ))}
          </div>
        </section>

        <div className="pills" role="navigation" aria-label="Jump to a category">
          {withTools.map((c) => (
            <button key={c.slug} type="button" className="pill" style={categoryStyle(c.slug)} onClick={() => scrollTo(`cat-${c.slug}`)}>
              <span className="pill__icon">
                <Icon name={c.icon} size={15} />
              </span>
              {c.name}
            </button>
          ))}
        </div>

        <div className="panels">
          <MyToolsPanel
            title="Your tools"
            icon={<Star size={16} aria-hidden="true" />}
            slugs={favorites}
            loaded={loaded}
            empty="Press Save on any tool to keep it here for next time. Saved in this browser only."
          />
          <MyToolsPanel
            title="Recently used"
            icon={<History size={16} aria-hidden="true" />}
            slugs={recent}
            loaded={loaded}
            empty="Tools you open will show up here, so you can get back to them quickly."
            action={
              <button type="button" className="link-btn" onClick={clearRecent}>
                Clear
              </button>
            }
          />
        </div>

        <section className="section" aria-labelledby="popular-heading">
          <div className="section__head">
            <h2 id="popular-heading">Popular tools</h2>
            <Link to="/tools/" className="section__more">
              All tools <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ToolGrid tools={popularTools().slice(0, 6)} />
        </section>

        <AdSlot name="home-mid" />

        {withTools.map((c) => {
          const list = toolsInCategory(c.slug);
          return (
            <section key={c.slug} id={`cat-${c.slug}`} className="cat-section" style={categoryStyle(c.slug)} aria-labelledby={`cat-h-${c.slug}`}>
              <div className="cat-section__head">
                <span className="tool-card__icon">
                  <Icon name={c.icon} size={20} />
                </span>
                <div className="cat-section__title">
                  <h2 id={`cat-h-${c.slug}`}>{c.name}</h2>
                  <p>{c.description}</p>
                </div>
                <Link to={`/categories/${c.slug}/`} className="section__more">
                  All {list.length} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="row-list row-list--grid">
                {list.map((t) => (
                  <ToolRow key={t.slug} tool={t} />
                ))}
              </div>
            </section>
          );
        })}

        <section className="privacy-block" aria-labelledby="privacy-heading">
          <h2 id="privacy-heading">Private by design</h2>
          <ul>
            <li><CloudOff size={18} aria-hidden="true" /> <span><strong>No uploads.</strong> Your files and numbers stay on your device.</span></li>
            <li><UserX size={18} aria-hidden="true" /> <span><strong>No account.</strong> Nothing to sign up for, nothing to remember.</span></li>
            <li><Lock size={18} aria-hidden="true" /> <span><strong>No tracking cookies.</strong> Saved settings live only in your browser.</span></li>
            <li><WifiOff size={18} aria-hidden="true" /> <span><strong>Light and fast.</strong> Tools keep working even on a slow connection once loaded.</span></li>
          </ul>
          <Link to="/privacy/" className="section__more">
            Read the privacy policy <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>

        <section className="section faq" aria-labelledby="home-faq">
          <h2 id="home-faq">Questions</h2>
          <div className="faq__list">
            {FAQ.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
