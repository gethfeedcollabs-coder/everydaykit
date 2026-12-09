// The eight tool categories shown on the homepage and category pages.
export const categories = [
  {
    slug: 'shopping-money',
    color: '#2b8a3e',
    name: 'Shopping & Money',
    icon: 'ShoppingCart',
    description: 'Work out discounts, compare prices, tip fairly and split bills.',
  },
  {
    slug: 'home-household',
    color: '#c2410c',
    name: 'Home & Household',
    icon: 'House',
    description: 'Plan home projects and understand what your appliances cost to run.',
  },
  {
    slug: 'time-dates',
    color: '#6741d9',
    name: 'Time & Dates',
    icon: 'CalendarDays',
    description: 'Ages, date differences, countdowns and deadlines, done in seconds.',
  },
  {
    slug: 'daily-life',
    color: '#b86e00',
    name: 'Daily Life',
    icon: 'Sun',
    description: 'Checklists and trackers that keep everyday life running smoothly.',
  },
  {
    slug: 'work-productivity',
    color: '#1971c2',
    name: 'Work & Productivity',
    icon: 'Briefcase',
    description: 'Track your hours and stay on top of your working week.',
  },
  {
    slug: 'travel',
    color: '#0c8599',
    name: 'Travel',
    icon: 'Plane',
    description: 'Plan trips and budgets without the spreadsheet.',
  },
  {
    slug: 'files-images',
    color: '#c2255c',
    name: 'Files & Images',
    icon: 'Image',
    description: 'Shrink and prepare files privately, right in your browser.',
  },
  {
    slug: 'health-fitness',
    color: '#e03131',
    name: 'Health & Fitness',
    icon: 'HeartPulse',
    description: 'Simple helpers for healthier habits. More tools coming soon.',
  },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);

// Inline style that gives an icon its category colour.
export const categoryStyle = (slug) => ({ '--cat': getCategory(slug)?.color });
