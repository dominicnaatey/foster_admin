self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass through all requests
  // For a CMS, we rarely want to cache API responses aggressively in the SW
  // unless we implement a complex strategy.
  // This SW exists primarily to satisfy PWA installation criteria.
});
