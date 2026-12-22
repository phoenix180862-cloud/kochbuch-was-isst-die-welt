/* „Was isst die Welt?“ – Offline-Speicher: einmal geöffnete Seiten und Küchen funktionieren auch ohne Netz */
const STAND = 'weltkochbuch-20261223-0030';
const KERN = ['./', 'index.html', 'frei-config.js?v=20261223-0030', 'css/app.css?v=20261223-0030', 'css/optik2.css?v=20261223-0030', 'js/kuechen.js?v=20261223-0030', 'js/muster.js?v=20261223-0030',
  'js/bilder.js?v=20261223-0030', 'js/zeichnungen.js?v=20261223-0030', 'js/fotos.js?v=20261223-0030', 'js/ki.js?v=20261223-0030', 'js/einkauf-app.js?v=20261223-0030', 'js/sprache.js?v=20261223-0030', 'js/alkoholfrei.js?v=20261223-0030', 'js/app.js?v=20261223-0030', 'daten/index.js?v=20261223-0030', 'lib/tw-version.js?v=20261223-0030', 'manifest.json', 'icon-192.png', 'bilder/loeffel.svg', 'bilder/tw-logo-original.png', 'bilder/tw-logo-original-dunkel.png'];
/* Fotos liegen in einem eigenen Speicher, der eine neue Version übersteht (sonst lüde jedes Update alle Bilder neu).
   Werden Fotos ersetzt, hier die Nummer hochzählen. */
const FOTOS = 'weltkochbuch-fotos-1';
self.addEventListener('install', e => { e.waitUntil(caches.open(STAND).then(c => c.addAll(KERN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('weltkochbuch-') && k !== STAND && k !== FOTOS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.hostname === 'generativelanguage.googleapis.com') return;
  if (url.searchParams.has('twv')) return; // Versionsprüfung (lib/tw-version.js) immer direkt vom Server, nie speichern
  e.respondWith(caches.match(e.request).then(treffer => treffer || fetch(e.request).then(antwort => {
    if (antwort.ok && (url.origin === location.origin || url.hostname.endsWith('gstatic.com') || url.hostname.endsWith('googleapis.com'))) {
      const kopie = antwort.clone(); caches.open(url.pathname.includes('/bilder/foto/') ? FOTOS : STAND).then(c => c.put(e.request, kopie));
    }
    return antwort;
  }).catch(() => caches.match('index.html'))));
});
