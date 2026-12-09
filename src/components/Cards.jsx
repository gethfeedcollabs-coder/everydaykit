import { ArrowUpRight } from 'lucide-react';
import { Link } from '../lib/router.jsx';
import { Icon } from '../lib/icons.jsx';
import { toolsInCategory } from '../data/tools.js';
import { getCategory, categoryStyle } from '../data/categories.js';
import { plural } from '../lib/format.js';

export function ToolCard({ tool, showCategory = true }) {
  return (
    <Link to={`/tools/${tool.slug}/`} className="card tool-card" style={categoryStyle(tool.category)}>
      <span className="tool-card__icon">
        <Icon name={tool.icon} size={22} />
      </span>
      <span className="tool-card__body">
        <span className="tool-card__name">{tool.name}</span>
        <span className="tool-card__desc">{tool.short}</span>
        {showCategory && <span className="tool-card__cat">{getCategory(tool.category)?.name}</span>}
      </span>
      <ArrowUpRight className="tool-card__arrow" size={18} aria-hidden="true" />
    </Link>
  );
}

export function ToolGrid({ tools, showCategory }) {
  return (
    <div className="grid grid--tools">
      {tools.map((t) => (
        <ToolCard key={t.slug} tool={t} showCategory={showCategory} />
      ))}
    </div>
  );
}

export function CategoryCard({ category }) {
  const count = toolsInCategory(category.slug).length;
  return (
    <Link to={`/categories/${category.slug}/`} className="card category-card" style={categoryStyle(category.slug)}>
      <span className="category-card__icon">
        <Icon name={category.icon} size={22} />
      </span>
      <span className="category-card__name">{category.name}</span>
      <span className="category-card__count">{count ? plural(count, 'tool') : 'Coming soon'}</span>
    </Link>
  );
}

/** A compact one-line tool link, used in lists on the homepage. */
export function ToolRow({ tool, compact = false }) {
  return (
    <Link to={`/tools/${tool.slug}/`} className={`tool-row${compact ? ' tool-row--compact' : ''}`} style={categoryStyle(tool.category)}>
      <span className="tool-card__icon tool-row__icon">
        <Icon name={tool.icon} size={compact ? 15 : 17} />
      </span>
      <span className="tool-row__text">
        <span className="tool-row__name">{tool.name}</span>
        {!compact && <span className="tool-row__desc">{tool.short}</span>}
      </span>
      <ArrowUpRight className="tool-row__arrow" size={16} aria-hidden="true" />
    </Link>
  );
}
