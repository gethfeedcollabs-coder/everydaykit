import { ToolGrid, CategoryCard } from '../components/Cards.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { toolsInCategory } from '../data/tools.js';
import { categories, categoryStyle } from '../data/categories.js';
import { Icon } from '../lib/icons.jsx';
import { Link } from '../lib/router.jsx';

export default function CategoryPage({ category }) {
  const list = toolsInCategory(category.slug);
  return (
    <div className="container page themed" style={categoryStyle(category.slug)}>
      <Breadcrumbs items={[{ to: '/categories/', label: 'Categories' }, { label: category.name }]} />
      <header className="page__head page__head--icon">
        <span className="page__icon">
          <Icon name={category.icon} size={26} />
        </span>
        <div>
          <h1>{category.name}</h1>
          <p className="page__lead">{category.description}</p>
        </div>
      </header>

      {list.length ? (
        <ToolGrid tools={list} showCategory={false} />
      ) : (
        <div className="empty-state">
          <h2>Tools are on the way</h2>
          <p>
            We are working on tools for this category. Have an idea? <Link to="/suggest/">Suggest a tool</Link>.
          </p>
        </div>
      )}

      <section className="section" aria-labelledby="other-cats">
        <div className="section__head">
          <h2 id="other-cats">Other categories</h2>
        </div>
        <div className="grid grid--categories">
          {categories
            .filter((c) => c.slug !== category.slug)
            .map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
        </div>
      </section>
    </div>
  );
}
