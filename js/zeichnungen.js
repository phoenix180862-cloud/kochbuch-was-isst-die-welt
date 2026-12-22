/* „Was isst die Welt?“ – Erklär-Zeichnungen und Schritt-Zeichen (ab 2.0.0)
   Stil: klare Strichzeichnung wie in einer guten Anleitung. Strich = currentColor,
   Fläche = var(--z-flaeche), Akzent (Pfeile, Nummern) = var(--z-akz), „richtig“ = var(--z-gut).
   KB.zeichnung(schluessel)  → { titel, svg } oder null   (Rezeptfeld schritte[].technik)
   KB.aktionZeichen(aktion)  → kleines Zeichen für die Art des Schritts (ersetzt die alten Schritt-Bildchen) */
(function () {
  const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const F = 'fill="var(--z-flaeche)" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const A = 'fill="none" stroke="var(--z-akz)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const nr = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" fill="var(--z-akz)"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff" font-family="Source Sans 3, sans-serif">${n}</text>`;
  const txt = (x, y, t, a) => `<text x="${x}" y="${y}" text-anchor="${a || 'middle'}" font-size="11.5" fill="currentColor" font-family="Source Sans 3, sans-serif">${t}</text>`;
  const pfeil = (d, kopf) => `<path d="${d}" ${A}/><path d="${kopf}" ${A}/>`;
  const haken = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="var(--z-gut)"/><path d="M${x - 4} ${y}l3 3.2 5.5-6.2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  const kreuz = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="var(--z-akz)"/><path d="M${x - 3.6} ${y - 3.6}l7.2 7.2M${x + 3.6} ${y - 3.6}l-7.2 7.2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`;
  const svg = (w, h, inhalt) => `<svg viewBox="0 0 ${w} ${h}" role="img">${inhalt}</svg>`;

  const Z = {};

  Z['roulade-wickeln'] = {
    titel: 'Roulade wickeln',
    svg: svg(420, 150, `
      <!-- 1 belegen -->
      <rect x="22" y="14" width="92" height="112" rx="12" ${F}/>
      <rect x="40" y="24" width="18" height="74" rx="7" fill="var(--z-speck)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="66" y="24" width="18" height="74" rx="7" fill="var(--z-speck)" stroke="currentColor" stroke-width="1.8"/>
      <path d="M44 36c6-4 10 4 0 6M70 46c6-4 10 4 0 6M46 62c6-4 10 4 0 6M72 74c6-4 10 4 0 6M92 40c5-3 8 3 0 5M30 56c5-3 8 3 0 5" ${S} stroke-width="1.5"/>
      <rect x="32" y="102" width="72" height="15" rx="7.5" fill="var(--z-gurke)" stroke="currentColor" stroke-width="1.8"/>
      ${nr(22, 16, 1)}${txt(68, 144, 'belegen, Gurke quer')}
      <!-- 2 Seiten einschlagen -->
      <rect x="164" y="14" width="92" height="112" rx="12" ${F}/>
      <path d="M182 16v108M238 16v108" ${S} stroke-dasharray="4 5" stroke-width="1.6"/>
      <rect x="186" y="102" width="48" height="15" rx="7.5" fill="var(--z-gurke)" stroke="currentColor" stroke-width="1.8"/>
      ${pfeil('M150 70c10-12 22-12 32 0', 'M176 62l6 8-10 1')}
      ${pfeil('M270 70c-10-12-22-12-32 0', 'M244 62l-6 8 10 1')}
      ${nr(164, 16, 2)}${txt(210, 144, 'Seiten 2 cm einschlagen')}
      <!-- 3 aufrollen -->
      <path d="M312 78h74c9 0 16 9 16 20s-7 20-16 20h-74" ${F}/>
      <ellipse cx="312" cy="98" rx="13" ry="20" ${F}/>
      <path d="M312 86c5 0 7 6 7 12s-3 10-7 10-5-4-5-9 2-7 5-7 3 3 3 6" ${S} stroke-width="1.5"/>
      <path d="M338 78c5 6 5 34 0 40M366 78c5 6 5 34 0 40" fill="none" stroke="var(--z-akz)" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M338 78l-5-6M338 78l5-6" fill="none" stroke="var(--z-akz)" stroke-width="2" stroke-linecap="round"/>
      ${pfeil('M318 60c12-22 46-24 62-4', 'M372 46l8 10-12 1')}
      ${nr(306, 16, 3)}${txt(352, 144, 'straff aufrollen, binden')}
    `)
  };

  Z['plattieren'] = {
    titel: 'Fleisch klopfen',
    svg: svg(300, 150, `
      <path d="M20 122h260" ${S}/>
      <path d="M40 112c8-12 212-12 220 0 2 4-2 8-8 8H48c-6 0-10-4-8-8Z" fill="var(--z-speck)" stroke="currentColor" stroke-width="2"/>
      <path d="M28 100c30-9 214-9 244 0" ${S} stroke-width="1.6" stroke-dasharray="5 5"/>
      <g transform="rotate(24 150 60)">
        <rect x="124" y="56" width="52" height="30" rx="5" ${F}/>
        <path d="M134 86v-6M144 86v-6M154 86v-6M164 86v-6" ${S} stroke-width="1.5"/>
        <rect x="145" y="-14" width="11" height="70" rx="5" ${F}/>
      </g>
      <path d="M96 84l-8-8M88 96H76M204 96h12M196 84l8-8" ${S} stroke-width="1.6"/>
      ${pfeil('M128 136H66', 'M74 130l-8 6 8 6')}
      ${pfeil('M172 136h62', 'M226 130l8 6-8 6')}
      ${txt(150, 140, '5 mm')}
      ${txt(272, 92, 'Folie', 'end')}
      ${txt(20, 20, 'von der Mitte nach außen', 'start')}
    `)
  };

  Z['anbraten-abstand'] = {
    titel: 'Platz in der Pfanne',
    svg: svg(330, 150, `
      <circle cx="82" cy="66" r="56" ${F}/><circle cx="82" cy="66" r="48" ${S} stroke-width="1.4"/>
      <rect x="44" y="44" width="30" height="16" rx="8" fill="var(--z-speck)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="90" y="44" width="30" height="16" rx="8" fill="var(--z-speck)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="44" y="74" width="30" height="16" rx="8" fill="var(--z-speck)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="90" y="74" width="30" height="16" rx="8" fill="var(--z-speck)" stroke="currentColor" stroke-width="1.8"/>
      ${haken(132, 20)}${txt(82, 142, 'zwei Finger breit Abstand')}
      <circle cx="248" cy="66" r="56" ${F}/><circle cx="248" cy="66" r="48" ${S} stroke-width="1.4"/>
      <rect x="214" y="34" width="30" height="16" rx="8" fill="var(--z-grau)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="246" y="36" width="30" height="16" rx="8" fill="var(--z-grau)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="208" y="54" width="30" height="16" rx="8" fill="var(--z-grau)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="240" y="56" width="30" height="16" rx="8" fill="var(--z-grau)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="216" y="74" width="30" height="16" rx="8" fill="var(--z-grau)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="250" y="76" width="30" height="16" rx="8" fill="var(--z-grau)" stroke="currentColor" stroke-width="1.8"/>
      <path d="M226 100c-3 4 3 5 0 9M248 100c-3 4 3 5 0 9M268 98c-3 4 3 5 0 9" ${S} stroke-width="1.5"/>
      ${kreuz(298, 20)}${txt(248, 142, 'zu voll: es kocht statt zu braten')}
    `)
  };

  const topf = (x, blasen, welle) => `
    <path d="M${x} 40v58c0 8 6 12 14 12h56c8 0 14-4 14-12V40" ${F}/>
    <path d="M${x - 10} 48h10M${x + 84} 48h10" ${S}/>
    <path d="M${x + 2} 58${welle}" ${S} stroke-width="1.6"/>${blasen}`;
  const bl = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
  Z['simmern'] = {
    titel: 'Wie stark darf es kochen?',
    svg: svg(420, 150, `
      ${topf(30, bl(52, 100, 2) + bl(84, 102, 2), 'h80')}
      ${txt(72, 128, 'zieht'.toUpperCase())}${txt(72, 143, 'kaum Bewegung')}
      ${topf(168, bl(190, 98, 2.5) + bl(196, 82, 3) + bl(192, 68, 3.5) + bl(232, 96, 2.5) + bl(228, 80, 3), 'q20-3 40 0t40 0')}
      ${haken(262, 30)}
      ${txt(210, 128, 'SIMMERT')}${txt(210, 143, 'ab und zu eine Blase')}
      ${topf(306, bl(322, 96, 5) + bl(338, 80, 7) + bl(356, 94, 6) + bl(370, 76, 7) + bl(350, 66, 5) + bl(326, 70, 5) + bl(376, 98, 4), 'q10-9 20 0t20 0 20 0 20 0')}
      <path d="M330 30c-4 6 4 8 0 14M350 26c-4 6 4 8 0 14M370 30c-4 6 4 8 0 14" ${S} stroke-width="1.6"/>
      ${kreuz(400, 30)}
      ${txt(348, 128, 'KOCHT')}${txt(348, 143, 'zu heiß: wird trocken')}
    `)
  };

  Z['loeffelprobe'] = {
    titel: 'Löffelprobe',
    svg: svg(300, 150, `
      <path d="M150 20c34 0 52 26 52 50s-22 44-52 44-52-20-52-44 18-50 52-50Z" fill="var(--z-sauce)" stroke="currentColor" stroke-width="2"/>
      <path d="M150 114c-4 10-5 18-5 30h10c0-12-1-20-5-30Z" ${F}/>
      <path d="M104 66h92" stroke="var(--z-flaeche)" stroke-width="13" stroke-linecap="round"/>
      <path d="M104 59.500h92M104 72.500h92" ${S} stroke-width="1.3" stroke-dasharray="3 4"/>
      <path d="M214 56h40c8 0 12 5 12 10s-4 10-12 10h-40c-5 0-9-4-9-10s4-10 9-10Z" ${F}/>
      <path d="M252 60v12" ${S} stroke-width="1.4"/>
      ${pfeil('M96 40H60', 'M68 34l-8 6 8 6')}
      ${txt(54, 30, 'Sauce', 'middle')}
      ${haken(232, 28)}
      ${txt(150, 12, 'Die Spur des Fingers bleibt stehen')}
    `)
  };

  Z['schnittformen'] = {
    titel: 'Schnittgrößen',
    svg: svg(330, 150, `
      <path d="M30 96c0-30 18-54 40-54s40 24 40 54Z" ${F}/>
      <path d="M40 96V62M50 96V50M60 96V44M70 96V42M80 96V44M90 96V50M100 96V62" ${S} stroke-width="1.5"/>
      ${txt(70, 118, 'Zwiebel')}${txt(70, 133, 'Streifen 3–4 mm')}
      <rect x="146" y="56" width="16" height="16" rx="2" ${F}/><rect x="168" y="56" width="16" height="16" rx="2" ${F}/><rect x="190" y="56" width="16" height="16" rx="2" ${F}/>
      <rect x="157" y="78" width="16" height="16" rx="2" ${F}/><rect x="179" y="78" width="16" height="16" rx="2" ${F}/>
      <path d="M146 48h16M146 45v6M162 45v6" stroke="var(--z-akz)" stroke-width="1.8" fill="none"/>
      ${txt(176, 118, 'Röstgemüse')}${txt(176, 133, 'Würfel 1 cm')}
      <rect x="240" y="50" width="66" height="15" rx="7.5" fill="var(--z-gurke)" stroke="currentColor" stroke-width="1.8"/>
      <path d="M240 78h66M240 88h66" ${S}/>
      <path d="M240 72h66v22h-66z" ${S} opacity=".0"/>
      <rect x="240" y="74" width="66" height="7" rx="3.500" fill="var(--z-gurke)" stroke="currentColor" stroke-width="1.5"/>
      <rect x="240" y="86" width="66" height="7" rx="3.500" fill="var(--z-gurke)" stroke="currentColor" stroke-width="1.5"/>
      ${txt(273, 118, 'Gewürzgurke')}${txt(273, 133, 'längs geviertelt')}
    `)
  };

  Z['abloeschen'] = {
    titel: 'Ablöschen',
    svg: svg(300, 150, `
      <path d="M60 60v44c0 8 6 12 14 12h112c8 0 14-4 14-12V60" ${F}/>
      <path d="M48 68h12M200 68h12" ${S}/>
      <path d="M66 106h128" stroke="var(--z-braun)" stroke-width="5" stroke-linecap="round"/>
      <path d="M64 92q16-4 32 0t32 0 32 0 36 0" ${S} stroke-width="1.6"/>
      <path d="M226 10 214 34l-52 46" ${S}/><path d="M158 76c-8 6-10 16-4 24" ${S}/>
      <path d="M92 16c14 4 26 16 30 34" ${A}/><path d="M112 20c6 6 10 16 11 28" stroke="var(--z-akz)" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <path d="M78 34c-4 6 4 8 0 14M100 42c-4 6 4 8 0 14" ${S} stroke-width="1.5"/>
      ${txt(84, 12, 'Wein')}
      ${txt(150, 136, 'Bratensatz mit dem Holzlöffel vom Boden lösen')}
    `)
  };

  /* ---------- Schneiden und Fleisch ---------- */
  const halbzwiebel = (x, y) => `<ellipse cx="${x + 44}" cy="${y}" rx="44" ry="30" ${F}/><path d="M${x} ${y}l-9-5M${x} ${y}l-10 1M${x} ${y}l-8 6" ${S} stroke-width="1.5"/>`;
  Z['zwiebel-wuerfeln'] = {
    titel: 'Zwiebel würfeln',
    svg: svg(420, 150, `
      ${halbzwiebel(26, 62)}
      <path d="M44 48h62M40 56h70M40 68h70M44 76h62" ${S} stroke-width="1.5"/>
      ${nr(22, 16, 1)}${txt(70, 118, 'längs einschneiden')}${txt(70, 133, 'Wurzel bleibt dran')}
      <path d="M166 92c0-34 20-58 44-58s44 24 44 58Z" ${F}/>
      <path d="M166 92l-9-4M166 92h-10" ${S} stroke-width="1.5"/>
      <path d="M186 62h64M180 77h72" stroke="var(--z-akz)" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
      ${nr(164, 16, 2)}${txt(210, 118, 'ein-, zweimal waagerecht')}${txt(210, 133, 'zur Wurzel hin')}
      ${halbzwiebel(306, 62)}
      <path d="M330 36v52M342 34v56M354 33v58M366 34v56M378 36v52" ${S} stroke-width="1.5"/>
      <rect x="396" y="50" width="7" height="7" ${F}/><rect x="406" y="60" width="7" height="7" ${F}/><rect x="397" y="70" width="7" height="7" ${F}/>
      ${nr(306, 16, 3)}${txt(352, 118, 'quer schneiden')}${txt(352, 133, 'es fallen Würfel')}
    `)
  };
  Z['wiegeschnitt'] = {
    titel: 'Kräuter hacken im Wiegeschnitt',
    svg: svg(300, 150, `
      <path d="M20 112h260" ${S}/>
      <path d="M52 110q78 8 150-6V74q-90 2-150 36Z" ${F}/>
      <rect x="202" y="74" width="66" height="15" rx="6" ${F}/>
      <path d="M70 118l6 5M92 120l-4 6M112 119l7 4M134 121l-5 5M154 118l6 6M176 120l-6 4" stroke="var(--z-gut)" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="52" cy="110" r="4" fill="var(--z-akz)"/>
      ${pfeil('M250 62c10-14 10-32 0-44', 'M258 24l-8-7-3 11')}
      ${pfeil('M276 100c8 10 8 22 0 32', 'M284 126l-8 7-3-11')}
      ${txt(22, 86, 'Spitze bleibt', 'start')}${txt(22, 99, 'auf dem Brett', 'start')}
      ${txt(150, 144, 'Griff auf und ab, Messer dabei schwenken')}
    `)
  };
  const fleisch = (x, faser) => `<path d="M${x} 44c20-12 100-12 120 0 8 16 8 44 0 60-20 12-100 12-120 0-8-16-8-44 0-60Z" fill="var(--z-speck)" stroke="currentColor" stroke-width="2"/>${faser}`;
  Z['quer-zur-faser'] = {
    titel: 'Quer zur Faser schneiden',
    svg: svg(330, 150, `
      ${fleisch(20, '<path d="M30 56h100M28 66h104M28 76h104M28 86h104M30 96h100" ' + S + ' stroke-width="1.2" opacity=".55"/>')}
      <path d="M50 36v78M70 34v82M90 34v82M110 36v78" stroke="var(--z-akz)" stroke-width="2.4" stroke-dasharray="6 4" fill="none"/>
      ${haken(146, 26)}${txt(80, 132, 'quer zur Faser')}${txt(80, 146, 'kurze Fasern = zart')}
      ${fleisch(186, '<path d="M196 56h100M194 66h104M194 76h104M194 86h104M196 96h100" ' + S + ' stroke-width="1.2" opacity=".55"/>')}
      <path d="M190 61h112M190 81h112M190 101h108" stroke="var(--z-akz)" stroke-width="2.4" stroke-dasharray="6 4" fill="none"/>
      ${kreuz(312, 26)}${txt(246, 132, 'mit der Faser')}${txt(246, 146, 'lange Fasern = zäh')}
    `)
  };
  Z['braten-binden'] = {
    titel: 'Braten binden',
    svg: svg(300, 150, `
      <rect x="40" y="40" width="220" height="66" rx="30" fill="var(--z-speck)" stroke="currentColor" stroke-width="2"/>
      <path d="M40 73h220" stroke="var(--z-akz)" stroke-width="2" fill="none"/>
      ${[72, 111, 150, 189, 228].map(x => `<path d="M${x} 40c6 12 6 54 0 66" stroke="var(--z-akz)" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="${x + 4}" cy="73" r="2.6" fill="var(--z-akz)"/>`).join('')}
      <path d="M72 28h39M72 24v8M111 24v8" ${S} stroke-width="1.5"/>
      ${txt(92, 18, '2–3 cm')}
      ${txt(150, 128, 'gleichmäßige Schlingen, fest, nicht einschnüren')}
      ${txt(150, 143, 'so gart der Braten überall gleich')}
    `)
  };
  Z['kruste-einschneiden'] = {
    titel: 'Schwarte einschneiden',
    svg: svg(330, 150, `
      <clipPath id="z-kruste"><rect x="20" y="26" width="150" height="84" rx="8"/></clipPath>
      <rect x="20" y="26" width="150" height="84" rx="8" fill="var(--z-flaeche)" stroke="currentColor" stroke-width="2"/>
      <g clip-path="url(#z-kruste)"><path d="${Array.from({ length: 14 }, (_, i) => `M${-80 + i * 22} 110l90-90M${-80 + i * 22} 20l90 90`).join('')}" ${S} stroke-width="1.3"/></g>
      ${txt(95, 130, 'Rauten, etwa 1 cm')}${txt(95, 145, 'mit sehr scharfem Messer')}
      <rect x="190" y="40" width="84" height="12" fill="var(--z-braun)" stroke="currentColor" stroke-width="1.6"/>
      <rect x="190" y="52" width="84" height="14" fill="var(--z-flaeche)" stroke="currentColor" stroke-width="1.6"/>
      <rect x="190" y="66" width="84" height="40" fill="var(--z-speck)" stroke="currentColor" stroke-width="1.6"/>
      <path d="M211 34v30M232 34v30M253 34v30" stroke="var(--z-akz)" stroke-width="2.6" stroke-linecap="round"/>
      ${txt(280, 50, 'Schwarte', 'start')}${txt(280, 63, 'Fett', 'start')}${txt(280, 90, 'Fleisch', 'start')}
      ${txt(250, 130, 'nur Schwarte und Fett,')}${txt(250, 145, 'nicht ins Fleisch')}
    `)
  };
  const tellerI = (x, fuell) => `<ellipse cx="${x}" cy="72" rx="50" ry="24" ${F}/><ellipse cx="${x}" cy="72" rx="36" ry="15" fill="${fuell}" stroke="currentColor" stroke-width="1.5"/>`;
  Z['panierstrasse'] = {
    titel: 'Panierstraße',
    svg: svg(420, 150, `
      ${tellerI(72, '#f4efe6')}${tellerI(210, '#f0c95a')}${tellerI(348, '#d9a866')}
      ${pfeil('M126 72h28', 'M146 66l8 6-8 6')}${pfeil('M264 72h28', 'M284 66l8 6-8 6')}
      ${nr(30, 30, 1)}${nr(168, 30, 2)}${nr(306, 30, 3)}
      ${txt(72, 118, 'Mehl')}${txt(72, 133, 'überschüssiges abklopfen')}
      ${txt(210, 118, 'verquirltes Ei')}${txt(210, 133, 'abtropfen lassen')}
      ${txt(348, 118, 'Semmelbrösel')}${txt(348, 133, 'nur locker andrücken')}
    `)
  };

  /* ---------- Saucen und Garen ---------- */
  Z['reduzieren'] = {
    titel: 'Einkochen',
    svg: svg(300, 150, `
      ${topf(24, '', 'q20-3 40 0t40 0')}
      ${topf(190, '', 'h0')}
      <path d="M192 58h80" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4" fill="none"/>
      <path d="M192 82q20-3 40 0t40 0" ${S} stroke-width="1.6"/>
      <path d="M214 30c-4 6 4 8 0 14M232 26c-4 6 4 8 0 14M250 30c-4 6 4 8 0 14" ${S} stroke-width="1.6"/>
      ${pfeil('M122 76h46', 'M160 70l8 6-8 6')}
      <path d="M282 58v24M278 58h8M278 82h8" stroke="var(--z-akz)" stroke-width="1.8" fill="none"/>
      ${txt(66, 130, 'vorher')}${txt(232, 130, 'auf die Hälfte eingekocht')}
      ${txt(150, 146, 'offen, starke Hitze – erst danach abschmecken')}
    `)
  };
  const stiel = (x, farbe) => `<path d="M${x} 54v30c0 8 6 12 14 12h52c8 0 14-4 14-12V54Z" fill="${farbe}" stroke="currentColor" stroke-width="2"/><path d="M${x + 80} 62h26" ${S} stroke-width="3"/>`;
  Z['mehlschwitze'] = {
    titel: 'Mehlschwitze: drei Stufen',
    svg: svg(420, 150, `
      ${stiel(22, '#f3ead6')}${stiel(160, '#e2c283')}${stiel(298, '#a66a35')}
      ${txt(62, 118, 'WEISS')}${txt(62, 133, 'helle Saucen, Béchamel')}
      ${txt(200, 118, 'BLOND')}${txt(200, 133, 'Suppen, Rahmsaucen')}
      ${txt(338, 118, 'BRAUN')}${txt(338, 133, 'dunkle Bratensaucen')}
      ${txt(210, 20, 'Butter und Mehl zu gleichen Teilen, ständig rühren')}${txt(210, 36, 'je dunkler, desto mehr Geschmack und weniger Bindung')}
    `)
  };
  Z['legieren'] = {
    titel: 'Mit Eigelb und Sahne binden',
    svg: svg(330, 150, `
      <path d="M24 70h92c0 26-20 40-46 40S24 96 24 70Z" ${F}/>
      <ellipse cx="70" cy="70" rx="46" ry="9" fill="#f0c95a" stroke="currentColor" stroke-width="1.6"/>
      ${topf(214, '', 'q20-3 40 0t40 0')}
      ${pfeil('M204 46c-30-22-64-22-96 6', 'M118 42l-10 10 13 2')}
      ${pfeil('M122 104c30 22 60 22 90 2', 'M202 112l10-6-12-5')}
      ${nr(156, 22, 1)}${nr(166, 126, 2)}
      ${txt(70, 128, 'Eigelb + Sahne')}
      ${txt(256, 128, 'heiße Suppe')}
      ${txt(165, 146, 'erst Heißes einrühren, dann zurück – nicht mehr kochen')}
    `)
  };
  const steak = (x, kern) => `<rect x="${x}" y="40" width="104" height="44" rx="14" fill="var(--z-braun)" stroke="currentColor" stroke-width="2"/><rect x="${x + 9}" y="48" width="86" height="28" rx="9" fill="${kern}"/>`;
  Z['fingerprobe'] = {
    titel: 'Garstufen beim Kurzbraten',
    svg: svg(420, 150, `
      ${steak(20, '#c8343a')}${steak(158, '#e58d88')}${steak(296, '#b9a394')}
      ${txt(72, 104, 'BLUTIG · 48–52 °C')}${txt(72, 119, 'gibt weich nach')}
      ${txt(210, 104, 'ROSA · 56–59 °C')}${txt(210, 119, 'federt zurück')}
      ${txt(348, 104, 'DURCH · ab 68 °C')}${txt(348, 119, 'fühlt sich fest an')}
      ${txt(210, 142, 'Fingerdruck in der Mitte – sicherer ist das Thermometer')}
      ${txt(210, 22, 'Anschnitt nach dem Ruhen')}
    `)
  };
  Z['kerntemperatur'] = {
    titel: 'Kerntemperatur messen',
    svg: svg(300, 150, `
      <path d="M40 104c0-40 40-62 110-62s110 22 110 62Z" fill="var(--z-speck)" stroke="currentColor" stroke-width="2"/>
      <path d="M30 104h240" ${S}/>
      <circle cx="150" cy="78" r="5" fill="var(--z-akz)"/>
      <path d="M150 78L226 22" ${S} stroke-width="2.6"/>
      <circle cx="236" cy="15" r="11" ${F}/><path d="M236 15l4-5" ${S} stroke-width="1.6"/>
      <path d="M150 78m-14 0a14 14 0 1 0 28 0a14 14 0 1 0-28 0" stroke="var(--z-akz)" stroke-width="1.4" stroke-dasharray="3 3" fill="none"/>
      ${txt(150, 126, 'Spitze in die Mitte der dicksten Stelle')}
      ${txt(150, 141, 'nicht an Knochen oder Fett')}
    `)
  };
  Z['ruhen-lassen'] = {
    titel: 'Fleisch ruhen lassen',
    svg: svg(300, 150, `
      <rect x="40" y="96" width="220" height="12" rx="4" ${F}/>
      <rect x="92" y="62" width="116" height="34" rx="15" fill="var(--z-braun)" stroke="currentColor" stroke-width="2"/>
      <path d="M66 96c10-50 158-50 168 0" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 5" fill="none"/>
      <circle cx="254" cy="36" r="17" ${F}/><path d="M254 26v10l7 5" ${S} stroke-width="1.8"/>
      ${txt(60, 40, 'Alufolie,', 'start')}${txt(60, 54, 'locker', 'start')}
      ${txt(150, 128, 'Steak 5 Minuten, Braten 10–15 Minuten')}
      ${txt(150, 143, 'so läuft der Saft beim Anschneiden nicht aus')}
    `)
  };

  Z['tranchieren'] = {
    titel: 'Braten aufschneiden',
    svg: svg(300, 150, `
      <path d="M20 104h260" ${S}/>
      <path d="M96 104c0-38 30-58 82-58s82 20 82 58Z" fill="var(--z-braun)" stroke="currentColor" stroke-width="2"/>
      <path d="M40 104c0-20 6-34 12-34s12 14 12 34ZM62 104c0-24 6-40 12-40s12 16 12 40Z" fill="var(--z-speck)" stroke="currentColor" stroke-width="1.8"/>
      <path d="M118 52v52M140 47v57" stroke="var(--z-akz)" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
      <path d="M96 14h104l10 8H96Z" ${F}/><rect x="210" y="12" width="50" height="11" rx="5" ${F}/>
      ${pfeil('M150 32H104', 'M112 26l-8 6 8 6')}
      ${txt(150, 126, 'quer zur Faser, fingerdicke Scheiben')}
      ${txt(150, 141, 'Messer lang ziehen, nicht drücken')}
    `)
  };

  /* ---------- Klöße, Spätzle, Teige ---------- */
  Z['kloesse-formen'] = {
    titel: 'Klöße formen',
    svg: svg(420, 150, `
      <path d="M30 60h84c0 24-18 38-42 38S30 84 30 60Z" ${F}/><path d="M36 66q12-4 24 0t24 0 24 0" ${S} stroke-width="1.5"/>
      <path d="M60 30c-4 7 4 11 0 16M84 26c-4 7 4 11 0 16" stroke="var(--z-akz)" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${nr(26, 16, 1)}${txt(72, 118, 'Hände nass machen')}${txt(72, 133, 'dann klebt nichts')}
      <circle cx="210" cy="66" r="30" ${F}/>
      ${pfeil('M168 44c10-22 60-26 82-4', 'M242 30l8 10-12 2')}${pfeil('M252 90c-12 20-62 22-84 2', 'M176 104l-8-12 13 0')}
      ${nr(164, 16, 2)}${txt(210, 118, 'in den Handflächen')}${txt(210, 133, 'locker rund rollen')}
      <circle cx="322" cy="66" r="24" ${F}/>${haken(344, 40)}
      <circle cx="382" cy="66" r="24" ${F}/><path d="M368 52l8 10-6 8M392 50l-4 12 8 6M378 80l4 8" ${S} stroke-width="1.5"/>${kreuz(404, 40)}
      ${nr(302, 16, 3)}${txt(352, 118, 'glatt, ohne Risse –')}${txt(352, 133, 'sonst zerfällt er')}
    `)
  };
  Z['probekloss'] = {
    titel: 'Erst ein Probekloß',
    svg: svg(300, 150, `
      ${topf(108, bl(130, 96, 2.5) + bl(136, 80, 3) + bl(172, 94, 2.5), 'q20-3 40 0t40 0')}
      <circle cx="150" cy="78" r="15" ${F}/>
      ${nr(96, 30, 1)}
      ${txt(54, 62, 'zerfällt er:', 'middle')}${txt(54, 77, 'mehr Stärke', 'middle')}${txt(54, 92, 'oder Grieß', 'middle')}
      ${txt(248, 62, 'zu fest:', 'middle')}${txt(248, 77, 'etwas Milch', 'middle')}${txt(248, 92, 'oder Ei', 'middle')}
      ${txt(150, 130, 'einen kleinen Kloß vorab garen und probieren')}
      ${txt(150, 145, 'Wasser nur sieden lassen, nie sprudelnd kochen')}
    `)
  };
  Z['spaetzle-schaben'] = {
    titel: 'Spätzle vom Brett schaben',
    svg: svg(300, 150, `
      ${topf(150, bl(172, 96, 2.5) + bl(206, 98, 2.5), 'q20-3 40 0t40 0')}
      <path d="M40 30l126 26-4 12L36 42Z" ${F}/>
      <path d="M60 36l62 13-2 9-62-13Z" fill="var(--z-gurke)" stroke="currentColor" stroke-width="1.6" style="fill:#f0d88a"/>
      <path d="M150 22l8 40" ${S} stroke-width="3"/><path d="M146 18l14-3" ${S} stroke-width="3"/>
      <path d="M176 66l4 12M190 70l-2 12M204 66l4 12" ${S} stroke-width="3" stroke="#d9b84f"/>
      ${pfeil('M132 16c10-6 20-6 30 2', 'M154 10l8 8-11 2')}
      ${txt(60, 92, 'Brett vorher', 'middle')}${txt(60, 106, 'nass machen', 'middle')}
      ${txt(150, 130, 'Teig dünn aufstreichen, schmale Streifen')}
      ${txt(150, 145, 'ins siedende Salzwasser schaben')}
    `)
  };
  Z['teig-ausrollen'] = {
    titel: 'Teig ausrollen',
    svg: svg(300, 150, `
      <ellipse cx="150" cy="66" rx="104" ry="42" ${F}/>
      <rect x="112" y="56" width="76" height="20" rx="10" fill="var(--z-braun)" stroke="currentColor" stroke-width="2" transform="rotate(-20 150 66)"/>
      <path d="M96 86l18-7M186 53l18-7" ${S} stroke-width="3"/>
      ${pfeil('M150 66L84 44', 'M94 40l-10 4 7 8')}${pfeil('M150 66l66 22', 'M206 92l10-4-7-8')}
      <circle cx="150" cy="66" r="3.500" fill="var(--z-akz)"/>
      ${pfeil('M262 44c8 14 8 30 0 44', 'M270 80l-8 8-3-11')}
      ${txt(150, 128, 'von der Mitte nach außen rollen')}
      ${txt(150, 143, 'Teig immer wieder drehen und leicht bemehlen')}
    `)
  };
  Z['fensterprobe'] = {
    titel: 'Fensterprobe',
    svg: svg(300, 150, `
      <path d="M96 28c36-8 72-8 108 0 8 26 8 52 0 78-36 8-72 8-108 0-8-26-8-52 0-78Z" ${F}/>
      <path d="M118 44c22-5 42-5 64 0 5 16 5 30 0 46-22 5-42 5-64 0-5-16-5-30 0-46Z" fill="#fff" opacity=".55" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 4"/>
      <rect x="70" y="18" width="30" height="20" rx="10" ${F}/><rect x="200" y="18" width="30" height="20" rx="10" ${F}/>
      <rect x="70" y="96" width="30" height="20" rx="10" ${F}/><rect x="200" y="96" width="30" height="20" rx="10" ${F}/>
      ${pfeil('M66 66H40', 'M48 60l-8 6 8 6')}${pfeil('M234 66h26', 'M252 60l8 6-8 6')}
      ${haken(246, 22)}
      ${txt(150, 134, 'Teig lässt sich hauchdünn ziehen, ohne zu reißen:')}
      ${txt(150, 148, 'genug geknetet')}
    `)
  };
  const teigling = x => `<path d="M${x} 96c-6-30 14-48 44-48s50 18 44 48Z" ${F}/><path d="M${x - 14} 96h116" ${S}/>`;
  Z['dehnen-falten'] = {
    titel: 'Dehnen und Falten',
    svg: svg(420, 150, `
      ${teigling(28)}${pfeil('M100 70V26', 'M94 34l6-8 6 8')}
      ${nr(22, 16, 1)}${txt(72, 118, 'eine Seite greifen')}${txt(72, 133, 'und hochziehen')}
      ${teigling(166)}${pfeil('M244 44c-8-22-40-24-52 0', 'M190 32l2 12 11-5')}
      ${nr(160, 16, 2)}${txt(210, 118, 'über die Mitte')}${txt(210, 133, 'legen')}
      ${teigling(304)}${pfeil('M306 34c24-22 68-22 92 0', 'M390 24l8 10-12 1')}
      ${nr(298, 16, 3)}${txt(348, 118, 'Schüssel drehen,')}${txt(348, 133, 'viermal rundum')}
    `)
  };
  Z['rundwirken'] = {
    titel: 'Teigling rund wirken',
    svg: svg(300, 150, `
      <path d="M30 100h240" ${S}/>
      <path d="M106 100c-10-36 12-58 44-58s54 22 44 58Z" ${F}/>
      <path d="M124 100c8-6 44-6 52 0" stroke="var(--z-akz)" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
      ${pfeil('M92 60c12-30 104-30 116 0', 'M200 48l8 12-13 1')}
      ${pfeil('M86 84c-6 8-6 12 6 14', 'M82 92l10 6-2-11')}${pfeil('M214 84c6 8 6 12-6 14', 'M218 92l-10 6 2-11')}
      ${txt(150, 124, 'mit hohlen Händen über die Fläche ziehen,')}
      ${txt(150, 139, 'bis die Oberfläche spannt – Naht nach unten')}
    `)
  };
  Z['brot-einschneiden'] = {
    titel: 'Brot einschneiden',
    svg: svg(330, 150, `
      <ellipse cx="88" cy="62" rx="68" ry="34" fill="var(--z-braun)" stroke="currentColor" stroke-width="2" style="fill:#d9a866"/>
      <path d="M36 66c30-14 74-14 104-2" stroke="var(--z-akz)" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${txt(88, 118, 'Laib: ein langer Schnitt')}
      <circle cx="244" cy="62" r="40" stroke="currentColor" stroke-width="2" style="fill:#d9a866"/>
      <path d="M220 44l48 36M268 44l-48 36" stroke="var(--z-akz)" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${txt(244, 118, 'runder Laib: Kreuz')}
      ${txt(165, 140, 'direkt vor dem Backen, zügig, etwa 1 cm tief')}
    `)
  };
  Z['staebchenprobe'] = {
    titel: 'Stäbchenprobe',
    svg: svg(330, 150, `
      <path d="M24 100l12-54c20-10 80-10 100 0l12 54Z" style="fill:#d9a866" stroke="currentColor" stroke-width="2"/>
      <path d="M86 14v64" ${S} stroke-width="2.6"/>
      ${pfeil('M104 18v26', 'M98 36l6 8 6-8')}
      ${txt(86, 122, 'an der dicksten Stelle')}${txt(86, 137, 'bis zur Mitte einstechen')}
      <path d="M196 44h96" ${S} stroke-width="2.6"/>${haken(312, 44)}
      ${txt(244, 64, 'sauber und trocken: fertig')}
      <path d="M196 92h96" ${S} stroke-width="2.6"/><path d="M226 92h34" stroke="#d9a866" stroke-width="7" stroke-linecap="round"/>${kreuz(312, 92)}
      ${txt(244, 112, 'Teig klebt: weiterbacken')}
    `)
  };
  Z['eischnee-unterheben'] = {
    titel: 'Eischnee unterheben',
    svg: svg(300, 150, `
      <path d="M50 40h200c0 44-40 70-100 70S50 84 50 40Z" ${F}/>
      <path d="M58 58c30 8 154 8 184 0-8 28-42 46-92 46S66 86 58 58Z" style="fill:#e7c98a" stroke="currentColor" stroke-width="1.4"/>
      <path d="M62 44c20-12 40 4 60-6s44 6 64-4 40 6 52 6" ${S} stroke-width="1.6"/>
      <path d="M150 20v40c0 34-60 40-72 6" stroke="var(--z-akz)" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M72 76l6-12 8 11" ${A}/>
      ${pfeil('M262 60c12 14 12 30 0 44', 'M270 96l-8 8-3-11')}
      ${txt(150, 126, 'durch die Mitte nach unten, am Boden entlang,')}
      ${txt(150, 141, 'am Rand hoch – Schüssel drehen, nicht rühren')}
    `)
  };
  const besen = (x, spitze) => `<path d="M${x} 142v-36" ${S} stroke-width="4"/><path d="M${x - 13} 106c0-20 5-32 13-38 8 6 13 18 13 38Z" ${S}/><path d="M${x - 5} 106c0-18 2-28 5-34M${x + 5} 106c0-18-2-28-5-34" ${S} stroke-width="1.3"/>${spitze}`;
  Z['spitzen'] = {
    titel: 'Weiche und steife Spitzen',
    svg: svg(330, 150, `
      ${besen(70, '<path d="M56 78c0-22 8-40 22-44 8-2 14 4 12 10-3-3-8-2-9 3-2 10-2 20-1 31-6 6-18 6-24 0Z" fill="#fff" stroke="currentColor" stroke-width="1.8"/>')}
      ${txt(128, 58, 'WEICH', 'start')}${txt(128, 73, 'Spitze', 'start')}${txt(128, 87, 'kippt um', 'start')}
      ${besen(220, '<path d="M206 78c2-22 8-44 14-62 6 18 12 40 14 62-6 6-22 6-28 0Z" fill="#fff" stroke="currentColor" stroke-width="1.8"/>')}
      ${txt(262, 58, 'STEIF', 'start')}${txt(262, 73, 'Spitze', 'start')}${txt(262, 87, 'steht', 'start')}
    `)
  };
  Z['wasserbad'] = {
    titel: 'Über dem Wasserbad',
    svg: svg(300, 150, `
      ${topf(108, bl(130, 98, 2.5) + bl(170, 100, 2.5), '')}
      <path d="M110 88q20-3 40 0t40 0" ${S} stroke-width="1.6"/>
      <path d="M92 36h116c0 26-24 40-58 40S92 62 92 36Z" ${F}/>
      <path d="M100 44c20 6 80 6 100 0" stroke="#7a4a22" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
      <path d="M224 76v12M219 76h10M219 88h10" stroke="var(--z-akz)" stroke-width="1.8" fill="none"/>
      ${txt(236, 86, 'Luft', 'start')}
      ${txt(150, 128, 'die Schüssel berührt das Wasser nicht')}
      ${txt(150, 143, 'Wasser nur leise sieden, nie kochen')}
    `)
  };
  const formQ = x => `<path d="M${x} 50l10 46h92l10-46" ${S} stroke-width="2.4"/>`;
  Z['blindbacken'] = {
    titel: 'Blind backen',
    svg: svg(300, 150, `
      <path d="M92 46l11 50h94l11-50" stroke="currentColor" stroke-width="7" fill="none" stroke-linejoin="round" style="stroke:#d9a866"/>
      ${formQ(92).replace('M92 50', 'M86 44').replace('l10 46h92l10-46', 'l13 56h102l13-56')}
      <path d="M96 38l12 52h84l12-52" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/>
      ${[112, 126, 140, 154, 168, 182].map(x => `<circle cx="${x}" cy="82" r="5" fill="var(--z-braun)" stroke="currentColor" stroke-width="1.2"/>`).join('')}
      ${[119, 133, 147, 161, 175].map(x => `<circle cx="${x}" cy="72" r="5" fill="var(--z-braun)" stroke="currentColor" stroke-width="1.2"/>`).join('')}
      ${txt(40, 62, 'Teig', 'middle')}${txt(262, 40, 'Backpapier', 'middle')}${txt(262, 80, 'Hülsenfrüchte', 'middle')}
      ${txt(150, 128, 'so bleibt der Boden flach und der Rand oben')}
      ${txt(150, 143, 'danach ohne Füllung kurz nachbacken')}
    `)
  };
  Z['form-auskleiden'] = {
    titel: 'Form mit Teig auskleiden',
    svg: svg(420, 150, `
      ${formQ(16)}<path d="M8 40c30-8 98-8 128 0" stroke="#d9a866" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="40" y="16" width="64" height="14" rx="7" fill="var(--z-braun)" stroke="currentColor" stroke-width="1.8"/>
      ${nr(22, 16, 1)}${txt(72, 118, 'Teig über das Nudelholz')}${txt(72, 133, 'in die Form legen')}
      ${formQ(154)}<path d="M150 46l13 48h94l13-48" stroke="#d9a866" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
      ${pfeil('M186 58l-14 30', 'M170 78l2 10 9-5')}
      ${nr(160, 16, 2)}${txt(210, 118, 'in die Kante drücken,')}${txt(210, 133, 'nicht dehnen')}
      ${formQ(292)}<path d="M296 50l10 44h84l10-44" stroke="#d9a866" stroke-width="6" fill="none" stroke-linejoin="round"/>
      <rect x="316" y="30" width="64" height="14" rx="7" fill="var(--z-braun)" stroke="currentColor" stroke-width="1.8"/>
      ${pfeil('M300 22h100', 'M392 16l8 6-8 6')}
      ${nr(298, 16, 3)}${txt(348, 118, 'Nudelholz über den Rand')}${txt(348, 133, 'rollen: Überstand fällt ab')}
    `)
  };
  Z['form-auslegen'] = {
    titel: 'Form mit Backpapier auslegen',
    svg: svg(420, 150, `
      ${formQ(16)}<path d="M30 58l7 32h70l7-32" stroke="#e7c98a" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>
      <path d="M96 24l-22 40" ${S} stroke-width="3"/><path d="M70 60l8 6-12 14-4-4Z" ${F}/>
      ${nr(22, 16, 1)}${txt(72, 118, 'Form dünn fetten:')}${txt(72, 133, 'so haftet das Papier')}
      ${formQ(154)}<path d="M150 34l16 58h88l16-58" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M150 34l16 58h88l16-58" ${S} stroke-width="1.4"/>
      ${pfeil('M190 56l-16 30', 'M172 76l2 10 9-5')}${pfeil('M230 56l16 30', 'M248 76l-2 10-9-5')}
      ${nr(160, 16, 2)}${txt(210, 118, 'Papier mit Überstand,')}${txt(210, 133, 'in die Ecken drücken')}
      ${formQ(292)}<path d="M300 22l8 22h80l8-22" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M300 22l8 22h80l8-22" ${S} stroke-width="1.4"/>
      <rect x="312" y="24" width="72" height="18" rx="4" style="fill:#8f5b2e" stroke="currentColor" stroke-width="1.8"/>
      ${pfeil('M300 70V50', 'M294 58l6-8 6 8')}${pfeil('M396 70V50', 'M390 58l6-8 6 8')}
      ${nr(298, 16, 3)}${txt(348, 118, 'am Überstand')}${txt(348, 133, 'herausheben')}
    `)
  };
  Z['kartoffeln-pressen'] = {
    titel: 'Kartoffeln heiß pressen',
    svg: svg(420, 150, `
      <path d="M58 24c-4 6 4 8 0 14M74 20c-4 6 4 8 0 14M90 24c-4 6 4 8 0 14" ${S} stroke-width="1.6"/>
      <ellipse cx="72" cy="70" rx="34" ry="22" style="fill:#f1dfae" stroke="currentColor" stroke-width="2"/>
      <path d="M38 70c0-12 15-22 34-22 3 0 6 .3 9 .8-9 9-12 27-5 42-1 .1-3 .2-4 .2-19 0-34-9-34-21Z" style="fill:#b98a4e" stroke="currentColor" stroke-width="1.8"/>
      <path d="M86 50c8 8 20 6 26-4" stroke="#b98a4e" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${nr(22, 16, 1)}${txt(72, 118, 'heiß pellen,')}${txt(72, 133, 'kurz ausdampfen lassen')}
      <path d="M166 34h92" ${S} stroke-width="4"/><path d="M166 34l22 20" ${S} stroke-width="3"/>
      <rect x="196" y="38" width="28" height="10" rx="2" ${F}/><path d="M210 34v4" ${S} stroke-width="3"/>
      <path d="M188 48h44v26h-44Z" ${F}/><path d="M232 56h28" ${S} stroke-width="4"/>
      ${[194, 202, 210, 218, 226].map((x, i) => `<path d="M${x} 76c-2 4 2 6 0 ${i % 2 ? 12 : 16}" stroke="#d9b870" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M178 94h64c0 9-13 13-32 13s-32-4-32-13Z" ${F}/>
      ${pfeil('M270 12v16', 'M264 20l6 8 6-8')}
      ${nr(160, 16, 2)}${txt(210, 122, 'heiß durch die')}${txt(210, 137, 'Presse drücken')}
      <path d="M298 100c3-18 12-28 22-28s19 10 22 28Z" style="fill:#f1dfae" stroke="currentColor" stroke-width="1.8"/>
      <path d="M308 94c2-4 4-4 6 0M318 86c2-4 4-4 6 0M326 94c2-4 4-4 6 0M316 78c2-3 4-3 5 0" ${S} stroke-width="1.3"/>
      ${haken(320, 56)}
      <path d="M376 34v40" ${S} stroke-width="3.4"/><path d="M362 76h28M362 76v8M369 76v8M376 76v8M383 76v8M390 76v8" ${S}/>
      <path d="M356 100c4-9 36-9 40 0Z" style="fill:#d9c084" stroke="currentColor" stroke-width="1.8"/>
      ${kreuz(398, 48)}
      ${nr(298, 16, 3)}${txt(348, 118, 'locker statt zäh: nicht')}${txt(348, 133, 'stampfen, nicht mixen')}
    `)
  };
  Z['boden-teilen'] = {
    titel: 'Tortenboden teilen',
    svg: svg(300, 150, `
      <path d="M60 46v50c0 10 40 16 90 16s90-6 90-16V46" style="fill:#7a4a22" stroke="currentColor" stroke-width="2" opacity=".9"/>
      <ellipse cx="150" cy="46" rx="90" ry="16" style="fill:#8f5b2e" stroke="currentColor" stroke-width="2"/>
      <path d="M60 72c0 10 40 16 90 16s90-6 90-16" stroke="var(--z-akz)" stroke-width="2.4" stroke-dasharray="7 5" fill="none"/>
      <path d="M26 72h30" ${S} stroke-width="2"/><path d="M26 66l0 12" ${S}/>
      ${pfeil('M112 20c24-10 52-10 76 0', 'M180 12l8 8-12 3')}
      ${txt(150, 128, 'ringsum 1 cm tief einritzen, dabei drehen,')}
      ${txt(150, 143, 'dann mit langem Messer oder Zwirn durchziehen')}
    `)
  };
  Z['karamell'] = {
    titel: 'Karamell: die Farbe entscheidet',
    svg: svg(420, 150, `
      ${[['#f4e6b8', 60], ['#e3b34f', 160], ['#b86a1e', 260], ['#4a2410', 360]].map(([f, x]) => `<circle cx="${x}" cy="60" r="34" ${F}/><circle cx="${x}" cy="60" r="25" fill="${f}" stroke="currentColor" stroke-width="1.4"/>`).join('')}
      ${haken(290, 30)}${kreuz(390, 30)}
      ${txt(60, 114, 'HELLGELB')}${txt(60, 129, 'noch nur süß')}
      ${txt(160, 114, 'GOLDEN')}${txt(160, 129, 'für Krokant')}
      ${txt(260, 114, 'BERNSTEIN')}${txt(260, 129, 'jetzt ablöschen')}
      ${txt(360, 114, 'DUNKELBRAUN')}${txt(360, 129, 'bitter')}
      ${txt(210, 147, 'nicht rühren, nur schwenken – am Ende entscheiden Sekunden')}
    `)
  };

  /* ---------- Fisch, Kartoffeln, Gemüse, Brühe ---------- */
  const fisch = (x, y) => `<path d="M${x} ${y}c20-22 64-22 90 0-26 22-70 22-90 0Z" ${F}/><path d="M${x + 90} ${y}l20-14v28Z" ${F}/><circle cx="${x + 14}" cy="${y - 3}" r="2" fill="currentColor"/><path d="M${x + 24} ${y - 12}c4 8 4 16 0 24" ${S} stroke-width="1.4"/>`;
  Z['fisch-filetieren'] = {
    titel: 'Fisch filetieren',
    svg: svg(420, 150, `
      ${fisch(16, 62)}<path d="M44 44c6 12 6 24 0 36" stroke="var(--z-akz)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      ${nr(22, 16, 1)}${txt(72, 112, 'hinter dem Kopf schräg')}${txt(72, 127, 'bis zur Gräte schneiden')}
      ${fisch(154, 62)}<path d="M184 54h62" stroke="var(--z-akz)" stroke-width="2.6" stroke-dasharray="6 4" fill="none"/>${pfeil('M196 40h44', 'M232 34l8 6-8 6')}
      ${nr(160, 16, 2)}${txt(210, 112, 'flach auf der Gräte')}${txt(210, 127, 'zum Schwanz ziehen')}
      ${fisch(292, 74)}<path d="M318 44c18-12 44-12 62 0-18 10-44 10-62 0Z" fill="var(--z-speck)" stroke="currentColor" stroke-width="1.8"/>
      ${nr(298, 16, 3)}${txt(348, 112, 'Filet abheben, wenden,')}${txt(348, 127, 'zweite Seite genauso')}
    `)
  };
  Z['fisch-garprobe'] = {
    titel: 'Ist der Fisch gar?',
    svg: svg(300, 150, `
      <path d="M40 92c10-34 60-50 110-50s100 16 110 50Z" fill="#f4e9dc" stroke="currentColor" stroke-width="2"/>
      <path d="M96 52c8 12 8 28 0 40M130 46c8 14 8 32 0 46M166 46c8 14 8 32 0 46M202 52c8 12 8 28 0 40" ${S} stroke-width="1.5"/>
      <path d="M142 12v26M150 12v26M158 12v26M142 12h16" ${S} stroke-width="2"/><path d="M150 0v12" ${S} stroke-width="3"/>
      ${pfeil('M176 22v18', 'M170 32l6 8 6-8')}
      ${txt(150, 114, 'gibt auf Druck nach und teilt sich in Lamellen')}
      ${txt(150, 129, 'innen nicht mehr glasig, aber noch saftig')}
      ${txt(150, 145, 'Kerntemperatur 55–60 °C')}
    `)
  };
  Z['reiben-ausdruecken'] = {
    titel: 'Kartoffeln reiben und ausdrücken',
    svg: svg(420, 150, `
      <path d="M40 20h56l8 76H32Z" ${F}/>${[36, 52, 68, 84].map(y => `<path d="M48 ${y}h10M66 ${y + 6}h10M82 ${y}h10" ${S} stroke-width="1.6"/>`).join('')}
      <ellipse cx="112" cy="36" rx="16" ry="11" style="fill:#e7c98a" stroke="currentColor" stroke-width="1.8"/>
      ${nr(22, 16, 1)}${txt(72, 118, 'roh reiben und')}${txt(72, 133, 'gleich weiterarbeiten')}
      <path d="M180 30c20-10 40-10 60 0 6 22-4 50-30 56-26-6-36-34-30-56Z" ${F}/><path d="M196 24l14 12 14-12" ${S}/>
      <path d="M200 94v10M210 96v12M220 94v10" stroke="var(--z-akz)" stroke-width="2.4" stroke-linecap="round"/>
      ${nr(160, 16, 2)}${txt(210, 122, 'im Tuch auswringen:')}${txt(210, 137, 'trocken wird knusprig')}
      <path d="M308 50h80c0 26-16 42-40 42s-40-16-40-42Z" ${F}/><path d="M316 60q10-3 20 0t20 0 24 0" ${S} stroke-width="1.4"/>
      <path d="M326 84c10 6 34 6 44 0" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M326 84c10 6 34 6 44 0" ${S} stroke-width="1.2"/>
      ${nr(298, 16, 3)}${txt(348, 118, 'Wasser abgießen,')}${txt(348, 133, 'weiße Stärke zurückgeben')}
    `)
  };
  Z['blanchieren'] = {
    titel: 'Blanchieren und abschrecken',
    svg: svg(330, 150, `
      ${topf(24, bl(44, 96, 4) + bl(60, 82, 5) + bl(78, 96, 4) + bl(92, 80, 5), 'q10-8 20 0t20 0 20 0 20 0')}
      <path d="M46 30c-4 6 4 8 0 14M66 26c-4 6 4 8 0 14M86 30c-4 6 4 8 0 14" ${S} stroke-width="1.6"/>
      ${pfeil('M126 70h56', 'M174 64l8 6-8 6')}
      <path d="M200 56h108c0 30-22 48-54 48s-54-18-54-48Z" ${F}/><path d="M206 66q14-4 27 0t27 0 27 0 16 0" ${S} stroke-width="1.5"/>
      <rect x="222" y="72" width="14" height="14" rx="2" fill="#fff" stroke="currentColor" stroke-width="1.4" transform="rotate(12 229 79)"/><rect x="250" y="76" width="14" height="14" rx="2" fill="#fff" stroke="currentColor" stroke-width="1.4" transform="rotate(-10 257 83)"/><rect x="276" y="70" width="14" height="14" rx="2" fill="#fff" stroke="currentColor" stroke-width="1.4" transform="rotate(20 283 77)"/>
      ${txt(66, 128, 'kurz in sprudelndes')}${txt(66, 143, 'Salzwasser')}
      ${txt(254, 128, 'sofort in Eiswasser:')}${txt(254, 143, 'Farbe und Biss bleiben')}
    `)
  };
  Z['klaeren'] = {
    titel: 'Brühe abschäumen',
    svg: svg(300, 150, `
      <path d="M70 40v56c0 10 8 14 18 14h124c10 0 18-4 18-14V40" ${F}/><path d="M56 50h14M230 50h14" ${S}/>
      <path d="M72 62h156" ${S} stroke-width="1.6"/>
      ${[84, 96, 108, 120, 132, 190, 202, 214].map((x, i) => bl(x, 60 - (i % 2) * 3, 5)).join('')}
      <path d="M150 58h34c0 8-8 12-17 12s-17-4-17-12Z" ${F}/><path d="M184 58l56-40" ${S} stroke-width="3"/>
      ${bl(160, 54, 4)}${bl(170, 52, 4)}
      ${bl(120, 92, 2)}${bl(180, 96, 2)}
      ${txt(150, 128, 'den grauen Schaum mit der Kelle abnehmen')}
      ${txt(150, 143, 'nur leise sieden, nicht rühren – so bleibt sie klar')}
    `)
  };

  /* Kleine Zeichen für die Art des Schritts */
  const I = d => `<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const dampf = '<path d="M11 9c-2-2 2-3 0-5M16 9c-2-2 2-3 0-5M21 9c-2-2 2-3 0-5"/>';
  const topfI = '<path d="M6 14v9a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-9zM3 16h3M26 16h3"/>';
  const pfanne = '<path d="M4 18h18a2 2 0 0 1 0 4H6a2 2 0 0 1-2-2zM22 20h7"/>';
  const schuessel = '<path d="M4 14h24c0 7-5 12-12 12S4 21 4 14z"/>';
  const brett = '<rect x="4" y="17" width="24" height="9" rx="3"/>';
  const messer = '<path d="M9 13l12-8 3 4-10 7z"/>';
  const ofen = '<rect x="5" y="5" width="22" height="22" rx="3"/><path d="M5 11h22M9 8h.01M13 8h.01"/><rect x="9" y="15" width="14" height="8" rx="1.5"/>';
  const AKT = {
    vorbereiten: I(brett + messer + '<path d="M12 21h2M18 21h3"/>'),
    schneiden: I(brett + messer + '<path d="M9 17v-2M13 17v-2M17 17v-2"/>'),
    hacken: I(brett + '<path d="M8 6h12v8H8zM20 8h5"/><path d="M11 21h.01M15 22h.01M19 21h.01"/>'),
    marinieren: I(schuessel + '<path d="M9 14c2-4 5-4 7 0M16 14c2-4 5-4 7 0M22 4v5M20 6h4"/>'),
    einlegen: I('<path d="M10 9h12v15a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3zM9 6h14v3H9z"/><path d="M13 15h.01M18 19h.01M15 22h.01M10 13h12"/>'),
    mischen: I(schuessel + '<path d="M20 4l-7 13M13 17a3 3 0 0 0 4 2"/>'),
    aufschlagen: I(schuessel + '<path d="M22 3l-6 12M13 15c0 3 6 3 6 0M14 15c1 2 3 2 4 0"/>'),
    kneten: I('<path d="M5 24c0-6 5-9 11-9s11 3 11 9z"/><path d="M11 14V8a2 2 0 0 1 4 0v5M15 12V7a2 2 0 0 1 4 0v6"/>'),
    gehen: I('<path d="M5 25h22M7 25c0-9 4-14 9-14s9 5 9 14"/><path d="M16 7V3M13 5l3-3 3 3"/>'),
    ausrollen: I('<path d="M4 24h24"/><rect x="9" y="12" width="14" height="7" rx="3.5"/><path d="M4 15.500h5M23 15.500h5"/>'),
    formen: I('<circle cx="16" cy="18" r="7"/><path d="M6 12c2-4 5-6 10-6s8 2 10 6"/>'),
    rollen: I('<path d="M5 22h22"/><path d="M5 22c0-9 13-9 13 0 0 6-9 6-9 1 0-3 5-3 5 0"/>'),
    fuellen: I(schuessel + '<path d="M16 4v8M13 9l3 3 3-3"/>'),
    schichten: I('<path d="M5 22h22M7 17h18M9 12h14"/><rect x="5" y="22" width="22" height="4" rx="1.500"/>'),
    panieren: I('<ellipse cx="8" cy="20" rx="5" ry="3"/><ellipse cx="16" cy="20" rx="5" ry="3"/><ellipse cx="24" cy="20" rx="5" ry="3"/><path d="M6 11c5-5 15-5 20 0M22 8l4 3-5 1"/>'),
    anbraten: I(pfanne + dampf),
    braten: I(pfanne + '<ellipse cx="13" cy="15" rx="5" ry="2"/>'),
    wok: I('<path d="M4 14h24c-1 7-6 11-12 11S5 21 4 14zM28 14l3-3"/>' + dampf),
    schmoren: I('<path d="M6 16v7a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-7z"/><path d="M5 16c0-5 22-5 22 0M14 10h4M3 19h3M26 19h3"/>'),
    kochen: I(topfI + dampf + '<path d="M11 20h.01M16 22h.01M21 19h.01"/>'),
    koecheln: I(topfI + '<path d="M12 21h.01M20 21h.01M16 9c-2-2 2-3 0-5"/>'),
    blanchieren: I(topfI + '<path d="M16 3v8M13 8l3 3 3-3"/>'),
    daempfen: I('<path d="M6 18h20v5a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM6 14h20M8 14v4M24 14v4"/>' + dampf),
    frittieren: I(topfI + '<path d="M10 20h12M10 23h12M13 20v3M19 20v3M22 8l5-4"/>'),
    grillen: I('<path d="M5 13h22c0 6-5 10-11 10S5 19 5 13zM11 23l-3 5M21 23l3 5M10 13v6M16 13v8M22 13v6"/><path d="M12 9c-2-2 2-3 0-5M20 9c-2-2 2-3 0-5"/>'),
    backen: I(ofen),
    ueberbacken: I(ofen + '<path d="M11 18h10"/>'),
    reduzieren: I(topfI + '<path d="M8 21h16"/><path d="M12 9c-2-2 2-3 0-5M20 9c-2-2 2-3 0-5"/>'),
    binden: I(topfI + '<path d="M22 4l-5 12M14 17c1 2 4 2 5 0"/>'),
    puerieren: I('<path d="M13 3h6v10l-1 3h-4l-1-3z"/><path d="M16 16v6M12 25c0-3 8-3 8 0M9 27h14"/>'),
    abseihen: I('<path d="M5 12h22c0 8-5 13-11 13S5 20 5 12z"/><path d="M27 12h3M10 16h.01M14 16h.01M18 16h.01M22 16h.01M12 20h.01M16 20h.01M20 20h.01"/>'),
    abschmecken: I('<ellipse cx="11" cy="13" rx="6" ry="4"/><path d="M16 15l11 9"/><path d="M9 6c-1-1 1-2 0-3M13 6c-1-1 1-2 0-3"/>'),
    ruhen: I('<circle cx="16" cy="17" r="10"/><path d="M16 11v6l4 3M13 3h6"/>'),
    kuehlen: I('<path d="M16 3v26M5 9.500l22 13M27 9.500l-22 13"/><path d="M13 5l3 3 3-3M13 27l3-3 3 3"/>'),
    garnieren: I('<ellipse cx="16" cy="23" rx="12" ry="4"/><path d="M16 19c0-6 3-10 8-12-1 6-3 10-8 12zM16 19c0-5-2-8-6-10 0 5 2 8 6 10z"/>'),
    anrichten: I('<ellipse cx="16" cy="22" rx="12" ry="4"/><path d="M7 21c0-6 4-10 9-10s9 4 9 10M16 11V8"/>')
  };

  window.KB = window.KB || {};
  KB.zeichnung = k => Z[k] || null;
  KB.aktionZeichen = a => AKT[a] || AKT.vorbereiten;
  KB.ZEICHNUNGEN = Object.keys(Z);
})();
