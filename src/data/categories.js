// The eight tool categories shown on the homepage and category pages.
export const categories = [
  {
    slug: 'shopping-money',
    color: '#0ca678',
    ink: '#0b2a20',
    name: 'Shopping & Money',
    icon: 'ShoppingCart',
    description: 'Discounts, currency, loans, mortgages and savings, worked out in seconds.',
  },
  {
    slug: 'home-household',
    color: '#ff6b35',
    ink: '#2a1208',
    name: 'Home & Household',
    icon: 'House',
    description: 'Plan home projects and understand what your appliances cost to run.',
  },
  {
    slug: 'time-dates',
    color: '#7950f2',
    ink: '#ffffff',
    name: 'Time & Dates',
    icon: 'CalendarDays',
    description: 'Timers, stopwatches, ages, countdowns and date differences, done in seconds.',
  },
  {
    slug: 'daily-life',
    color: '#fab005',
    ink: '#2b2000',
    name: 'Daily Life',
    icon: 'Sun',
    description: 'Percentages, unit conversions, checklists and trackers for everyday life.',
  },
  {
    slug: 'work-productivity',
    color: '#1971c2',
    ink: '#ffffff',
    name: 'Work & Productivity',
    icon: 'Briefcase',
    description: 'Track your hours and make strong passwords for work and life.',
  },
  {
    slug: 'travel',
    color: '#15aabf',
    ink: '#062a30',
    name: 'Travel',
    icon: 'Plane',
    description: 'Plan trips and budgets without the spreadsheet.',
  },
  {
    slug: 'files-images',
    color: '#d6336c',
    ink: '#ffffff',
    name: 'Files & Images',
    icon: 'Image',
    description: 'Make QR codes and shrink photos privately, right in your browser.',
  },
  {
    slug: 'health-fitness',
    color: '#e03131',
    ink: '#ffffff',
    name: 'Health & Fitness',
    icon: 'HeartPulse',
    description: 'Calories, BMI, protein, water and weight goals, worked out in seconds.',
  },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);

// Inline style that gives an element (and everything inside it) its category colours.
export const categoryStyle = (slug) => {
  const c = getCategory(slug);
  return c ? { '--cat': c.color, '--cat-ink': c.ink } : undefined;
};
