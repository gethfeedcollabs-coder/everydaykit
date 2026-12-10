import { useId, useMemo, useRef, useState } from 'react';
import { Search, CornerDownLeft } from 'lucide-react';
import { tools, popularTools } from '../data/tools.js';
import { getCategory, categoryStyle } from '../data/categories.js';
import { searchTools } from '../lib/search.js';
import { Icon } from '../lib/icons.jsx';
import { Link, useRouter } from '../lib/router.jsx';

const categoryName = (slug) => getCategory(slug)?.name ?? '';

/**
 * Search input with a live list of matching tools.
 * Keyboard: ↑ ↓ to move, Enter to open, Esc to clear/close.
 *
 * variant="hero"   – big input on the homepage, results drop down below it.
 * variant="dialog" – used inside the search pop-up; shows popular tools when empty.
 */
export default function SearchCombobox({ variant = 'hero', autoFocus = false, onNavigate, onEscape }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);
  const listId = useId();
  const { navigate } = useRouter();

  const trimmed = query.trim();
  const results = useMemo(() => {
    if (!trimmed) return variant === 'dialog' ? popularTools().slice(0, 6) : [];
    return searchTools(trimmed, tools, categoryName).slice(0, 8);
  }, [trimmed, variant]);

  const showList = variant === 'dialog' || (open && trimmed.length > 0);

  const go = (tool) => {
    setQuery('');
    setOpen(false);
    onNavigate?.();
    navigate(`/tools/${tool.slug}/`);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      if (results[active]) {
        e.preventDefault();
        go(results[active]);
      }
    } else if (e.key === 'Escape') {
      if (query && variant === 'hero') {
        setQuery('');
      } else {
        setOpen(false);
        onEscape?.();
      }
    }
  };

  const optionId = (i) => `${listId}-opt-${i}`;

  return (
    <div className={`search search--${variant}`} onBlur={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <div className="search__field">
        <Search className="search__icon" size={variant === 'hero' ? 22 : 18} aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          className="search__input"
          placeholder={variant === 'hero' ? 'Try "mortgage", "timer" or "kg to lbs"' : 'Search tools…'}
          value={query}
          autoFocus={autoFocus}
          role="combobox"
          aria-label="Search tools"
          aria-expanded={showList && results.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && results[active] ? optionId(active) : undefined}
          autoComplete="off"
          spellCheck="false"
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        {variant === 'dialog' && <kbd className="search__kbd">Esc</kbd>}
      </div>

      {showList && (
        <div className="search__panel">
          {variant === 'dialog' && !trimmed && <div className="search__label">Popular tools</div>}
          {results.length > 0 ? (
            <ul id={listId} role="listbox" className="search__list" aria-label="Matching tools">
              {results.map((tool, i) => (
                <li
                  key={tool.slug}
                  id={optionId(i)}
                  role="option"
                  aria-selected={i === active}
                  className={`search__option${i === active ? ' is-active' : ''}`}
                  style={categoryStyle(tool.category)}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(tool)}
                >
                  <span className="search__option-icon">
                    <Icon name={tool.icon} size={18} />
                  </span>
                  <span className="search__option-text">
                    <span className="search__option-name">{tool.name}</span>
                    <span className="search__option-desc">{tool.short}</span>
                  </span>
                  {i === active && <CornerDownLeft size={16} className="search__enter" aria-hidden="true" />}
                </li>
              ))}
            </ul>
          ) : (
            <div className="search__empty" role="status">
              <strong>No tools found for "{trimmed}"</strong>
              <span>
                Try a simpler word like "price", "date" or "image", or <Link to="/suggest/" onClick={() => onNavigate?.()}>suggest a tool</Link>.
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
