import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { preloadPage } from './App';
import { initAnalytics } from './lib/analytics';
import { AuthProvider } from './context/AuthContext';

initAnalytics();

// Started by main.tsx after the first paint. Most pages arrive with their content already in the HTML (scripts/prerender-seo.mjs). Load the
// code for this page first, then let React take over and draw the same page in its place.
void preloadPage(window.location.pathname)
  .catch(() => undefined)
  .then(() => {
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <AuthProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </AuthProvider>
      </StrictMode>,
    );
  });
