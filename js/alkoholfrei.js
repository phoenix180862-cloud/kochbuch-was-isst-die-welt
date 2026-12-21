/* „Was isst die Welt?“ – Kochen ohne Alkohol (Thomas 21.12.2026)
   Zu jeder alkoholischen Zutat der passende Ersatz – abhängig davon, was gekocht wird (Fleisch, Fisch, vegetarisch, süß, Teig, Asia).
   Grundsatz: Der Standard-Ersatz kommt ganz ohne Alkohol aus (auch kein „alkoholfreier“ Wein, der bis 0,5 % Vol. enthalten darf).
   Rechnet nur mit den Rezeptdaten, ändert sie nie. Kein DOM – läuft auch in Node (Prüfung: werkstatt/werkzeug/alkoholfrei_pruefen.js). */
(function () {
  'use strict';
  const KB = (typeof window !== 'undefined' ? window : globalThis).KB = (typeof window !== 'undefined' ? window : globalThis).KB || {};

  /* ---------- Welche Zutat ist Alkohol? Reihenfolge zählt: Spezielles vor Allgemeinem ---------- */
  const ARTEN = [
    ['vanille', /vanilleextrakt/i, 'Vanilleextrakt', /vanilleextrakt|\bvanille\b/i],
    ['eierlikoer', /eierlikör/i, 'Eierlikör', /eierlikör/i],
    ['limoncello', /limoncello/i, 'Limoncello', /limoncello/i],
    ['mandel', /amaretto/i, 'Amaretto', /amaretto|marsala/i],
    ['orange', /grand marnier|cointreau|orangenlikör|triple sec/i, 'Orangenlikör', /grand marnier|cointreau|orangenlikör/i],
    ['aperol', /\baperol\b|\bcampari\b/i, 'Bitter-Aperitif', /aperol|campari/i],
    ['anis', /\bouzo\b|\barak\b|\brak[iı]\b|pastis\b|pernod/i, 'Anisschnaps', /ouzo|\barak\b|pastis|pernod/i],
    ['kirsch', /kirschwasser|\bkirsch\b(?!-)/i, 'Kirschwasser', /kirschwasser|\bkirsch\b/i],
    ['himbeer', /himbeergeist/i, 'Himbeergeist', /himbeergeist/i],
    ['mirin', /\bmirin\b/i, 'Mirin', /\bmirin\b/i],
    ['shaoxing', /shaoxing/i, 'Shaoxing-Reiswein', /shaoxing|reiswein/i],
    ['reiswein', /\breiswein\b/i, 'Reiswein', /reiswein/i],
    ['sake', /\bsake\b/i, 'Sake', /\bsake\b/i],
    ['schaum', /prosecco|champagner|\bsekt\b|crémant/i, 'Sekt', /prosecco|champagner|\bsekt\b/i],
    ['bierhell', /helles bier|weißbier|kaltes bier|\bpils\b|^bier\b/i, 'helles Bier', /bier(?:e|es)?\b/i],
    ['bierdunkel', /dunkles (?:bier|ale)|malzbier|\bstout\b/i, 'dunkles Bier', /bier(?:e|es)?\b|\bale\b/i],
    ['rot', /rotwein(?!essig)|lambrusco/i, 'Rotwein', /rotwein(?!essig)|lambrusco|\bwein\b/i],
    ['weiss', /weißwein(?!essig)|riesling/i, 'Weißwein', /weißwein(?!essig)|riesling|\bwein\b/i],
    ['wermut', /wermut|noilly/i, 'Wermut', /wermut|noilly/i],
    ['suesswein', /portwein|madeira|marsala|vin santo|cream sherry|halbtrockener sherry|sherry, halbtrocken/i, 'Süßwein', /portwein|madeira|marsala|vin santo|sherry/i],
    ['sherry', /sherry(?!-?\s?essig)/i, 'Sherry', /sherry(?!-?\s?essig)/i],
    ['rum', /\brum\b/i, 'Rum', /\brum\b/i],
    ['brand', /cognac|brandy|weinbrand|calvados|armagnac|whisk|orujo|birnenbrand/i, 'Weinbrand', /cognac|brandy|weinbrand|calvados|whisk|orujo|birnenbrand/i],
    ['klar', /pisco|cachaça|wodka|branntwein(?!essig)|\bgin\b|tequila|aquavit/i, 'klarer Schnaps', /pisco|cachaça|wodka|branntwein|schnaps/i]
  ];
  const NIE = /^(?:roter |weißer |milder |gereifter )?[a-zäöüß\- ]*essig\b|sakelees|sake-kasu|holz(?:chunks|stücke)|marmelade|konfitüre/i;
  /* Steht im Namen schon eine Möglichkeit ohne Alkohol („Rum oder Milch“), nehmen wir genau die */
  const FREI_IM_NAMEN = /^(?:(?:ein |starker |kalter? |rote[rs]? )*)(?:brühe|rindsuppe|wasser|mineralwasser mit kohlensäure|milch|kaffee|orangensaft|orangenblütenwasser|granatapfelsaft|apfelsaft|1 pck\. vanillezucker|abgeriebene zitronenschale)$/i;
  function art(name) {
    const n = String(name || '');
    if ((NIE.test(n) && !/ oder /.test(n)) || /^[a-zäöüß]+- oder [a-zäöüß]*essig/i.test(n)) return null;   /* „Champagner- oder Weißweinessig“ ist Essig */
    /* Was zuerst dasteht, gilt: „Weißwein oder helles Bier“ → Weißwein */
    let best = null, wo = 1e9;
    ARTEN.forEach(([id, re]) => { const m = re.exec(n); if (m && m.index < wo) { best = id; wo = m.index; } });
    return best;
  }

  /* ---------- Mengen ---------- */
  const ML = { ml: 1, cl: 10, l: 1000, EL: 15, TL: 5, g: 1, Schuss: 20, Tasse: 200, Dose: 330 };
  const alsMl = (m, e) => m == null ? null : m * (ML[e] || 0) || null;
  /* flüssig: Milliliter in eine küchentaugliche Angabe */
  function fl(ml, name, hinweis) {
    if (ml < 1.2) return { menge: 1, einheit: 'Spritzer', name, hinweis: hinweis || '' };
    if (ml < 12) return { menge: Math.max(.25, Math.round(ml / 5 * 4) / 4), einheit: 'TL', name, hinweis: hinweis || '' };
    if (ml < 48) return { menge: Math.round(ml / 15 * 2) / 2 || .5, einheit: 'EL', name, hinweis: hinweis || '' };
    return { menge: Math.round(ml / 5) * 5, einheit: 'ml', name, hinweis: hinweis || '' };
  }
  const zucker = g => g < 1.2 ? { menge: 1, einheit: 'Prise', name: 'Zucker', hinweis: '' }
    : g < 12 ? { menge: Math.max(.25, Math.round(g / 4 * 4) / 4), einheit: 'TL', name: 'Zucker', hinweis: '' }
      : { menge: Math.round(g / 5) * 5, einheit: 'g', name: 'Zucker', hinweis: '' };

  /* ---------- Zusammenhang des Gerichts ---------- */
  const TEIG = ['kuchen', 'gebaeck', 'brot'];
  const ASIEN = ['china', 'japan', 'korea', 'vietnam', 'thailand', 'indonesien-malaysia', 'philippinen'];
  function lage(r) {
    const suess = r.hauptkategorie === 'suess' || TEIG.includes(r.gang) || r.gang === 'dessert';
    const veg = ['vegetarisch', 'vegan'].includes(r.hauptkategorie), fisch = r.hauptkategorie === 'fisch';
    const gefl = ['huhn', 'pute', 'ente', 'gans'].includes(r.fleischsorte), hell = ['kalb', 'schwein', 'kaninchen'].includes(r.fleischsorte);
    return {
      suess, veg, fisch, asien: ASIEN.includes(r.kueche), teig: TEIG.includes(r.gang),
      fond: veg ? 'Gemüsebrühe' : fisch ? 'Fischfond' : gefl ? 'Geflügelfond' : 'Rinderfond',
      brueheHell: veg ? 'Gemüsebrühe' : fisch ? 'Fischfond' : (gefl || hell) ? 'Geflügelbrühe' : 'Fleischbrühe',
      dashi: r.hauptkategorie === 'vegan' || r.hauptkategorie === 'vegetarisch' ? 'Kombu-Dashi oder Wasser' : 'Dashi oder Wasser'
    };
  }
  const SPUREN = 'enthält bis 0,5 % Vol.';

  /* ---------- Die Mischungen: (ml, Lage) → { z: Zutaten, tipp, auch } ---------- */
  const MIX = {
    vanille: ml => ({ z: [{ menge: Math.max(.25, Math.round(ml / 5 * .5 * 4) / 4), einheit: 'Stück', name: 'Vanilleschote', hinweis: 'nur das ausgekratzte Mark' }],
      tipp: 'Vanilleextrakt ist mit Alkohol angesetzt. Das Mark der Schote bringt dasselbe Aroma ohne.', auch: '1 Pck. Vanillezucker je Teelöffel oder Vanillepaste ohne Alkohol' }),
    eierlikoer: ml => ({ z: [fl(ml, 'dicke Vanillesauce, kalt', 'selbst gekocht oder fertig, ohne Alkohol')],
      tipp: 'Die Sauce soll so dick vom Löffel laufen wie Eierlikör; zu fest geratene mit einem Schluck Milch glatt rühren.', auch: 'Kondensmilch mit einem Eigelb zur Rose abgezogen und Vanille' }),
    limoncello: ml => ({ z: [fl(ml * .4, 'Zitronensaft'), fl(ml * .6, 'Zuckersirup', 'Zucker und Wasser 1:1 aufgekocht, abgekühlt'), { menge: 1, einheit: 'TL', name: 'abgeriebene Bio-Zitronenschale', hinweis: '' }],
      tipp: 'Die Schale bringt das Zitronenöl, das im Likör steckt – nicht weglassen.', auch: 'Zitronensirup, mit Wasser etwas gestreckt' }),
    mandel: ml => ({ z: [fl(ml * .5, 'Mandelsirup'), fl(ml * .5, 'Wasser oder Espresso')],
      tipp: 'Mandelsirup ist sehr süß. Lieber knapp anfangen und den Zucker im Rezept etwas zurücknehmen.', auch: '1–2 Tropfen Bittermandel-Aroma in Apfelsaft' }),
    orange: ml => ({ z: [fl(ml, 'Orangensaft', 'am besten frisch gepresst'), { menge: 1, einheit: 'TL', name: 'abgeriebene Bio-Orangenschale', hinweis: '' }],
      tipp: 'Den Saft bei größeren Mengen auf die Hälfte einkochen, dann schmeckt er kräftig wie Likör.', auch: 'Orangensirup, mit Wasser etwas gestreckt' }),
    aperol: ml => ({ z: [fl(ml, 'Bitterorangen-Sirup ohne Alkohol')], tipp: 'Sirup ist süßer als Aperitif: mit mehr Sprudel und einer Orangenscheibe auffüllen.', auch: 'Blutorangensaft mit einem Schuss Tonic Water' }),
    anis: (ml, l) => ({ z: [fl(ml * .9, l.brueheHell), fl(ml * .1, 'Zitronensaft'), { menge: Math.max(.25, Math.round(ml / 50 * 4) / 4), einheit: 'TL', name: 'Fenchelsamen oder Anis', hinweis: 'im Mörser zerstoßen' }],
      tipp: 'Die Samen kurz im heißen Fett anrösten, dann ablöschen – so kommt das Anisaroma richtig heraus.', auch: 'fein gehacktes Fenchelgrün oder ein Sternanis zum Mitkochen' }),
    kirsch: (ml, l) => l.suess
      ? ({ z: [fl(ml, 'Sauerkirschsaft'), { menge: 1, einheit: 'Tropfen', name: 'Bittermandel-Aroma', hinweis: 'ohne Alkohol, sparsam' }], tipp: 'Der Saft färbt helle Cremes rosa. Soll die Creme weiß bleiben, nimm hellen Traubensaft.', auch: 'der Saft aus dem Kirschglas' })
      : ({ z: [fl(ml, 'klarer Apfelsaft')], tipp: 'Kalten Saft mit der Speisestärke glatt rühren und erst dann zugeben.', auch: 'Birnensaft' }),
    himbeer: ml => ({ z: [fl(ml, 'Himbeersaft oder Orangensaft')], tipp: '', auch: 'Himbeersirup, mit Wasser gestreckt' }),
    mirin: (ml, l) => ({ z: [fl(ml * .85, 'Wasser'), zucker(ml * .33)].concat(ml >= 25 ? [fl(ml * .05, 'Reisessig')] : []),
      tipp: 'Den Zucker ganz auflösen, dann glänzt die Sauce wie mit Mirin.', auch: 'klarer Apfelsaft, etwas eingekocht (dann ohne Zucker)' }),
    shaoxing: (ml, l) => ({ z: [fl(ml * .9, l.veg ? 'Gemüsebrühe' : 'Geflügelbrühe'), fl(ml * .08, 'Reisessig'), zucker(ml * .03)],
      tipp: ml > 100 ? 'Für die dunkle, nussige Tiefe zusätzlich 1 EL dunkle Sojasauce zugeben und dafür am Salz sparen.' : 'Bei Marinaden zusätzlich eine Scheibe Ingwer einlegen, sie nimmt den strengen Fleisch- und Fischgeruch.', auch: 'klarer Apfelsaft mit ein paar Tropfen Reisessig' }),
    reiswein: ml => ({ z: [fl(ml * .9, 'klarer Apfelsaft'), fl(ml * .1, 'Reisessig')], tipp: 'Apfelsaft bräunt schnell: beim Braten die Hitze im Auge behalten.', auch: 'Wasser mit etwas Reisessig und einer Prise Zucker' }),
    sake: (ml, l) => ({ z: [fl(ml * .9, ml < 48 ? 'Wasser' : l.dashi), fl(ml * .1, 'Reisessig')],
      tipp: l.fisch ? 'Bei Fisch zusätzlich 1–2 Scheiben Ingwer mitgeben; sie nehmen den Fischgeruch, wie es sonst der Sake tut.' : 'Sake bringt vor allem Würze und Säure – Dashi und Reisessig zusammen kommen dem am nächsten.', auch: 'heller Traubensaft, halb mit Wasser gestreckt' }),
    schaum: ml => ({ z: [fl(ml * .5, 'heller Traubensaft', 'gut gekühlt'), fl(ml * .5, 'Mineralwasser mit viel Kohlensäure', 'gut gekühlt')], tipp: 'Erst direkt vor dem Servieren mischen, sonst ist der Sprudel weg.', auch: 'alkoholfreier Sekt (' + SPUREN + ')' }),
    bierhell: (ml, l) => l.teigbad
      ? ({ z: [fl(ml, 'Mineralwasser mit viel Kohlensäure', 'eiskalt')], tipp: 'Eiskalt und erst ganz zum Schluss einrühren: Die Bläschen machen die Kruste knusprig.', auch: 'alkoholfreies Bier 1:1 (' + SPUREN + ')' })
      : ({ z: [fl(ml * .85, l.brueheHell), fl(ml * .1, 'klarer Apfelsaft'), fl(ml * .05, 'Zitronensaft')], tipp: 'Offen etwas einkochen lassen, dann kommt die leicht malzige Süße des Apfelsafts durch.', auch: 'alkoholfreies Bier 1:1 (' + SPUREN + ')' }),
    bierdunkel: (ml, l) => l.suess || l.teig
      ? ({ z: [fl(ml * .95, 'Wasser', 'lauwarm'), fl(ml * .07, 'Zuckerrübensirup')], tipp: 'Der Rübensirup bringt Farbe und Malzton in den Teig.', auch: 'Malztrunk 1:1 (' + SPUREN + ')' })
      : ({ z: [fl(ml * .92, l.fond), fl(ml * .04, 'Zuckerrübensirup'), fl(ml * .04, 'Balsamico')], tipp: 'Rübensirup ersetzt das Malz, Balsamico die herbe Note. Erst zum Schluss salzen.', auch: 'alkoholfreies dunkles Bier oder Malztrunk 1:1 (' + SPUREN + ')' }),
    rot: (ml, l) => {
      const auch = 'alkoholfreier Rotwein 1:1 (' + SPUREN + ')';
      if (l.suess) return { z: [fl(ml * .92, 'roter Traubensaft'), fl(ml * .08, 'Zitronensaft')], tipp: 'Traubensaft ist süßer als Wein: bei Teig, Sirup und Guss etwa ein Viertel des Zuckers weglassen.', auch: 'Sauerkirschsaft oder ' + auch };
      if (ml >= 200) return { z: [fl(ml * .68, l.fond, 'ungesalzen'), fl(ml * .26, 'roter Traubensaft'), fl(ml * .06, 'Rotweinessig'), { menge: Math.max(1, Math.round(ml / 250 * 2) / 2), einheit: 'TL', name: 'Tomatenmark', hinweis: 'im Ansatz mit anrösten' }],
        tipp: 'Fond gibt Tiefe, Traubensaft die Frucht, Essig die Säure. Erst nach dem Einkochen salzen.', auch };
      return { z: [fl(ml * .92, l.fond, 'ungesalzen'), fl(ml * .08, 'Balsamico')].concat(ml >= 100 ? [{ menge: .5, einheit: 'TL', name: 'Tomatenmark', hinweis: 'im Ansatz mit anrösten' }] : []),
        tipp: 'Erst mit dem Balsamico ablöschen, kurz einkochen, dann den Fond dazu.', auch: 'Granatapfelsaft oder ' + auch };
    },
    weiss: (ml, l) => {
      const auch = 'alkoholfreier trockener Weißwein 1:1 (' + SPUREN + ')';
      if (l.fondue) return { z: [fl(ml * .86, 'Gemüsebrühe', 'mild, ungesalzen'), fl(ml * .14, 'Zitronensaft')], tipp: 'Die Säure ist hier Pflicht: Sie hält den Käse glatt, damit er nicht klumpt oder Fäden zieht.', auch: 'klarer Apfelsaft halb und halb mit Brühe, plus Zitronensaft' };
      if (l.suess) return { z: [fl(ml * .9, 'heller Traubensaft'), fl(ml * .1, 'Zitronensaft')], tipp: 'Traubensaft bringt Süße mit – den Zucker im Rezept erst nach dem Probieren ganz zugeben.', auch: 'klarer Apfelsaft oder ' + auch };
      if (ml >= 150) return { z: [fl(ml * .77, l.brueheHell, 'ungesalzen'), fl(ml * .15, 'heller Traubensaft'), fl(ml * .08, 'Zitronensaft')], tipp: 'Den Zitronensaft erst gegen Ende zugeben und abschmecken; bei Sahnesaucen vor der Sahne, dann flockt nichts.', auch };
      return { z: [fl(ml * .9, l.brueheHell, 'ungesalzen'), fl(ml * .1, 'Zitronensaft')], tipp: 'Mit der Brühe ablöschen und einkochen, den Zitronensaft zum Schluss nach Geschmack; bei Sahnesaucen vor der Sahne.', auch: 'milder Weißweinessig statt Zitrone oder ' + auch };
    },
    wermut: (ml, l) => ({ z: [fl(ml * .9, l.brueheHell, 'ungesalzen'), fl(ml * .1, 'Zitronensaft'), { menge: 1, einheit: 'Prise', name: 'Fenchelsamen', hinweis: 'zerstoßen, für die Kräuternote' }], tipp: 'Wermut ist Wein mit Kräutern: Statt Fenchel passen auch etwas Estragon oder Thymian.', auch: 'heller Traubensaft mit einem Spritzer Zitrone' }),
    suesswein: (ml, l) => l.suess
      ? ({ z: [fl(ml * .92, l.weinHell ? 'heller Traubensaft' : 'roter Traubensaft'), fl(ml * .08, 'Zitronensaft')], tipp: 'Bei größeren Mengen den Saft um ein Drittel einkochen, dann wird er sirupartig wie Süßwein.', auch: 'Orangensaft' })
      : ({ z: [fl(ml * .55, l.fond, 'ungesalzen'), fl(ml * .37, 'roter Traubensaft'), fl(ml * .08, 'Balsamico')], tipp: 'Kräftig einkochen lassen, bis die Sauce leicht glänzt – das bringt die Fülle von Portwein und Madeira.', auch: 'eingekochter Pflaumen- oder Johannisbeersaft mit Fond' }),
    sherry: (ml, l) => l.asien ? MIX.reiswein(ml, l) : l.suess ? MIX.suesswein(ml, l)
      : ({ z: [fl(ml * .8, l.brueheHell, 'ungesalzen'), fl(ml * .1, 'klarer Apfelsaft'), fl(ml * .1, 'Apfelessig')], tipp: 'Sparsam mit dem Essig beginnen und nachwürzen.', auch: 'Brühe mit etwas Sherryessig' }),
    rum: (ml, l) => ({ z: [fl(ml, 'naturtrüber Apfelsaft')].concat(ml >= 12 ? [{ menge: Math.min(4, Math.max(1, Math.round(ml / 25))), einheit: 'Tropfen', name: 'Rum-Aroma ohne Alkohol', hinweis: 'Zutatenliste prüfen; kann auch entfallen' }] : []),
      tipp: ml < 50 ? '' : 'Bei Sirup und zum Tränken den Apfelsaft auf die Hälfte einkochen, dafür die doppelte Menge ansetzen.', auch: 'Orangensaft, für Schokoladiges auch starker Kaffee' }),
    brand: (ml, l) => l.suess
      ? ({ z: [fl(ml, 'naturtrüber Apfelsaft')], tipp: 'Eine Prise Zimt oder etwas Vanille rundet ab. Zum Tränken den Saft vorher einkochen.', auch: 'Birnensaft oder heller Traubensaft' })
      : ({ z: [fl(ml * .7, l.brueheHell, 'ungesalzen'), fl(ml * .22, 'klarer Apfelsaft'), fl(ml * .08, 'Apfelessig')], tipp: 'Damit den Bratensatz lösen und fast ganz einkochen lassen.', auch: 'heller Traubensaft mit einem Spritzer Essig' }),
    klar: (ml, l) => l.teigbad || l.teig
      ? ({ z: [fl(ml, 'milder Weißweinessig')], tipp: 'Der Essig sorgt für Blasen und eine Kruste, die wenig Fett zieht. Nach dem Ausbacken schmeckt man ihn nicht.', auch: 'Zitronensaft' })
      : ({ z: [fl(ml * .8, l.brueheHell), fl(ml * .2, 'Limettensaft')], tipp: '', auch: 'einfach weglassen' })
  };

  /* ---------- Einzelfälle, in denen die Regel nicht passt (Rezept → Art → fertige Lösung) ---------- */
  const G = (menge, einheit, name, hinweis = '') => ({ menge, einheit, name, hinweis });
  const SONDER = {
    'deutsch-weisswurstfruehstueck': { bierhell: { z: [G(4, 'Stück', 'große Gläser Apfelschorle', '0,5 l pro Person, gut gekühlt')], tipp: '', auch: 'Weißbier mit der Angabe 0,0 %' } },
    'deutsch-obatzda': { bierhell: { z: [G(2, 'EL', 'Milch', 'je nach Konsistenz etwas mehr')], tipp: 'Eine Prise Kümmel mehr ersetzt die Würze des Biers.', auch: 'Gemüsebrühe, kalt' } },
    'deutsch-bayerische-brotzeit-brettl-mit-obatzda': { bierhell: { z: [G(3, 'EL', 'Milch', 'je nach Konsistenz etwas mehr')], tipp: 'Eine Prise Kümmel mehr ersetzt die Würze des Biers.', auch: 'Gemüsebrühe, kalt' } },
    'usa-smoked-beer-can-chicken': { bierhell: { z: [G(1, 'Stück', 'Dose Limonade oder Apfelschorle, 0,33 l', 'halb abgegossen')], tipp: 'Die Flüssigkeit in der Dose dampft das Hähnchen nur von innen – Limonade erledigt das genauso.', auch: 'Hähnchenständer mit einem Becher Brühe' } },
    'britisch-irisch-trifle': { suesswein: { z: [G(100, 'ml', 'Orangensaft')], tipp: '', auch: 'heller Traubensaft' } },
    'italien-emilia-burger-bottura': { rot: { z: [G(250, 'ml', 'roter Traubensaft'), G(220, 'ml', 'Wasser'), G(2, 'EL', 'Rotweinessig')], tipp: 'Der Sud dämpft den Cotechino nur, darum genügt hier Saft mit Wasser.', auch: 'alkoholfreier Rotwein (' + SPUREN + ')' } },
    'italien-sarde-in-saor': { weiss: { z: [G(90, 'ml', 'Gemüsebrühe'), G(2, 'TL', 'Zitronensaft')], tipp: '', auch: 'heller Traubensaft, dann ohne Zucker' } },
    'polen-paczki': { rum: { z: [G(1, 'EL', 'milder Weißweinessig')], tipp: 'Wie der Schnaps hält er das Fett aus dem Teig; nach dem Ausbacken schmeckt man ihn nicht.', auch: 'Zitronensaft' } },
    'peru-leche-de-tigre': { klar: { z: [G(2, 'EL', 'Fischfond, kalt'), G(1, 'EL', 'Limettensaft')], tipp: '', auch: 'einfach weglassen' } }
  };

  /* Hinweise, in denen Alkohol steckt, obwohl die Zutat selbst keiner ist (Rosinen „in Rum eingeweicht“, Würzbasis mit Sake) */
  const HINWEIS_REZ = {
    'japan-tonkotsu-ramen|Tare (Würzbasis)': '3 EL Sojasauce, 2 EL Wasser, 1 TL Zucker, ½ TL Reisessig und 1 TL Salz kurz aufkochen und abkühlen',
    'japan-toro-nigiri-jiro|Nikiri': 'Rezept „Nikiri und Tsume“ ohne Alkohol; ersatzweise Sojasauce mit etwas Wasser, Zucker und einem Spritzer Reisessig aufgekocht und abgekühlt'
  };
  const einweichen = h => String(h)
    .replace(/in lauwarmem Wasser oder Rum/i, 'in lauwarmem Wasser').replace(/(in (?:\d+ EL )?)Rum oder (Apfelsaft|Wasser)/i, '$1$2').replace(/(in (?:\d+ EL )?)Rum\b/i, '$1Apfelsaft');

  /* ---------- Rezept umrechnen ---------- */
  const aufTeig = (r, name) => /wein|bier|branntwein|cachaça/i.test(name) && r.schritte && r.schritte.some(s => s.aktion === 'frittieren' || /ausbackteig|bierteig|backteig/i.test(s.titel + ' ' + s.text));
  function ersatz(z, r) {
    const a = art(z.name);
    if (!a) return null;
    const label = String(z.name).replace(/\s*\(.*?\)/g, '').trim();
    const s = SONDER[r.id] && SONDER[r.id][a];
    if (s) return { art: a, label, ...s };
    const teile = String(z.name).replace(/\s*\([^)]*\)/g, '').split(/ oder /);
    const frei = teile.length > 1 && teile.map(t => t.trim()).find(t => FREI_IM_NAMEN.test(t));
    if (frei) return a === 'vanille' && /vanillezucker/i.test(frei) ? { art: a, label: 'Vanilleextrakt', z: [G(1, 'Pck.', 'Vanillezucker')], tipp: '', auch: 'Mark einer halben Vanilleschote' }
      : { art: a, label: teile.filter(t => t.trim() !== frei).join(' oder ').trim(), z: [{ menge: z.menge, einheit: z.einheit, name: /^brühe$/i.test(frei) ? 'Brühe' : frei, hinweis: '' }], tipp: '', auch: '' };
    const ml = alsMl(z.menge, z.einheit) || 15, l = lage(r);
    l.teigbad = (a === 'bierhell' || a === 'klar') && aufTeig(r, z.name);
    l.fondue = /fondue/.test(r.id);
    l.weinHell = /marsala|sherry|santo/i.test(z.name);
    return { art: a, label, ...MIX[a](ml, l) };
  }
  /* „kräftiger trockener Rotwein“ → „Rotwein“, „Marsala oder Amaretto für den Kaffee“ bleibt lesbar */
  const kurz = l => String(l).split(',')[0].replace(/(^| oder )(?:[a-zäöüß]+ )+(?=[A-ZÄÖÜ])/g, '$1').replace(/ (?:zum|für) .*$/, '');
  const mengeWort = z => z.menge == null ? '' : z.menge + ' ' + z.einheit;
  const cache = {};
  /* liefert { r: Rezept ohne Alkohol, funde: [...] }; r.schritte[i].ohne = Hinweistext für diesen Schritt */
  function umrechnen(r) {
    if (cache[r.id] && cache[r.id].von === r) return cache[r.id].erg;
    const funde = [];
    const zutaten = r.zutaten.map((g, gi) => ({ ...g, liste: g.liste.flatMap(z => {
      const e = ersatz(z, r);
      if (!e) {
        const fest = HINWEIS_REZ[r.id + '|' + z.name];
        const h = fest || (/rosinen/i.test(z.name) && /\brum\b/i.test(z.hinweis || '') ? einweichen(z.hinweis) : null);
        if (!h) return [z];
        funde.push({ art: fest ? 'mirin' : 'rum', label: fest ? 'Sake und Mirin' : 'Rum', nurHinweis: true, gruppe: g.gruppe, z: [], text: fest ? 'die Würzbasis ohne Sake und Mirin (siehe Zutatenliste)' : 'Apfelsaft oder Wasser zum Einweichen', tipp: '', auch: '' });
        return [{ ...z, hinweis: h, ohne: true }];
      }
      funde.push({ ...e, gruppe: g.gruppe, original: z });
      const statt = 'statt ' + kurz(e.label);
      return e.z.map((x, i) => ({ ...x, ohne: true, hinweis: [x.hinweis, i === 0 ? statt : ''].filter(Boolean).join(' · ') }));
    }) }));
    const tippDa = new Set(), gesagt = new Set();
    const schritte = r.schritte.map(s => {
      const text = s.titel + ' ' + s.text + ' ' + (s.tipp || '');
      const saetze = [], gesehen = new Set();
      funde.forEach(f => {
        if (gesehen.has(f.art)) return;
        if (['rot', 'weiss', 'bierhell', 'bierdunkel'].includes(f.art) && ['anrichten', 'garnieren'].includes(s.aktion) && gesagt.has(f.art)) return;   /* „dazu ein Glas Wein“ ist keine Zutat */
        const re = ARTEN.find(a => a[0] === f.art)[3];
        if (!(f.nurHinweis && f.label !== 'Rum' ? /tare|nikiri|sake|mirin/i : re).test(text)) return;
        const gleiche = funde.filter(x => x.art === f.art);
        gesehen.add(f.art); gesagt.add(f.art);
        if (f.nurHinweis && gleiche.length === 1) { saetze.push(`Statt ${f.label}: ${f.text}.`); return; }
        const misch = gleiche.filter(x => !x.nurHinweis);
        const labels = [...new Set(misch.map(x => kurz(x.label)))].join(' und ');
        const namen = [...new Set(misch.flatMap(x => x.z.map(y => y.name)))];
        saetze.push(`Statt ${labels}: ${namen.length > 1 ? namen.slice(0, -1).join(', ') + ' und ' + namen[namen.length - 1] : namen[0]}${misch.length > 1 ? ' – die Mengen stehen in der Zutatenliste beim jeweiligen Teil' : ' – die Mengen stehen in der Zutatenliste'}.`);
        if (misch.length === 1 && misch[0].tipp && !tippDa.has(f.art)) { saetze.push(misch[0].tipp); tippDa.add(f.art); }
      });
      if (saetze.length && (s.aktion === 'flambieren' || /flambier|entzünd|anzünd/i.test(text)) && ['brand', 'rum', 'orange', 'anis', 'klar', 'kirsch'].some(a => gesehen.has(a)))
        saetze.push('Das Flambieren entfällt, ohne Alkohol brennt nichts. Einfach ablöschen und einkochen lassen.');
      return saetze.length ? { ...s, ohne: saetze.join(' ') } : s;
    });
    const erg = { r: { ...r, zutaten, schritte }, funde };
    cache[r.id] = { von: r, erg };
    return erg;
  }

  /* ---------- „Im Glas“: Getränkeempfehlung ohne Alkohol ---------- */
  const GLAS = /wein|bier|pils|sekt|champagner|prosecco|cava|crémant|riesling|burgunder|pinot|chablis|sauvignon|chardonnay|merlot|cabernet|syrah|shiraz|malbec|tempranillo|rioja|chianti|barolo|sangiovese|veltliner|blaufränk|zweigelt|trollinger|silvaner|lemberger|dornfelder|muscadet|sancerre|beaujolais|bordeaux|burgund|rhône|côtes|vinho|albariño|verdejo|retsina|assyrtiko|rosé|lager|stout|\bale\b|\bipa\b|cidre|cider|schnaps|korn\b|aquavit|wodka|whisk|\brum\b|cognac|likör|grappa|ouzo|rak[iı]|arak|sake|soju|makgeolli|shaoxing|baijiu|sherry|portwein|madeira|marsala|vin santo|pisco|tequila|mezcal|margarita|cocktail|mojito|caipirinha|spritz|aperol|campari|gin\b|bourbon|chicha|raksi|chang\b|tongba|primitivo|zinfandel|gewürztraminer|soave|vermentino|pinotage|chenin|carménère|tokaj|furmint|amarone|ribera|garnacha|monastrell|txakoli|fino|manzanilla|sauternes|moscat|dessertwein|obstler|sliwo|slivo|calvados|lambrusco|barbera|nebbiolo|montepulciano|verdicchio|vernaccia|frascati|gavi|fendant|xinomavro|saperavi|tannat|torrontés|kölsch|helles\b|dunkles\b|dunkel\b|banyuls|muscat|muskatell|federweiß|beerenauslese|red stripe|singha|tusker|rotling|crianza|rosado|priorat|\btej\b|glögg|single malt|apfelsecco|zwetsch|schaumw|schluck|weizen|märzen|bock/i;
  function glas(r) {
    if (!r.getraenk || !GLAS.test(r.getraenk)) return null;
    if (TEIG.includes(r.gang) || r.hauptkategorie === 'suess') return 'Kaffee, Tee oder ein Glas naturtrüber Apfelsaft.';
    if (ASIEN.includes(r.kueche)) return 'Grüner Tee oder Jasmintee, kalt oder heiß.';
    if (r.hauptkategorie === 'fisch') return 'Schorle aus hellem Traubensaft mit einem Spritzer Zitrone, gut gekühlt.';
    if (r.hauptkategorie === 'fleisch') return 'Schorle aus rotem Traubensaft oder Johannisbeersaft, gut gekühlt.';
    return 'Apfelschorle oder Mineralwasser mit Zitrone und Minze.';
  }

  /* ---------- Ersatz-Rechner für jedes beliebige Rezept ---------- */
  const RECHNER = [
    ['Rotwein', 'rot'], ['Weißwein', 'weiss'], ['Sekt, Prosecco, Champagner', 'schaum'], ['Portwein, Madeira, Marsala', 'suesswein'], ['Sherry, trocken', 'sherry'], ['Wermut', 'wermut'],
    ['Helles Bier', 'bierhell'], ['Dunkles Bier', 'bierdunkel'],
    ['Rum', 'rum'], ['Weinbrand, Cognac, Whisky', 'brand'], ['Kirschwasser', 'kirsch'], ['Wodka, klarer Schnaps', 'klar'], ['Ouzo, Pastis, Arak', 'anis'],
    ['Orangenlikör', 'orange'], ['Amaretto', 'mandel'], ['Eierlikör', 'eierlikoer'], ['Limoncello', 'limoncello'], ['Aperol, Campari', 'aperol'],
    ['Sake', 'sake'], ['Mirin', 'mirin'], ['Shaoxing-Reiswein', 'shaoxing'], ['Vanilleextrakt', 'vanille']
  ];
  const ZWECK = [['fleisch', 'Fleisch und Soße', { hauptkategorie: 'fleisch', fleischsorte: 'rind' }], ['fisch', 'Fisch und Meeresfrüchte', { hauptkategorie: 'fisch' }], ['veg', 'Gemüse, vegetarisch', { hauptkategorie: 'vegan' }],
    ['suess', 'Dessert und Kuchen', { hauptkategorie: 'suess', gang: 'kuchen' }], ['teig', 'Ausbackteig', { hauptkategorie: 'vegan' }]];
  function rechne(a, zweck, ml) {
    const l = lage(ZWECK.find(x => x[0] === zweck)[2]);
    if (zweck === 'teig') { l.teigbad = true; if (a === 'weiss') a = 'bierhell'; }
    return MIX[a](ml, l);
  }

  KB.alkoholfrei = { art, umrechnen, glas, rechne, RECHNER, ZWECK, GLAS, mengeWort, kurz, hatAlkohol: r => umrechnen(r).funde.length > 0 };
  if (typeof module !== 'undefined') module.exports = KB.alkoholfrei;
})();
