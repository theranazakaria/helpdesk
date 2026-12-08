// Minimal service worker: shows notifications (works on phones) and focuses the app when one is tapped. No caching.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.indexOf('/app') > -1 && 'focus' in c) return c.focus(); }
    return self.clients.openWindow('/app/dashboard');
  }));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || 'CIT Office Desk', { body: d.body || '', icon: '/icon.svg', badge: '/icon.svg', tag: d.tag || 'cit' }));
});
