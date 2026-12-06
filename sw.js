/* SAE AutoSim Hub service worker — v19
 * v19: full site review fixes (i18n locale gaps, broken hotlinked images,
 *      menu/cmp/export handlers, dead Google API key removed, devPlan undefined
 *      guard, localized title/og image). Bump on every deploy.
 */
const CACHE = 'sae-autosim-v19';
const PRECACHE = [
  '/',
  '/index.html',
  '/assets/app.js',
  '/assets/styles.css',
  '/manifest.json',
  '/icon.svg',
  '/assets/img/av-l3-sensors.svg',
  '/assets/img/av-l4-sensors.svg',
  '/assets/img/av-l5-architecture.svg',
  '/locales/en.js',
  '/locales/ar.js',
  '/locales/fr.js',
  '/locales/de.js',
  '/locales/ru.js',
  '/locales/zh.js',
  '/locales/hi.js',
  '/locales/ja.js',
  '/locales/ko.js',
  '/sim-engine/integration/bootModules.js',
  '/sim-engine/integration/comparisonPanel.js',
  '/sim-engine/integration/cloudPanel.js',
  '/sim-engine/integration/devPlan.js',
  '/sim-engine/integration/graphSimRunner.js',
  '/sim-engine/integration/labPanel.js',
  '/sim-engine/integration/exportPanel.js',
  '/sim-engine/integration/fullIntegration.js',
  '/sim-engine/integration/navigationManager.js',
  '/sim-engine/integration/newSections.js',
  '/sim-engine/integration/wireUp.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return; // never touch POST/PUT/etc.
  const url = new URL(e.request.url);
  if (e.request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    // network-first for HTML (fresh deployments always win)
    e.respondWith(
      fetch(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      }).catch(() => caches.match(e.request))
    );
  } else if (url.origin === location.origin) {
    // cache-first with network fallback for local static assets
    e.respondWith(
      caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      }))
    );
  }
  // cross-origin (Google Maps, YouTube, CDNs): pass through untouched
});
