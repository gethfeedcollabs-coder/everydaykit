// Every page on the site, its URL and its SEO title/description.
import { SITE_NAME, SITE_URL, TAGLINE } from './config.js';
import { tools, getTool } from './data/tools.js';
import { categories, getCategory } from './data/categories.js';

const staticPages = {
  '/': {
    page: 'home',
    title: `${SITE_NAME} – Free Everyday Tools & Calculators`,
    description:
      `Free everyday tools in one place: mortgage and loan calculators, a timer, currency and unit converters, calorie and BMI calculators, a QR code generator and more. ${tools.length} tools, no sign-up, works on any device.`,
  },
  '/tools/': {
    page: 'tools',
    title: `All Tools – ${SITE_NAME}`,
    description: `Browse all ${tools.length} free EverydayKit tools, most popular first: money, time, health, home, travel, files and more. No sign-up needed.`,
  },
  '/categories/': {
    page: 'categories',
    title: `Tool Categories – ${SITE_NAME}`,
    description: 'Find the right everyday tool by category: Shopping & Money, Time & Dates, Health & Fitness, Daily Life, Home, Work, Travel and Files & Images.',
  },
  '/about/': {
    page: 'about',
    title: `About ${SITE_NAME}`,
    description: `${TAGLINE} Learn why ${SITE_NAME} exists and how it keeps your data private.`,
  },
  '/privacy/': {
    page: 'privacy',
    title: `Privacy Policy – ${SITE_NAME}`,
    description: `How ${SITE_NAME} handles your data: tools run in your browser, and nothing you type or upload is sent to our servers.`,
  },
  '/contact/': {
    page: 'contact',
    title: `Contact – ${SITE_NAME}`,
    description: `Get in touch with the ${SITE_NAME} team with questions, feedback or bug reports.`,
  },
  '/suggest/': {
    page: 'suggest',
    title: `Suggest a Tool – ${SITE_NAME}`,
    description: `Have an everyday problem a small tool could solve? Suggest it for ${SITE_NAME}.`,
  },
};

export function matchRoute(path) {
  if (staticPages[path]) return { ...staticPages[path], path };

  const toolMatch = path.match(/^\/tools\/([a-z0-9-]+)\/$/);
  if (toolMatch) {
    const tool = getTool(toolMatch[1]);
    if (tool) return { page: 'tool', tool, path, title: `${tool.title} | ${SITE_NAME}`, description: tool.description };
  }

  const catMatch = path.match(/^\/categories\/([a-z0-9-]+)\/$/);
  if (catMatch) {
    const category = getCategory(catMatch[1]);
    if (category) {
      return {
        page: 'category',
        category,
        path,
        title: `${category.name} Tools – Free Online Calculators | ${SITE_NAME}`,
        description: `${category.description} Free ${category.name.toLowerCase()} tools that work on any device, no sign-up needed.`,
      };
    }
  }

  return { page: 'notfound', path, title: `Page not found – ${SITE_NAME}`, description: 'This page does not exist.', noindex: true };
}

// Every URL that should be pre-built and listed in the sitemap.
export function allPaths() {
  return [
    ...Object.keys(staticPages),
    ...tools.map((t) => `/tools/${t.slug}/`),
    ...categories.map((c) => `/categories/${c.slug}/`),
  ];
}

export const absoluteUrl = (path) => `${SITE_URL}${path}`;

// Structured data (JSON-LD) that helps search engines understand each page.
export function structuredData(route) {
  const data = [];
  if (route.page === 'home') {
    data.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: absoluteUrl('/'),
      description: route.description,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${absoluteUrl('/tools/')}?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    });
  }
  if (route.page === 'tool') {
    const { tool } = route;
    const category = getCategory(tool.category);
    data.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.name,
      url: absoluteUrl(route.path),
      description: tool.description,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    });
    data.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tool.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
    data.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: category.name, item: absoluteUrl(`/categories/${category.slug}/`) },
        { '@type': 'ListItem', position: 3, name: tool.name, item: absoluteUrl(route.path) },
      ],
    });
  }
  return data;
}
