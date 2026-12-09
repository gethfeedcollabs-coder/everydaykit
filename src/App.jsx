import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import ToolsPage from './pages/ToolsPage.jsx';
import ToolPage from './pages/ToolPage.jsx';
import CategoriesPage from './pages/CategoriesPage.jsx';
import CategoryPage from './pages/CategoryPage.jsx';
import { About, Contact, NotFound, Privacy, Suggest } from './pages/InfoPages.jsx';
import { useRouter } from './lib/router.jsx';
import { updateDocumentHead } from './lib/head.js';
import { matchRoute } from './routes.js';

function Page({ route }) {
  switch (route.page) {
    case 'home': return <Home />;
    case 'tools': return <ToolsPage />;
    case 'tool': return <ToolPage key={route.tool.slug} tool={route.tool} />;
    case 'categories': return <CategoriesPage />;
    case 'category': return <CategoryPage key={route.category.slug} category={route.category} />;
    case 'about': return <About />;
    case 'privacy': return <Privacy />;
    case 'contact': return <Contact />;
    case 'suggest': return <Suggest />;
    default: return <NotFound />;
  }
}

export default function App() {
  const { path } = useRouter();
  const route = matchRoute(path);

  // Keep the browser tab title and SEO tags in sync when moving between pages.
  useEffect(() => updateDocumentHead(route), [route.path, route.title]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Page route={route} />
      </main>
      <Footer />
    </>
  );
}
