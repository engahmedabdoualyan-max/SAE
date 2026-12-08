/* SAE AutoSim Hub service worker — v21
 * v21: clearer/bolder Reference/Case Study tab labels.
 * Bump the cache name on every deploy so returning clients get fresh assets.
 */
const CACHE = 'sae-autosim-v71';
const PRECACHE = [
  '/',
  '/index.html',
  '/assets/constants.js',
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
  '/sim-engine/integration/engineRuns.js',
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
  const isAppScript = url.pathname === '/assets/app.js' || url.pathname.startsWith('/locales/') || url.pathname === '/sw.js';
  if (e.request.mode === 'navigate' || url.pathname.endsWith('.html') || isAppScript) {
    // network-first for HTML and app JS/locales (prevents HTML/JS version mismatch)
    e.respondWith(
      fetch(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      }).catch(() => caches.match(e.request))
    );
  } else if (url.origin === location.origin) {
    // cache-first with network fallback for other local static assets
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
