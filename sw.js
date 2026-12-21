// Generated at build time. Do not edit.
const CACHE = 'sky-counter-85e9bbd4e99e';
const FILES = ["./","index.html","assets/index-BYN_8Swp.js","assets/index-DI_5kved.css","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('sky-counter-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Saved copy first; the network is only a fallback for something not saved.
// The files are the same for everybody, so query strings and Vary headers are ignored:
// without that, a host that sends "Vary: Origin" makes the saved script fail to match.
const ANY = { ignoreSearch: true, ignoreVary: true };
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith(
    caches.match(request, ANY)
      .then((hit) => hit || (request.mode === 'navigate' ? caches.match('index.html', ANY) : undefined))
      .then((hit) => hit || fetch(request)),
  );
});
