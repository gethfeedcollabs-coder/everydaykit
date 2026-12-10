import { CategoryCard } from '../components/Cards.jsx';
import { rankedCategories } from '../data/tools.js';

export default function CategoriesPage() {
  return (
    <div className="container page">
      <header className="page__head">
        <h1>Categories</h1>
        <p className="page__lead">Find the right tool for the job.</p>
      </header>
      <div className="grid grid--categories">
        {rankedCategories().map((c) => (
          <CategoryCard key={c.slug} category={c} />
        ))}
      </div>
    </div>
  );
}
