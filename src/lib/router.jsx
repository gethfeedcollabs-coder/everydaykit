import { createContext, useCallback, useContext, useEffect, useState } from 'react';

// A tiny router: every page has a normal URL (good for SEO), and clicking a link
// swaps the page instantly without reloading.
//
// PREVIEW mode is only used to build a single-file preview of the site, where
// addresses must look like #tip-calculator. The real website never uses it.
const PREVIEW = import.meta.env.VITE_PREVIEW === '1';

const RouterContext = createContext({ path: '/', search: '', navigate: () => {} });

// Always end paths with "/" so /tools/x and /tools/x/ are the same page.
export const normalizePath = (p) => {
  const clean = (p || '/').split(/[?#]/)[0];
  return clean.endsWith('/') ? clean : `${clean}/`;
};

// Preview-only: "/tools/tip-calculator/" ⇄ "#tip-calculator"
const PREVIEW_PAGES = { '/tools/': 'all-tools', '/categories/': 'categories', '/about/': 'about', '/privacy/': 'privacy', '/contact/': 'contact', '/suggest/': 'suggest' };
function pathToHash(path) {
  if (path === '/') return '#';
  if (PREVIEW_PAGES[path]) return `#${PREVIEW_PAGES[path]}`;
  const tool = path.match(/^\/tools\/([a-z0-9-]+)\/$/);
  if (tool) return `#${tool[1]}`;
  const cat = path.match(/^\/categories\/([a-z0-9-]+)\/$/);
  if (cat) return `#category-${cat[1]}`;
  return '#not-found';
}
function hashToPath(hash) {
  const name = (hash || '').replace(/^#/, '');
  if (!name) return '/';
  const page = Object.entries(PREVIEW_PAGES).find(([, h]) => h === name);
  if (page) return page[0];
  if (name.startsWith('category-')) return `/categories/${name.slice(9)}/`;
  if (name === 'not-found') return '/not-found/';
  return `/tools/${name}/`;
}

export const hrefFor = (to) => (PREVIEW ? pathToHash(normalizePath(to)) : to);

export function RouterProvider({ initialPath, initialSearch = '', children }) {
  const [location, setLocation] = useState(() => ({
    path: PREVIEW ? hashToPath(window.location.hash) : normalizePath(initialPath),
    search: initialSearch,
  }));

  useEffect(() => {
    if (PREVIEW) {
      const onHash = () => setLocation({ path: hashToPath(window.location.hash), search: '' });
      window.addEventListener('hashchange', onHash);
      return () => window.removeEventListener('hashchange', onHash);
    }
    const onPop = () => setLocation({ path: normalizePath(window.location.pathname), search: window.location.search });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to) => {
    const [pathname] = to.split('#');
    const [path, query = ''] = pathname.split('?');
    const search = query ? `?${query}` : '';
    if (PREVIEW) {
      const hash = pathToHash(normalizePath(path));
      if (window.location.hash !== hash) window.history.pushState({}, '', hash === '#' ? window.location.pathname : hash);
    } else {
      window.history.pushState({}, '', to);
    }
    setLocation({ path: normalizePath(path), search });
    window.scrollTo(0, 0);
  }, []);

  return <RouterContext.Provider value={{ ...location, navigate }}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter();
  const handle = (e) => {
    onClick?.(e);
    // Let the browser handle new-tab clicks (Ctrl/Cmd/middle click).
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={hrefFor(to)} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
