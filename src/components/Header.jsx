import { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router.jsx';
import Logo from './Logo.jsx';
import SearchDialog from './SearchDialog.jsx';

const NAV = [
  { to: '/tools/', label: 'Tools' },
  { to: '/categories/', label: 'Categories' },
  { to: '/about/', label: 'About' },
];

export default function Header() {
  const { path } = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);

  // Close the mobile menu when the page changes.
  useEffect(() => setMenuOpen(false), [path]);

  // Keyboard shortcuts: Ctrl/⌘ + K or "/" opens search.
  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isCurrent = (to) => path === to || (to !== '/' && path.startsWith(to));

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="EverydayKit home">
          <Logo />
        </Link>

        <nav className={`header__nav${menuOpen ? ' is-open' : ''}`} aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className="header__link" aria-current={isCurrent(item.to) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <button type="button" className="header__search" onClick={() => setSearchOpen(true)}>
            <Search size={16} aria-hidden="true" />
            <span className="header__search-text">
              Search<span className="sr-only"> tools</span>
            </span>
            <kbd className="header__kbd" aria-hidden="true">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <button
            type="button"
            className="header__menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
