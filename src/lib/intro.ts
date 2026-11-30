/**
 * The brand intro (Loader) plays once per browser session, and only when the visit starts on the
 * home page, so returning visitors and people arriving on inner pages see content immediately.
 */
const KEY = 'elegance_intro_seen';

const decide = () => {
  if (typeof window === 'undefined') return false;
  if (window.location.pathname !== '/') return false;
  try {
    if (sessionStorage.getItem(KEY)) return false;
    sessionStorage.setItem(KEY, '1');
  } catch {
    /* storage blocked: still show it once for this page load */
  }
  return true;
};

export const showIntro = decide();
export const INTRO_MS = 1300;

let introDone = !showIntro;
/** Lets the hero time its entrance after the intro. */
export const introDelay = () => (introDone ? 0.15 : INTRO_MS / 1000 + 0.2);
export const markIntroDone = () => { introDone = true; };
