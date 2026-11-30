/**
 * Build-time only: draws a page to HTML so it can be written into dist/<page>.html
 * (see scripts/prerender-seo.mjs). Visitors never download this file.
 */
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App, { preloadPage } from './App';
import { AuthProvider } from './context/AuthContext';

export async function render(url: string): Promise<string> {
  await preloadPage(url);
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <AuthProvider>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </AuthProvider>
    </StrictMode>,
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
