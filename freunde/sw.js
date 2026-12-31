// Lara Fußball, Freunde-Version – Service Worker: immer zuerst online laden, offline aus dem Zwischenspeicher
const C = 'freunde-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const html = r.mode === 'navigate' || /\.html?$|\/$/.test(new URL(r.url).pathname);
  e.respondWith((html ? fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(r)).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r)));
});
