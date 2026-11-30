// Runs after `vite build` and the server build of src/entry-server.tsx. For every page in
// src/seo/site.ts it writes dist/<page>.html: the same app, with that page's own <title>,
// description, canonical link, social tags, robots rule and JSON-LD, and (for public pages) the
// page's visible content already drawn into the HTML. Phones can show the page before the
// JavaScript has downloaded, and search engines see the same content visitors do.
// Also writes dist/404.html and dist/sitemap.xml.
// Node 22.18+ runs the TypeScript import below directly.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  DEFAULT_IMAGE, HERO_PHOTO, NOT_FOUND, PAGES, SITE_URL, BUSINESS, canonicalFor, heroSrcSet, schemaGraph,
} from '../src/seo/site.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { render: renderBody } = await import(pathToFileURL(join(root, 'dist-server', 'entry-server.js')).href);
let template = readFileSync(join(dist, 'index.html'), 'utf8');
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

// Start downloading the app's start-up code right away (main.tsx only runs it after first paint)
const manifest = JSON.parse(readFileSync(join(dist, '.vite', 'manifest.json'), 'utf8'));
const bootFiles = new Set();
const collect = (key) => {
  const entry = manifest[key];
  if (!entry || entry.file.endsWith('.html') || bootFiles.has(entry.file)) return;
  bootFiles.add(entry.file);
  (entry.imports || []).forEach(collect);
};
collect(Object.keys(manifest).find((k) => manifest[k].name === 'boot'));
if (!bootFiles.size) throw new Error('The boot chunk (src/boot.tsx) is missing from the Vite manifest');
const preloads = [...bootFiles].map((f) => `    <link rel="modulepreload" crossorigin href="/${f}" />`).join('\n');
template = template.replace('</head>', `${preloads}\n  </head>`);

const ROOT_TAG = '<div id="root"></div>';
if (!template.includes(ROOT_TAG)) throw new Error('dist/index.html is missing <div id="root"></div>');

// Pages drawn at build time. Not the booking page (its dates depend on today) and not private pages.
const drawn = (page) => !page.noindex && page.path !== '/book';

const render = async (page, url = page.path) => {
  const a = template.indexOf(START);
  const b = template.indexOf(END) + END.length;
  let html = template.slice(0, a) + head(page) + template.slice(b);
  if (drawn(page) || page === NOT_FOUND) {
    const body = await renderBody(url);
    html = html.replace(ROOT_TAG, `<div id="root">${body}</div>`);
  }
  return html;
};

const write = (rel, html) => {
  const file = join(dist, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

let drawnCount = 0;
for (const page of PAGES) {
  write(page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`, await render(page));
  if (drawn(page)) drawnCount++;
}
write('404.html', await render(NOT_FOUND, '/this-page-does-not-exist'));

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

console.log(`SEO: wrote ${PAGES.length} pages (${drawnCount} with pre-built content), 404.html and sitemap.xml (${urls.length} URLs) for ${SITE_URL}`);
