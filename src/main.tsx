import './index.css';

// The page's content is already in the HTML. Let the browser draw it first, then start the app
// (its code is already downloading in parallel: see the modulepreload links in each page).
// Tabs opened in the background never paint, so a short timer starts the app there too.
let started = false;
const start = () => {
  if (started) return;
  started = true;
  void import('./boot');
};
requestAnimationFrame(() => setTimeout(start, 0));
setTimeout(start, 200);
