import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { RouterProvider } from './lib/router.jsx';
import './styles/global.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <RouterProvider initialPath={window.location.pathname}>
      <App />
    </RouterProvider>
  </StrictMode>
);

// Pages are pre-built as HTML for speed and SEO; React then "hydrates" them to make them interactive.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
