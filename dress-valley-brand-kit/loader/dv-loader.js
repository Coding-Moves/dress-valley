/* Dress Valley loader: hides when the page has loaded (min 0.9 s so it never just flashes). */
(function () {
  var el = document.getElementById('dv-loader');
  if (!el) return;
  var shown = window.__dvLoaderStart || performance.now(), MIN = 900, MAX = 8000, gone = false;
  function hide() {
    if (gone) return; gone = true;
    var wait = Math.max(0, MIN - (performance.now() - shown));
    setTimeout(function () {
      el.classList.add('dv-loader--done');
      document.documentElement.classList.remove('dv-loading');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 700);
    }, wait);
  }
  if (document.readyState === 'complete') hide(); else window.addEventListener('load', hide);
  setTimeout(hide, MAX); // never block the app if a font or CDN is slow
})();
