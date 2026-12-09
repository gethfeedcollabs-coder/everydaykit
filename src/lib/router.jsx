import { createContext, useCallback, useContext, useEffect, useState } from 'react';

// A tiny router: every page has a normal URL (good for SEO), and clicking a link
// swaps the page instantly without reloading.

const RouterContext = createContext({ path: '/', navigate: () => {} });

// Always end paths with "/" so /tools/x and /tools/x/ are the same page.
export const normalizePath = (p) => {
  const clean = (p || '/').split(/[?#]/)[0];
  return clean.endsWith('/') ? clean : `${clean}/`;
};

export function RouterProvider({ initialPath, children }) {
  const [path, setPath] = useState(normalizePath(initialPath));

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to) => {
    const [pathname] = to.split(/[?#]/);
    window.history.pushState({}, '', to);
    setPath(normalizePath(pathname));
    window.scrollTo(0, 0);
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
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
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
