// The online copy's service worker (decision 116). GitHub Pages can't send
// headers, so this adds the dev server's to every response from the site:
// cross-origin isolation, which gives the Python worker its shared memory for
// live input() and the stop, and the Content Security Policy, which keeps a
// player's program off the network. deploy.mjs writes the headers in, from
// vite.config.ts, in place of the empty list below.
const HEADERS = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "require-corp",
  "Content-Security-Policy": "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self' blob:; connect-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; font-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
};

self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // no-cache asks the server each time, so a reload shows a new deploy at once.
  event.respondWith(fetch(request, { cache: 'no-cache' }).then((response) => {
    // A redirect, which a page's own request leaves for the browser to follow, can't be rebuilt.
    if (response.status === 0 || response.type === 'opaqueredirect') return response;
    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(HEADERS)) headers.set(name, value);
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }));
});
