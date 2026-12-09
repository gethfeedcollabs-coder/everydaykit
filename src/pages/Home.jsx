import { ArrowRight, Lock, Zap, Gift } from 'lucide-react';
import SearchCombobox from '../components/SearchCombobox.jsx';
import { ToolGrid, CategoryCard } from '../components/Cards.jsx';
import AdSlot from '../components/AdSlot.jsx';
import { categories } from '../data/categories.js';
import { popularTools, recentTools } from '../data/tools.js';
import { Link } from '../lib/router.jsx';

const QUICK = ['Calculate discount', 'Split restaurant bill', 'Calculate age', 'Compress image'];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <p className="hero__eyebrow">Free · No sign-up · Private</p>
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
        </div>
      </section>

      <section className="section container" aria-labelledby="popular-heading">
        <div className="section__head">
          <h2 id="popular-heading">Popular tools</h2>
          <Link to="/tools/" className="section__more">
            All tools <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ToolGrid tools={popularTools().slice(0, 8)} />
      </section>

      <AdSlot name="home-mid" />

      <section className="section container" aria-labelledby="categories-heading">
        <div className="section__head">
          <h2 id="categories-heading">Browse categories</h2>
          <Link to="/categories/" className="section__more">
            All categories <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid--categories">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </section>

      <section className="section container" aria-labelledby="recent-heading">
        <div className="section__head">
          <h2 id="recent-heading">Recently added</h2>
        </div>
        <ToolGrid tools={recentTools(4)} />
      </section>

      <section className="section container">
        <div className="promises">
          <div className="promise">
            <Gift size={20} aria-hidden="true" />
            <h3>Free forever</h3>
            <p>Every tool is free to use. No account, no trial, no catch.</p>
          </div>
          <div className="promise">
            <Lock size={20} aria-hidden="true" />
            <h3>Private by design</h3>
            <p>Tools run in your browser. What you type or upload stays on your device.</p>
          </div>
          <div className="promise">
            <Zap size={20} aria-hidden="true" />
            <h3>Fast and simple</h3>
            <p>Results appear as you type, on your phone, tablet or computer.</p>
          </div>
        </div>
      </section>
    </>
  );
}
