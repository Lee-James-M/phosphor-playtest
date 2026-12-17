// Starts the online copy's service worker (sw.js), which adds the headers that
// GitHub Pages can't send (decision 116), and reloads the page once, so that
// the game runs under them. It runs before the game's own script. Without a
// service worker, as in a private window in Firefox, the game still runs, but
// Python has no live input() and its worker has no Content Security Policy.
(function () {
  var FLAG = 'igcse-sw-reload';
  if (window.crossOriginIsolated) { sessionStorage.removeItem(FLAG); return; }
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  var sw = navigator.serviceWorker;
  var url = new URL('sw.js', document.baseURI).href;
  var reloading = false;
  // The site's address is shared with other sites of the same GitHub account,
  // which can have service workers of their own: only ours adds the headers.
  function ours() { return Boolean(sw.controller && sw.controller.scriptURL === url); }
  function reload() {
    if (reloading) return;
    if (sessionStorage.getItem(FLAG)) {
      console.warn('LINE SEVEN: the page is still not cross-origin isolated, so Python runs without live input().');
      return;
    }
    reloading = true;
    sessionStorage.setItem(FLAG, '1');
    location.reload();
  }
  sw.addEventListener('controllerchange', function () { if (ours()) reload(); });
  sw.register(url).then(function (reg) {
    // Active already, yet this page came without the headers: after Ctrl+F5, which skips the worker.
    if (reg.active) { reload(); return; }
    var worker = reg.installing || reg.waiting;
    if (worker) worker.addEventListener('statechange', function () {
      if (worker.state === 'activated') setTimeout(function () { if (!ours()) reload(); }, 500);
    });
  }).catch(function (err) {
    console.warn('LINE SEVEN: no service worker (' + err + '), so Python runs without live input().');
  });
})();
