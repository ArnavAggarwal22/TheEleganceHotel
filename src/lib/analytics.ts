/**
 * Google Analytics 4, privacy first.
 *  • Off unless the owner sets VITE_GA4_ID (their real "G-…" Measurement ID) in Vercel.
 *  • Even then nothing loads until the visitor accepts in the consent banner.
 *  • Events never include names, phone numbers, emails or message text.
 */
export const GA_ID = (import.meta.env.VITE_GA4_ID as string | undefined)?.trim() || '';
export const analyticsAvailable = /^G-[A-Z0-9]{4,}$/.test(GA_ID);

const CONSENT_KEY = 'elegance_analytics_consent';
export type Consent = 'granted' | 'denied' | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const readConsent = (): Consent => {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
};

let loaded = false;
const load = () => {
  if (loaded || !analyticsAvailable) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
};

export const setConsent = (value: 'granted' | 'denied') => {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* ignore */
  }
  if (value === 'granted') load();
};

/** Call once on start-up. */
export const initAnalytics = () => {
  if (!analyticsAvailable) return;
  if (readConsent() === 'granted') load();
  document.addEventListener('click', onClick, { capture: true });
};

/** Send a conversion event (no personal data). */
export const track = (name: string, params: Record<string, string | number> = {}) => {
  if (!loaded || !window.gtag) return;
  window.gtag('event', name, params);
};

/** Tracks the important clicks anywhere on the site from the link itself. */
function onClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.('a');
  if (!a) return;
  const href = a.getAttribute('href') || '';
  const where = { link_location: window.location.pathname };
  if (href.startsWith('tel:')) track('phone_click', where);
  else if (href.includes('wa.me/')) track('whatsapp_click', where);
  else if (href.includes('g.page/r/')) track('review_click', where);
  else if (href.includes('search.google.com/local/reviews')) track('read_reviews_click', where);
  else if (href.includes('share.google/')) track('google_profile_click', where);
  else if (href.includes('google.com/maps/dir')) track('directions_click', where);
  else if (href.includes('google.com/maps')) track('maps_click', where);
  else if (href.startsWith('mailto:')) track('email_click', where);
  else if (href === '/book' || href.startsWith('/book?')) track('booking_click', where);
}
