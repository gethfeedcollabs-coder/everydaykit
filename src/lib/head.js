// Builds the <head> tags (title, description, canonical URL, Open Graph, JSON-LD).
import { SITE_NAME } from '../config.js';
import { absoluteUrl, structuredData } from '../routes.js';

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function metaList(route) {
  const url = absoluteUrl(route.path);
  return {
    url,
    tags: [
      ['name', 'description', route.description],
      ['name', 'robots', route.noindex ? 'noindex' : 'index, follow'],
      ['property', 'og:type', route.page === 'tool' ? 'article' : 'website'],
      ['property', 'og:site_name', SITE_NAME],
      ['property', 'og:title', route.title],
      ['property', 'og:description', route.description],
      ['property', 'og:url', url],
      ['property', 'og:image', absoluteUrl('/og-image.png')],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', route.title],
      ['name', 'twitter:description', route.description],
      ['name', 'twitter:image', absoluteUrl('/og-image.png')],
    ],
  };
}

// Used when pre-building pages (scripts/prerender.js).
export function renderHeadTags(route) {
  const { url, tags } = metaList(route);
  const lines = [`<title>${escapeHtml(route.title)}</title>`];
  for (const [attr, key, value] of tags) lines.push(`<meta ${attr}="${key}" content="${escapeHtml(value)}" />`);
  if (!route.noindex) lines.push(`<link rel="canonical" href="${escapeHtml(url)}" />`);
  for (const data of structuredData(route)) {
    lines.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
  }
  return lines.join('\n    ');
}

// Used in the browser when moving between pages.
export function updateDocumentHead(route) {
  if (typeof document === 'undefined') return;
  document.title = route.title;
  const { url, tags } = metaList(route);
  for (const [attr, key, value] of tags) {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  }
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (route.noindex) {
    canonical?.remove();
  } else {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }
}
