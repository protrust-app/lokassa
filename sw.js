// Service worker LOKASSA : affiche les notifications push et ouvre l'application au toucher.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch { m = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(m.title || 'LOKASSA', {
    body: m.body || '', icon: 'icon.png', badge: 'icon.png', tag: m.tag, data: { url: m.url || '/' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const path = ((e.notification.data && e.notification.data.url) || '/').replace(/^\//, '');
  const url = new URL(path, self.registration.scope).href;  // fonctionne aussi dans un sous-dossier
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) if (c.url.startsWith(self.registration.scope)) { c.focus(); return c.navigate(url); }
    return self.clients.openWindow(url);
  }));
});
