import { lazy, type ComponentType } from 'react';

type Loader = () => Promise<{ default: ComponentType }>;

export type PageComponent = ComponentType & { preload: () => Promise<void> };

/**
 * A page that loads on demand, with a preload() so the page a visitor lands on can be loaded
 * before React starts. That way the pre-built HTML is swapped for the same content, never for
 * a blank "loading" screen.
 */
export function lazyPage(load: Loader): PageComponent {
  let Loaded: ComponentType | null = null;
  const Lazy = lazy(load);
  const Page = Object.assign(() => (Loaded ? <Loaded /> : <Lazy />), { preload: async () => {} }) as PageComponent;
  Page.preload = () =>
    load().then((m) => {
      Loaded = m.default;
    });
  return Page;
}
