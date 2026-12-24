/* „Was isst die Welt?“ – Fotos und Einband-Kacheln (ab 2.0.0)
   KB.FOTOS (daten/fotos.js, erzeugt von werkstatt/werkzeug/fotos_bauen.py):
     { "<rezept-id>": { t: 1, k: 1, s: [3, 4, 7] } }   t = Titelbild, k = kleines Titelbild, s = Schritte (ab 1) mit Foto
   KB.hatFoto(id[, schritt])   · KB.fotoUrl(id[, schritt])
   KB.titelbild(rezept, hintergrund[, klein]) → Foto, sonst Kachel im Fliesenmuster der Küche in den Farben des Gerichts
   (ersetzt die gezeichneten Gerichte aus bilder.js – die bleiben als Datei erhalten, werden aber nicht mehr gezeigt). */
(function () {
  const KB = window.KB = window.KB || {};
  KB.FOTOS = KB.FOTOS || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  KB.hatFoto = function (id, schritt) {
    const e = KB.FOTOS[id]; if (!e) return false;
    return schritt ? (e.s || []).indexOf(schritt) >= 0 : !!e.t;
  };
  /* ohne Versionsstempel: der Offline-Speicher hält Fotos über Updates hinweg (sw.js, Speicher FOTOS) */
  /* klein = true: kleines Titelbild (k.webp, 640 px) für Karten und Einbände, wenn es eines gibt */
  KB.fotoUrl = (id, schritt, klein) => 'bilder/foto/' + id + '/' + (schritt ? 's' + schritt : (klein && (KB.FOTOS[id] || {}).k ? 'k' : 't')) + '.webp';
  /* Einband-Fotos der Bücher (daten/einband.js, erzeugt von werkstatt/werkzeug/einband_bauen.py): { "<buch-id>": 1 }
     groß für den Buch-Aufschlag, klein („-k“) für die Bücher auf der Startseite */
  KB.EINBAND = KB.EINBAND || {};
  KB.hatEinband = id => !!KB.EINBAND[id];
  KB.einbandUrl = (id, klein) => 'bilder/einband/' + id + (klein ? '-k' : '') + '.webp';
  KB.fotoAnzahl = () => Object.keys(KB.FOTOS).filter(id => KB.FOTOS[id].t).length;
  const MUSTER_ERSATZ = ['raute', 'majolika', 'zellige', 'gitter', 'azulejo', 'sevilla'];
  let lfd = 0;
  /* Kachel: Fliesenmuster (js/muster.js) in drei Farben, als ruhiger Einband ohne Zeichnung */
  KB.kachelbild = function (muster, farben, id, grund) {
    const f = (farben && farben.length >= 3) ? farben : ['#e8dcc8', '#8a6a3a', '#c41e1e'];
    const m = muster && KB.MUSTER && KB.MUSTER.indexOf(muster) >= 0 ? muster : MUSTER_ERSATZ[Math.abs(hash(id || '')) % MUSTER_ERSATZ.length];
    return `<span class="kachelbild" style="background:${esc(grund || f[1])}">${KB.fliese ? KB.fliese(m, [f[0], f[1], f[2]], 'k' + (lfd++)) : ''}</span>`;
  };
  function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
  KB.titelbild = function (r, hintergrund, klein) {
    const id = r.id || '';
    if (KB.hatFoto(id)) return `<img class="foto" src="${KB.fotoUrl(id, 0, klein)}" alt="${esc(r.name || r.n || '')}" loading="lazy" decoding="async">`;
    const k = KB.KUECHE && KB.KUECHE[r.kueche || r.k];
    return KB.kachelbild(r.muster || (k && k.muster), r.farben || r.fa, id);
  };
  /* Foto zu einem Schritt (oder leer) */
  KB.schrittfoto = function (r, nr) {
    return KB.hatFoto(r.id, nr) ? `<img class="foto" src="${KB.fotoUrl(r.id, nr)}" alt="Schritt ${nr}: ${esc((r.schritte[nr - 1] || {}).titel || '')}" loading="lazy" decoding="async">` : '';
  };
})();
