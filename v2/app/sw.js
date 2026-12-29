// Keeps a locked copy on the phone, so the app opens without internet and shows the last saved results.
const C = 'nm2-app-baa34953';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'app.bin?v=baa34953', 'app-raw.bin?v=baa34953', 'icon-180.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('nm2-app-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./')));
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
