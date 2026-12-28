// Published over http(s), the browser cross-fades between pages by itself
// (css/components/page-transition.css). This covers the rest: opening the
// files directly and browsers without that feature.
if (location.protocol === 'file:' || !('onpagereveal' in window)) {
  const root = document.documentElement;
  root.classList.add('fade-pages');

  addEventListener('click', (event) => {
    const link = event.target.closest('.language-switcher__link');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    root.classList.add('is-leaving');
    setTimeout(() => { location.href = link.href; }, 250);
  });

  // Coming back with the browser's back button
  addEventListener('pageshow', () => root.classList.remove('is-leaving'));
}
