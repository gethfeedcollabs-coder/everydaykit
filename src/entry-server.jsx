// Used only at build time to turn each page into plain HTML (see scripts/prerender.js).
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { RouterProvider } from './lib/router.jsx';
import { matchRoute, allPaths } from './routes.js';
import { renderHeadTags } from './lib/head.js';

export function render(path) {
  const html = renderToString(
    <RouterProvider initialPath={path}>
      <App />
    </RouterProvider>,
  );
  return { html, head: renderHeadTags(matchRoute(path)) };
}

export { allPaths };
