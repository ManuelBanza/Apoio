/* Guarda a aplicação para abrir sem Internet. Os artigos ficam na base de dados do navegador. */
const C = 'pulso-2', F = ['./index.html', './manifest.webmanifest', './icone.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || /^\/(proxy|ponte\.js|dados|ligado)/.test(u.pathname)) return;
  const nav = e.request.mode === 'navigate';
  if (!nav && !F.some(f => u.pathname.endsWith(f.slice(1)))) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(nav ? './index.html' : e.request, k)); } return r; })
    .catch(() => caches.match(nav ? './index.html' : e.request)));
});
