// Runs after "vite build". Turns every page into its own HTML file so each URL
// loads instantly and search engines see the real title, description and content.
// Also writes sitemap.xml and robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE_URL } from '../src/config.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, allPaths } = await import(pathToFileURL(serverEntry).href);

function writePage(urlPath, outFile) {
  const { html, head } = render(urlPath);
  const page = template
    .replace('<!--app-head-->', head)
    .replace('<div id="root">', `<div id="root" data-path="${urlPath}">`)
    .replace('<!--app-html-->', html);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, page);
}

const paths = allPaths();
for (const p of paths) {
  writePage(p, path.join(dist, p, 'index.html'));
}
// Cloudflare Pages shows 404.html for any address that does not exist.
writePage('/404/', path.join(dist, '404.html'));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true });
console.log(`Pre-rendered ${paths.length} pages + 404.html, sitemap.xml and robots.txt`);
