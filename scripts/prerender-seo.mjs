// Runs after `vite build`. For every page in src/seo/site.ts it writes dist/<page>.html: the same
// app, with that page's own <title>, description, canonical link, social tags, robots rule and
// JSON-LD already in the HTML (so search engines and link previews see them without running
// JavaScript). Also writes dist/404.html and dist/sitemap.xml.
// Node 22.18+ runs the TypeScript import below directly.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_IMAGE, HERO_PHOTO, NOT_FOUND, PAGES, SITE_URL, BUSINESS, canonicalFor, heroSrcSet, schemaGraph,
} from '../src/seo/site.ts';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const START = '<!-- seo:start -->';
const END = '<!-- seo:end -->';
if (!template.includes(START) || !template.includes(END)) {
  throw new Error('dist/index.html is missing the <!-- seo:start --> / <!-- seo:end --> markers');
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// JSON inside <script> must not contain "</script"
const json = (o) => JSON.stringify(o).replace(/</g, '\u003c');

function head(page) {
  const url = canonicalFor(page.path);
  const image = page.image ?? DEFAULT_IMAGE;
  const lines = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="robots" content="${page.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}" />`,
  ];
  if (!page.noindex) lines.push(`<link rel="canonical" href="${url}" />`);
  lines.push(
    `<meta property="og:type" content="${page.path === '/' ? 'website' : 'article'}" />`,
    `<meta property="og:site_name" content="${esc(BUSINESS.brandName)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  );
  if (page.path === '/') {
    lines.push(`<link rel="preload" as="image" href="${HERO_PHOTO}" imagesrcset="${heroSrcSet()}" imagesizes="100vw" fetchpriority="high" />`);
  }
  if (!page.noindex) lines.push(`<script type="application/ld+json" id="seo-jsonld">${json(schemaGraph(page))}</script>`);
  return lines.join('\n    ');
}

const render = (page) => {
  const a = template.indexOf(START);
  const b = template.indexOf(END) + END.length;
  return template.slice(0, a) + head(page) + template.slice(b);
};

const write = (rel, html) => {
  const file = join(dist, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

for (const page of PAGES) {
  write(page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`, render(page));
}
write('404.html', render(NOT_FOUND));

const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.filter((p) => !p.noindex).map((p) =>
  [
    '  <url>',
    `    <loc>${canonicalFor(p.path)}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    p.changefreq ? `    <changefreq>${p.changefreq}</changefreq>` : '',
    p.priority != null ? `    <priority>${p.priority.toFixed(1)}</priority>` : '',
    '  </url>',
  ].filter(Boolean).join('\n'),
);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);

console.log(`SEO: wrote ${PAGES.length} pages, 404.html and sitemap.xml (${urls.length} URLs) for ${SITE_URL}`);
