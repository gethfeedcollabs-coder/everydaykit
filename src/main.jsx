import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { RouterProvider, normalizePath } from './lib/router.jsx';
import { matchRoute } from './routes.js';
import '@fontsource-variable/inter';
import './styles/global.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <RouterProvider initialPath={window.location.pathname} initialSearch={window.location.search}>
      <App />
    </RouterProvider>
  </StrictMode>
);

// Pages are pre-built as HTML for speed and SEO; React then "hydrates" them to make them interactive.
// If the HTML was built for a different page (for example the 404 page), draw the page from scratch.
const builtFor = root.dataset.path;
const current = normalizePath(window.location.pathname);
const matches = builtFor === current || (builtFor === '/404/' && matchRoute(current).page === 'notfound');
if (root.firstElementChild && matches) hydrateRoot(root, app);
else {
  root.textContent = '';
  createRoot(root).render(app);
}
