/* Keeps an offline copy of Cut 77. Upload this next to index.html. */
const CACHE = 'cut77-v1';
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.add(new Request('./', { cache: 'reload' }))).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith('cut77-') && name !== CACHE).map(name => caches.delete(name)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match('./');
    const live = fetch(event.request).then(async response => { if (response.ok) await cache.put('./', response.clone()); return response; });
    if (!saved) return live;
    event.waitUntil(live.catch(() => {}));
    return saved;
  })());
});
