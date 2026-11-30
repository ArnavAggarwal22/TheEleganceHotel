import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { DEFAULT_IMAGE, canonicalFor, pageFor, schemaGraph } from './site';

/** Finds or creates a <meta>/<link> tag in <head>. */
const upsert = (selector: string, create: () => HTMLElement) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
};

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  const el = upsert(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    return m;
  });
  el.setAttribute('content', content);
};

/**
 * Keeps the page title, description, canonical link, social tags, robots rule and JSON-LD in
 * step with the current route. Each page's HTML file already has the same values written at
 * build time (scripts/prerender-seo.mjs), so this only matters after in-app navigation.
 */
export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pageFor(pathname);
    const url = canonicalFor(page.path === '/404' ? pathname : page.path);

    document.title = page.title;
    setMeta('name', 'description', page.description);
    setMeta('name', 'robots', page.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', page.image ?? DEFAULT_IMAGE);
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);

    const canonical = upsert('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.rel = 'canonical';
      return l;
    });
    if (page.noindex) canonical.remove();
    else canonical.setAttribute('href', url);

    const ld = upsert('script#seo-jsonld', () => {
      const s = document.createElement('script');
      s.id = 'seo-jsonld';
      s.type = 'application/ld+json';
      return s;
    });
    if (page.noindex) ld.remove();
    else ld.textContent = JSON.stringify(schemaGraph(page));
  }, [pathname]);
}
