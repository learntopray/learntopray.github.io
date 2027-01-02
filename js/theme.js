// The Display choice (theme and text size), set before the page is drawn so the wrong
// theme never shows for a moment. Kept on this device only, in teach-us-to-pray-display;
// js/app.js offers the choice. With nothing kept: the device's theme, standard text.
try {
  const d = JSON.parse(localStorage.getItem('teach-us-to-pray-display')) || {};
  if (d.theme === 'light' || d.theme === 'dark') document.documentElement.dataset.theme = d.theme;
  if (d.size === 'l' || d.size === 'xl') document.documentElement.dataset.size = d.size;
} catch (e) { /* storage unavailable */ }
// The browser bar (theme-color) follows the chosen theme; with System, each tag's own media
// query picks the colour for the device's theme. Kept in step when Display changes the choice.
(() => {
  const root = document.documentElement;
  const bar = () => {
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) {
      const dark = root.dataset.theme ? root.dataset.theme === 'dark' : m.media.includes('dark');
      m.content = dark ? '#1d1b14' : '#f7f4ec';
    }
  };
  bar();
  new MutationObserver(bar).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
})();
