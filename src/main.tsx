import './index.css';

// The page's content is already in the HTML. Let the browser draw it first, then start the app
// (so on slow connections the page's own text and photo get the bandwidth first).
// Tabs opened in the background never paint, so a short timer starts the app there too.
let started = false;
const start = () => {
  if (started) return;
  started = true;
  void import('./boot');
};
requestAnimationFrame(() => setTimeout(start, 0));
setTimeout(start, 200);
