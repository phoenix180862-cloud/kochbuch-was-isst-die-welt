/* „Was isst die Welt?“ – Offline-Speicher: einmal geöffnete Seiten und Küchen funktionieren auch ohne Netz */
const STAND = 'weltkochbuch-20261224-1230';
const KERN = ['./', 'index.html', 'frei-config.js?v=20261224-1230', 'css/app.css?v=20261224-1230', 'css/optik2.css?v=20261224-1230', 'js/kuechen.js?v=20261224-1230', 'js/muster.js?v=20261224-1230',
  'js/bilder.js?v=20261224-1230', 'js/zeichnungen.js?v=20261224-1230', 'js/fotos.js?v=20261224-1230', 'js/ki.js?v=20261224-1230', 'js/einkauf-app.js?v=20261224-1230', 'js/sprache.js?v=20261224-1230', 'js/alkoholfrei.js?v=20261224-1230', 'js/app.js?v=20261224-1230', 'daten/index.js?v=20261224-1230', 'lib/tw-version.js?v=20261224-1230', 'manifest.json', 'icon-192.png', 'bilder/loeffel.svg', 'bilder/tw-logo-original.png', 'bilder/tw-logo-original-dunkel.png'];
/* Fotos liegen in einem eigenen Speicher, der eine neue Version übersteht (sonst lüde jedes Update alle Bilder neu).
   Ein Foto kommt sofort aus dem Gerät; im Hintergrund fragt die App einmal beim Server nach, ob es ersetzt wurde
   (kostet fast nichts, wenn es gleich geblieben ist) – ein getauschtes Bild steht so beim nächsten Ansehen da. */
const FOTOS = 'weltkochbuch-fotos-1';
const fotoGeprueft = new Set();
self.addEventListener('install', e => { e.waitUntil(caches.open(STAND).then(c => c.addAll(KERN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('weltkochbuch-') && k !== STAND && k !== FOTOS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.hostname === 'generativelanguage.googleapis.com') return;
  if (url.searchParams.has('twv')) return; // Versionsprüfung (lib/tw-version.js) immer direkt vom Server, nie speichern
  const istFoto = /\/bilder\/(foto|einband)\//.test(url.pathname); // Rezeptfotos und Einband-Fotos der Bücher
  if (url.origin === location.origin && istFoto) {
    e.respondWith(caches.open(FOTOS).then(c => c.match(e.request).then(treffer => {
      const holen = () => fetch(e.request, { cache: 'no-cache' }).then(a => { if (a.ok) c.put(e.request, a.clone()); return a; });
      if (!treffer) return holen();
      if (!fotoGeprueft.has(url.pathname)) { fotoGeprueft.add(url.pathname); e.waitUntil(holen().catch(() => {})); }
      return treffer;
    })).catch(() => fetch(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(treffer => treffer || fetch(e.request).then(antwort => {
    if (antwort.ok && (url.origin === location.origin || url.hostname.endsWith('gstatic.com') || url.hostname.endsWith('googleapis.com'))) {
      const kopie = antwort.clone(); caches.open(istFoto ? FOTOS : STAND).then(c => c.put(e.request, kopie));
    }
    return antwort;
  }).catch(() => caches.match('index.html'))));
});
