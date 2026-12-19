// Service worker de AranduMed: guarda la app para abrir rápido y sin conexión.
// Las preguntas se guardan aparte (IndexedDB); los datos de Supabase nunca se cachean acá.
const CACHE = 'arandumed-v11';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'vendor/supabase-2.45.4.min.js', 'flashcards.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('arandumed') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.hostname.endsWith('supabase.co')) return;
  if (u.origin === location.origin && u.pathname.includes('/dosis/')) return; // Dosis tiene su propio service worker
  const isPage = e.request.mode === 'navigate' || u.pathname.endsWith('.html') || u.pathname.endsWith('config.js');
  if (isPage) {
    // Primero la red (para recibir actualizaciones); si no hay conexión, la copia guardada.
    // cache:'no-cache' evita la copia de hasta 10 minutos que guarda el navegador (GitHub Pages)
    // Si la página se mudó (redirección al dominio propio), el navegador sigue la redirección solo.
    e.respondWith(fetch(new Request(e.request, { cache: 'no-cache' })).then(r => { if (r.redirected) return Response.redirect(r.url, 302); if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  } else if (u.origin === location.origin || u.hostname.includes('jsdelivr') || u.hostname.includes('fonts.g')) {
    // Íconos, librerías y fuentes: primero la copia guardada.
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return res; })));
  }
});

// Notificaciones: recordatorio diario y avisos de duelos
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'AranduMed', {
    body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: d.tag || 'arandumed', renotify: true,
    data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    const w = ws.find(x => x.url.startsWith(self.registration.scope) && !x.url.includes('/dosis/'));
    if (w) { w.postMessage({ t: 'open', url }); return w.focus(); }
    return clients.openWindow(url);
  }));
});
