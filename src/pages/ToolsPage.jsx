import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ToolGrid } from '../components/Cards.jsx';
import { rankedCategories, tools, toolsInCategory } from '../data/tools.js';
import { getCategory } from '../data/categories.js';
import { searchTools } from '../lib/search.js';
import { Link, useRouter } from '../lib/router.jsx';

// /tools/ – every tool, grouped by category, with a filter box.
// /tools/?q=split+bill shows search results (used by search engines and the homepage).
export default function ToolsPage() {
  const { search } = useRouter();
  const [query, setQuery] = useState('');

  // Fill the filter box from ?q=... (after the page has loaded, so the pre-built HTML matches).
  useEffect(() => {
    setQuery(new URLSearchParams(search).get('q') || '');
  }, [search]);

  const results = useMemo(
    () => (query.trim() ? searchTools(query, tools, (s) => getCategory(s)?.name ?? '') : null),
    [query],
  );

  const update = (value) => {
    setQuery(value);
    if (import.meta.env.VITE_PREVIEW === '1') return;
    const url = value.trim() ? `/tools/?q=${encodeURIComponent(value)}` : '/tools/';
    window.history.replaceState({}, '', url);
  };

  return (
    <div className="container page">
      <header className="page__head">
        <h1>All tools</h1>
        <p className="page__lead">Every EverydayKit tool in one place. All free, all private.</p>
        <div className="filter">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            className="filter__input"
            placeholder="Filter tools…"
            aria-label="Filter tools"
            value={query}
            onChange={(e) => update(e.target.value)}
          />
        </div>
      </header>

      {results ? (
        results.length ? (
          <section aria-live="polite">
            <p className="muted">
              {results.length} {results.length === 1 ? 'tool matches' : 'tools match'} "{query.trim()}"
            </p>
            <ToolGrid tools={results} />
          </section>
        ) : (
          <div className="empty-state" role="status">
            <h2>No tools found for "{query.trim()}"</h2>
            <p>
              Try a simpler word, browse the categories below, or <Link to="/suggest/">suggest a tool</Link>.
            </p>
          </div>
        )
      ) : (
        rankedCategories().map((c) => {
          const list = toolsInCategory(c.slug);
          if (!list.length) return null;
          return (
            <section key={c.slug} className="section section--tight" aria-labelledby={`cat-${c.slug}`}>
              <div className="section__head">
                <h2 id={`cat-${c.slug}`}>
                  <Link to={`/categories/${c.slug}/`}>{c.name}</Link>
                </h2>
              </div>
              <ToolGrid tools={list} showCategory={false} />
            </section>
          );
        })
      )}
    </div>
  );
}
