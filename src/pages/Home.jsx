import { useEffect, useState } from 'react';
import { ArrowRight, CloudOff, History, Lock, Star, TrendingUp, UserX, WifiOff } from 'lucide-react';
import SearchCombobox from '../components/SearchCombobox.jsx';
import { BigToolCard, ToolGrid, ToolRow } from '../components/Cards.jsx';
import AdSlot from '../components/AdSlot.jsx';
import { categoryStyle } from '../data/categories.js';
import { getTool, popularTools, rankedCategories, tools, toolsInCategory, trendingTools } from '../data/tools.js';
import QuickAnswer from '../components/QuickAnswer.jsx';
import CoffeeButton, { coffeeUrl } from '../components/CoffeeButton.jsx';
import { Icon } from '../lib/icons.jsx';
import { Link } from '../lib/router.jsx';
import { clearRecent, useMyTools } from '../lib/myTools.js';

// Shortcuts under the search box: the most-searched everyday tools.
const QUICK = [
  ['timer', 'Set a timer'],
  ['bmi-calculator', 'Check my BMI'],
  ['mortgage-calculator', 'Mortgage payment'],
  ['currency-converter', 'Convert currency'],
];

const FAQ = [
  {
    q: 'Is EverydayKit really free?',
    a: 'Yes. Every tool is free to use, with no account, no trial and no limits.',
  },
  {
    q: 'Do you see what I type or upload?',
    a: 'No. The tools run inside your browser, so your numbers, text and images stay on your device. The only thing any tool downloads is public data, such as today\u2019s exchange rates.',
  },
  {
    q: 'Which tools are most popular?',
    a: 'Tools are listed by how often people search for them. The timer, BMI calculator, stopwatch and mortgage calculator are searched most worldwide, followed by the currency converter, image compressor, QR code maker and calorie calculator. The “Trending this month” list changes with the seasons.',
  },
  {
    q: 'Do the tools work in my country?',
    a: 'Yes. Money tools let you pick from more than 30 currencies, and health, cooking and unit tools work in both metric and US/imperial units.',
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

const BUILD_MONTH = typeof __BUILD_MONTH__ === 'number' ? __BUILD_MONTH__ : new Date().getMonth();
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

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
  const withTools = rankedCategories().filter((c) => toolsInCategory(c.slug).length > 0);
  // The pre-built page shows the build month; the visitor's own month is used once the page loads.
  const [month, setMonth] = useState(BUILD_MONTH);
  useEffect(() => setMonth(new Date().getMonth()), []);
  const top = popularTools();
  const trending = trendingTools(month);

  return (
    <div className="container home">
      <div className="home__main">
        <section className="hero">
          <div className="hero__text">
            <p className="hero__brand">
              EverydayKit.
              <span className="hero__badge">Free forever</span>
              <CoffeeButton className="coffee-btn--hero" />
            </p>
            <h1 className="hero__title">
              What do you <span className="hero__mark">need help</span> with?
            </h1>
            <p className="hero__subtitle">Simple tools for life's little problems.</p>
            <p className="hero__pitch">
              Money. Time. Health. Home. Travel. <strong>Worked out right in your browser</strong>, so nothing you type ever
              leaves your device.
            </p>
            <div className="hero__trust">
              <span className="hero__live" aria-hidden="true" /> Runs in your browser
              <span className="hero__sep" aria-hidden="true">·</span> {tools.length} free tools
              <span className="hero__sep" aria-hidden="true">·</span> No sign-up
            </div>
            <SearchCombobox variant="hero" />
            <div className="hero__quick" aria-label="Popular searches">
              {QUICK.map(([slug, label]) => (
                <Link key={slug} to={`/tools/${slug}/`} className="hero__quick-link">
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <QuickAnswer />
        </section>

        <div className="pills" role="navigation" aria-label="Jump to a category">
          {withTools.map((c, i) => [
            i === Math.ceil(withTools.length / 2) && <span key="break" className="pills__break" aria-hidden="true" />,
            <button key={c.slug} type="button" className="pill" style={categoryStyle(c.slug)} onClick={() => scrollTo(`cat-${c.slug}`)}>
              <span className="pill__icon">
                <Icon name={c.icon} size={15} />
              </span>
              {c.name}
            </button>,
          ])}
        </div>

        <section className="section" aria-labelledby="popular-heading">
          <div className="section__head">
            <h2 id="popular-heading">Most searched tools</h2>
            <Link to="/tools/" className="section__more">
              All tools <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ToolGrid tools={top} showCategory />
        </section>

        {coffeeUrl && (
          <section className="support-band" aria-labelledby="support-heading">
            <div>
              <h2 id="support-heading">Keep EverydayKit free</h2>
              <p>No ads, no sign-ups, no paid plans. If a tool saved you time or money, a coffee helps pay for new tools.</p>
            </div>
            <CoffeeButton className="coffee-btn--big" />
          </section>
        )}

        <section className="section" aria-labelledby="trending-heading">
          <div className="section__head">
            <h2 id="trending-heading">
              <TrendingUp size={20} aria-hidden="true" /> Trending in {MONTHS[month]}
            </h2>
          </div>
          <ToolGrid tools={trending} showCategory />
        </section>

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


        <AdSlot name="home-mid" />

        {withTools.map((c) => {
          const list = toolsInCategory(c.slug);
          return (
            <section key={c.slug} id={`cat-${c.slug}`} className="cat-section" style={categoryStyle(c.slug)} aria-labelledby={`cat-h-${c.slug}`}>
              <div className="cat-section__head">
                <div className="cat-section__title">
                  <h2 id={`cat-h-${c.slug}`}>{c.name}</h2>
                  <p>{c.description}</p>
                </div>
                <Link to={`/categories/${c.slug}/`} className="cat-section__count">
                  <span className="cat-section__num">{list.length}</span>
                  <span className="cat-section__unit">{list.length === 1 ? 'tool' : 'tools'}</span>
                  <span className="sr-only"> in {c.name}</span>
                  <span className="cat-section__go">
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </Link>
              </div>
              <div className={`bento bento--${Math.min(list.length, 5)}`}>
                {list.map((t) => (
                  <BigToolCard key={t.slug} tool={t} />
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
