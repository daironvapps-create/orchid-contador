// Guarda la app en el dispositivo para que funcione sin internet.
// Al publicar una versión nueva, cambiar el número de CACHE.
const CACHE = 'orchid-contador-v2';
const FILES = [
  './', './index.html', './manifest.json',
  './icons/emblema.png', './icons/icon-180.png', './icons/icon-192.png',
  './icons/icon-512.png', './icons/icon-maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Primero lo guardado en el dispositivo (abre al instante, con o sin internet).
// Si hay conexión, se descarga la versión nueva en segundo plano para la próxima vez.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const fresh = fetch(e.request)
        .then(r => { if (r && r.ok) cache.put(e.request, r.clone()); return r; })
        .catch(() => null);
      if (cached) { e.waitUntil(fresh); return cached; }
      return (await fresh) || (await cache.match('./index.html')) || Response.error();
    })
  );
});
