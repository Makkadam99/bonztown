// Datenmodell und Rechenregeln. Beträge intern in Cent, in der Exportdatei in Euro.
export const GR = [
  ['inc', 'Einkommen', ['Nettogehalt', 'Zuschüsse', 'Kapitalerträge']],
  ['fix', 'Wohnen (fix)', ['Miete (warm)', 'Strom', 'Telefon / Internet', 'Streamingdienste', 'GEZ', 'Hausgeld']],
  [
    'fix',
    'Versicherungen',
    ['Berufsunfähigkeit', 'Auslandskrankenversicherung', 'Hausrat', 'Haftpflicht', 'Rechtsschutz'],
  ],
  ['fix', 'Finanzausgaben', ['ETF-Sparpläne', 'Sonstige Investments', 'Bausparer']],
  ['fix', 'Mobilität (fix)', ['Leasing', 'Versicherung', 'Steuer']],
  ['fix', 'Sonstige Verträge', ['Handy', 'Fitnessstudio / Mitgliedschaften', 'Cloud Services']],
  ['var', 'Lebenshaltung', ['Lebensmitteleinkäufe', 'Drogerie', 'Bargeld']],
  ['var', 'Mobilität (variabel)', ['Tanken', 'Parken', 'Waschen / Instandhaltung', 'Bußgelder', 'Sonstige Kosten']],
  [
    'var',
    'Freizeit & Unterhaltung',
    ['Restaurant / Lieferservice', 'Tickets', 'Entertainment', 'Aktivitäten', 'Sonstige Kosten'],
  ],
  ['var', 'Urlaub', ['Hotel', 'Reisemittel / Flüge', 'Sonstige Kosten']],
  ['var', 'Shopping', ['Bekleidung', 'Geschenke', 'Hobbys']],
  ['var', 'Wohnen (variabel)', ['Einrichtung / Haushaltswaren', 'Heimwerken / Balkon', 'Sonstige Kosten']],
];
export const MO = [
  'Januar',
  'Februar',
  'März',
  'April',
  'Mai',
  'Juni',
  'Juli',
  'August',
  'September',
  'Oktober',
  'November',
  'Dezember',
];
export const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const OG = 'Obst & Gemüse',
  KR = 'Kühlregal',
  VR = 'Vorrat',
  BR = 'Brot & Backwaren',
  TK = 'Tiefkühl',
  GE = 'Getränke',
  DR = 'Drogerie',
  SO = 'Sonstiges';
export const AREAS = [OG, BR, KR, VR, TK, GE, DR, SO];
const KNOWN = {};
for (const [a, t] of [
  [
    OG,
    'Äpfel,Bananen,Tomaten,Gurke,Zwiebeln,Knoblauch,Kartoffeln,Möhren,Paprika,Zucchini,Salat,Zitronen,Brokkoli,Champignons,Spinat,Hokkaido-Kürbis,Ingwer,Avocado,Trauben,Birnen,Orangen,Erdbeeren,Lauch,Aubergine,Feldsalat,Petersilie,Basilikum,Koriander,Ananas,Edamame,Karotten,Lauchzwiebeln,Limetten,Mandarinen,Pak Choi,Pilze,Spinat (frisch),Suppengemüse,Süßkartoffeln,Zwiebeln (gelb),Zwiebeln (rot),Dill',
  ],
  [BR, 'Brot,Brötchen,Toast,Wraps,Croissants,Fladenbrot,Baguette,Aufbackbrötchen,Eiweißbrot'],
  [
    KR,
    'Milch,Butter,Joghurt,Käse,Eier,Quark,Sahne,Schmand,Mozzarella,Parmesan,Feta,Frischkäse,Schinken,Salami,Lachsfilet,Hähnchenbrust,Hackfleisch,Tofu,Flammkuchenteig,Margarine,Crème fraîche,Hafermilch,Speck,Almette,Blätterteig,Gyoza,Halloumi,Körniger Frischkäse,Mandelmilch,Mozzarella gerieben,Sahne (vegan),Sandwichscheiben,Skyr',
  ],
  [
    VR,
    'Kaffee,Nudeln,Spaghetti,Reis,Mehl,Zucker,Haferflocken,Passierte Tomaten,Dosentomaten,Tomatenmark,Kokosmilch,Rote Linsen,Tellerlinsen,Kichererbsen,Kidneybohnen,Mais,Thunfisch,Müsli,Marmelade,Honig,Schokolade,Chips,Tee,Salz,Pfeffer,Olivenöl,Essig,Senf,Ketchup,Sojasauce,Gemüsebrühe,Currypulver,Backpulver,Nüsse,Couscous,Bohnen,Glasnudeln,Hafersahne,Mandeln,Reispapier,Tortellini,Erdnussbutter,Gewürzgurken,Gehackte Tomaten,Nutella,Oliven,Paprika edelsüß,Röstzwiebeln,Sesam,Sonnenblumenöl,Teriyakisauce',
  ],
  [TK, 'Pizza,Erbsen,Pommes,Eis,Beeren,Fischstäbchen,TK-Früchte'],
  [GE, 'Mineralwasser,Saft,Apfelsaft,Bier,Wein,Limo,Paulaner Spezi,Radler,Sodastream-Flasche,Sprudel'],
  [
    DR,
    'Toilettenpapier,Waschmittel,Zahnpasta,Spülmaschinentabs,Müllbeutel,Küchenrolle,Duschgel,Shampoo,Deo,Spülmittel,Taschentücher,Seife,Rasierklingen,Weichspüler,Achselpads,Alufolie,Allzwecktücher,Abflussreiniger,Backpapier,Badreiniger,Bürstenaufsätze,Feuchttücher (Auto),Feuchttücher (Haushalt),Frischhaltefolie,Klarspüler,Klopapier,Kloreiniger,Klosteine,Mülltüten (klein),Mülltüten (35–40 l),Natron,Rohrreiniger,Spülmaschinensalz,Tempos,Wattestäbchen,Wattepads,WC-Reiniger,Zahnpasta (Elmex sensitive),Zahnseide',
  ],
])
  for (const n of t.split(',')) KNOWN[n] = a;
const STANDARD = ['Brot', 'Milch', 'Butter', 'Äpfel', 'Joghurt', 'Käse', 'Eier', 'Kaffee', 'Bananen'];

export const leer = () => ({
  werte: {},
  ausgeblendet: {},
  eigene: [],
  vertraege: [],
  notizen: {},
  rezepte: [],
  angehakt: {},
  portionen: {},
  plan: {},
  artikel: [],
  erledigt: {},
  haeufig: {},
  produkte: {},
  bereich: 'p',
  gesichert: null,
});

// ---- Datum ----
export const iso = (d) =>
  d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
export const vonIso = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
export const plus = (s, n) => {
  const d = vonIso(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};
export const montag = (s) => plus(s, -((vonIso(s).getDay() + 6) % 7));
export const tage = (von, bis) => Math.round((vonIso(bis) - vonIso(von)) / 864e5);
export const dF = (s) => (s ? s.split('-').reverse().join('.') : '');
export const ymOf = (y, m) => y + '-' + String(m).padStart(2, '0');

// ---- Geld ----
const tsd = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
export const deInt = tsd;
export const eur = (v, sign) => {
  const x = Math.abs(v);
  return (
    (v < 0 ? '\u2212' : sign && v > 0 ? '+' : '') +
    tsd(Math.floor(x / 100)) +
    ',' +
    String(x % 100).padStart(2, '0') +
    '\u00a0€'
  );
};
export const cs = (v) =>
  (v < 0 ? '-' : '') + tsd(Math.floor(Math.abs(v) / 100)) + ',' + String(Math.abs(v) % 100).padStart(2, '0');
// „1.280,50“, „1280,5“, „1.280“ und „12.50“ werden richtig gelesen
export const cents = (t) => {
  let x = String(t)
    .trim()
    .replace(/[€\s\u00a0]/g, '');
  if (x.includes(',')) x = x.replace(/\./g, '').replace(',', '.');
  else if (!/^\d+\.\d{1,2}$/.test(x)) x = x.replace(/\./g, '');
  const n = parseFloat(x);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : 0;
};
export const pctI = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const pct1 = (a, b) => (b ? (a / b) * 100 : 0).toFixed(1).replace('.', ',') + '\u00a0%';

// ---- Finanzen ---- Bereich a: 'p' privat, 'h' Haushalt. Kategorie c: "Gruppennummer:Name"
export const kind = (c) => GR[+c.split(':')[0]][0];
export const cname = (c) => c.slice(c.indexOf(':') + 1);
export const gname = (c) => GR[+c.split(':')[0]][1];
export const allCats = (D, a, i) =>
  GR[i][2].map((n) => i + ':' + n).concat(D.eigene.filter((x) => x.a === a && x.g === i).map((x) => i + ':' + x.n));
const monat = (D, a, ym) => D.werte[a + '|' + ym];
export const begonnen = (D, a, y, m) => Object.keys(monat(D, a, ymOf(y, m)) || {}).length > 0;
// Vorschlag für fixe Ausgaben: laufender Vertrag, sonst letzter eingetragener Monat
function vorschlag(D, a, c, y, m, heute) {
  if (kind(c) !== 'fix' || D.ausgeblendet[a + '|' + c]) return null;
  const ym = ymOf(y, m);
  if (ym >= heute.slice(0, 7)) {
    const v = D.vertraege.filter((x) => x.a === a && x.c === c && (!x.end || x.end.slice(0, 7) >= ym));
    if (v.length) return v.reduce((s, x) => s + x.cost, 0);
  }
  for (let i = 0, yy = y, mm = m; i < 12; i++) {
    if (--mm < 1) {
      mm = 12;
      yy--;
    }
    const w = monat(D, a, ymOf(yy, mm));
    if (w && Object.keys(w).length) return w[c] ?? null;
  }
  return null;
}
export const val = (D, a, c, y, m, heute) =>
  begonnen(D, a, y, m) ? (monat(D, a, ymOf(y, m))[c] ?? null) : vorschlag(D, a, c, y, m, heute);
// Erster Eintrag in einem Monat übernimmt zugleich die fixen Ausgaben
export function setWert(D, a, c, y, m, v, heute) {
  const k = a + '|' + ymOf(y, m);
  let w;
  if (begonnen(D, a, y, m)) w = { ...D.werte[k] };
  else {
    w = {};
    GR.forEach(
      (g, i) =>
        g[0] === 'fix' &&
        allCats(D, a, i).forEach((x) => {
          const p = vorschlag(D, a, x, y, m, heute);
          if (p !== null) w[x] = p;
        }),
    );
  }
  if (v === null) delete w[c];
  else w[c] = v;
  const werte = { ...D.werte };
  if (Object.keys(w).length) werte[k] = w;
  else delete werte[k];
  return { ...D, werte };
}
export function month(D, a, y, m, heute) {
  const r = { m, begonnen: begonnen(D, a, y, m), inc: 0, fix: 0, var: 0, miss: [], cats: [], groups: [] },
    ym = ymOf(y, m);
  GR.forEach((g, i) => {
    const rows = [];
    let sum = 0;
    for (const c of allCats(D, a, i)) {
      const v = val(D, a, c, y, m, heute);
      if (D.ausgeblendet[a + '|' + c] && !v) continue;
      rows.push({ c, n: cname(c), v });
      sum += v || 0;
      r.cats.push(c);
      const e = D.eigene.find((x) => x.a === a && x.g === i && x.n === cname(c));
      if (v === null && !(e && e.ab > ym)) r.miss.push(c);
    }
    r[g[0]] += sum;
    if (rows.length) r.groups.push({ i, k: g[0], n: g[1], rows, sum });
  });
  r.aus = r.fix + r.var;
  r.sur = r.inc - r.aus;
  return r;
}
export function yearSum(D, a, y, heute) {
  const t = { y, inc: 0, fix: 0, var: 0, n: 0, ms: [] };
  for (let m = 1; m <= 12; m++) {
    const r = month(D, a, y, m, heute);
    if (!r.begonnen) Object.assign(r, { inc: 0, fix: 0, var: 0, aus: 0, sur: 0 });
    else t.n++;
    t.ms.push(r);
    t.inc += r.inc;
    t.fix += r.fix;
    t.var += r.var;
  }
  t.aus = t.fix + t.var;
  t.sur = t.inc - t.aus;
  return t;
}
export const jahre = (D, a, bisher) => {
  const ys = Object.keys(D.werte)
      .filter((k) => k.startsWith(a + '|'))
      .map((k) => +k.slice(2, 6))
      .concat(bisher),
    max = Math.max(...ys),
    min = Math.max(Math.min(...ys), max - 4);
  return Array.from({ length: max - min + 1 }, (_, i) => min + i);
};

// ---- Einkauf ----
export const UNITS = ['g', 'ml', 'l', 'kg', 'Stück', 'Packung', 'Dose', 'Bund', 'EL', 'TL'];
const GANZ = ['Stück', 'Packung', 'Dose', 'Bund'];
export const num = (q) => {
  const [a, b] = String(Math.round(q * 100) / 100).split('.');
  return tsd(a) + (b ? ',' + b : '');
};
export const qty = (q, u) => {
  if (!q) return '';
  if (GANZ.includes(u)) q = Math.ceil(q - 0.001);
  if ((u === 'g' || u === 'ml') && q >= 1000) {
    q /= 1000;
    u = u === 'g' ? 'kg' : 'l';
  } else if (u === 'g' || u === 'ml') q = Math.round(q);
  return num(q) + '\u00a0' + (q > 1 ? { Packung: 'Packungen', Dose: 'Dosen' }[u] || u : u);
};
// kg und l rechnen intern als g und ml, damit sich gleiche Zutaten addieren
const norm = (q, u) => (u === 'kg' ? [q * 1000, 'g'] : u === 'l' ? [q * 1000, 'ml'] : [q, u]);
export const por = (D, r) => D.portionen[r.id] || r.por;
export const geplant = (D, id, heute) =>
  Object.keys(D.plan)
    .filter((t) => t >= heute && D.plan[t].id === id && !D.plan[t].b)
    .sort();
export const mal = (D, id, heute) => Math.max(D.angehakt[id] ? 1 : 0, geplant(D, id, heute).length);
const keyOf = (n, u) => n.toLowerCase() + '|' + u;
const finde = (o, n) => Object.keys(o).find((x) => x.toLowerCase() === n.toLowerCase());
// Eigene Produkte gehen vor, damit sich auch die Abteilung eines bekannten Produkts ändern lässt
export const areaOf = (n, eigene = {}) => eigene[finde(eigene, n)] || KNOWN[finde(KNOWN, n)] || SO;
export const ohneProdukt = (D, n) => {
  const weg = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => k.toLowerCase() !== n.toLowerCase()));
  return { ...D, produkte: weg(D.produkte), haeufig: weg(D.haeufig) };
};
export const mitProdukt = (D, n, ar) => ({
  ...D,
  produkte: { ...ohneProdukt(D, n).produkte, [n]: AREAS.includes(ar) ? ar : SO },
});
// Menge am Anfang einer Eingabe, z. B. "2 l " oder "500g "
export const MENGE = /^\d+(?:[.,]\d+)?\s*(?:(?:kg|g|ml|l|Stück|Stk\.?|Packung(?:en)?|Pck\.?|Dosen?|Bund)\s+|\s)\s*/i;
function summen(D, heute) {
  const it = {},
    ba = {};
  const add = (n, q0, u0, src) => {
    const [q, u] = norm(q0 || 0, u0 || ''),
      k = keyOf(n, u),
      e = it[k] || (it[k] = { k, n, u, ar: areaOf(n, D.produkte), q: 0, src: [] });
    e.q += q;
    if (src && !e.src.includes(src)) e.src.push(src);
  };
  D.artikel.forEach((x) => add(x.n, x.q, x.u));
  D.rezepte.forEach((r) => {
    const t = mal(D, r.id, heute);
    if (!t) return;
    r.ing.forEach((g) => {
      if (g.b) {
        if (!D.artikel.some((x) => x.n.toLowerCase() === g.n.toLowerCase())) ba[g.n] = 1;
      } else add(g.n, ((g.q * por(D, r)) / r.por) * t, g.u, r.n);
    });
  });
  return { it, basics: Object.keys(ba) };
}
export function liste(D, heute) {
  const { it, basics } = summen(D, heute),
    open = [],
    done = [];
  Object.values(it).forEach((e) => {
    const d = D.erledigt[e.k];
    if (d === undefined) open.push(e);
    else if (e.q > d + 0.001) {
      open.push({ ...e, q: e.q - d });
      if (d) done.push({ ...e, q: d });
    } else done.push(e);
  });
  return { open, done, basics };
}
export const abhaken = (D, k, heute) => ({ ...D, erledigt: { ...D.erledigt, [k]: summen(D, heute).it[k].q } });
// Erledigtes nie größer als der aktuelle Bedarf, damit später nichts fehlt
export function kappen(D, heute) {
  const { it } = summen(D, heute),
    e = {};
  for (const k in D.erledigt) if (it[k]) e[k] = Math.min(D.erledigt[k], it[k].q);
  return { ...D, erledigt: e };
}
function ohne(D, N, heute) {
  // Bedarf sinkt von D auf N: Erledigtes um denselben Teil verringern
  const a = summen(D, heute).it,
    b = summen(N, heute).it,
    e = {};
  for (const k in D.erledigt)
    if (b[k]) {
      const x = D.erledigt[k] - (a[k] ? a[k].q - b[k].q : 0);
      if (x > 0.001 || !b[k].q) e[k] = Math.max(0, x);
    }
  return { ...N, erledigt: e };
}
export function erledigteEntfernen(D, heute) {
  const offen = new Set(liste(D, heute).open.map((x) => x.k)),
    N = { ...D, angehakt: { ...D.angehakt }, plan: { ...D.plan } };
  D.rezepte.forEach((r) => {
    const g = r.ing.filter((x) => !x.b);
    if (!mal(D, r.id, heute) || !g.length || g.some((x) => offen.has(keyOf(x.n, norm(0, x.u)[1])))) return;
    delete N.angehakt[r.id];
    geplant(D, r.id, heute).forEach((t) => {
      N.plan[t] = { ...N.plan[t], b: 1 };
    });
  });
  N.artikel = D.artikel.filter((x) => offen.has(keyOf(x.n, norm(0, x.u || '')[1])));
  return ohne(D, N, heute);
}
// Vergangene Tage brauchen keine Zutaten mehr
export function tageswechsel(D, heute) {
  const alt = Object.keys(D.plan).filter((t) => t < heute && !D.plan[t].b);
  if (!alt.length) return D;
  const gestern = alt.sort()[0],
    plan = { ...D.plan };
  alt.forEach((t) => {
    plan[t] = { ...plan[t], b: 1 };
  });
  return { ...ohne(D, { ...D, plan }, gestern), plan };
}
export function vorschlaege(D, offen, text) {
  // Akzente und Umlaute sind bei der Suche egal: "apfel" findet "Äpfel"
  const einfach = (x) =>
      x
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, ''),
    w = einfach(text.trimStart().replace(MENGE, '').trim()),
    on = new Set(offen.map((x) => x.n.toLowerCase()));
  const alle = [
    ...new Set([
      ...Object.keys(D.haeufig).sort((a, b) => D.haeufig[b] - D.haeufig[a]),
      ...STANDARD,
      ...(w ? [...Object.keys(D.produkte), ...Object.keys(KNOWN)] : []),
    ]),
  ];
  const frei = alle.filter((n, i) => {
    const k = n.toLowerCase();
    return !on.has(k) && alle.findIndex((x) => x.toLowerCase() === k) === i;
  });
  if (!w) return frei.slice(0, 4);
  // Erst Treffer am Wortanfang, dann mitten im Namen
  const vorn = frei.filter((n) => einfach(n).startsWith(w));
  return vorn.concat(frei.filter((n) => !vorn.includes(n) && einfach(n).includes(w))).slice(0, 8);
}

// ---- Export und Import ----
const BER = { p: 'privat', h: 'haushalt' };
export function exportieren(D, heute) {
  const monate = { privat: {}, haushalt: {} };
  for (const k of Object.keys(D.werte).sort()) {
    const [a, ym] = k.split('|'),
      o = (monate[BER[a]][ym] = {});
    for (const c in D.werte[k]) (o[gname(c)] = o[gname(c)] || {})[cname(c)] = D.werte[k][c] / 100;
  }
  const { werte, gesichert, vertraege, ...rest } = D;
  return {
    app: 'Haushalts-App',
    version: 1,
    exportiert: heute,
    monate,
    vertraege: vertraege.map((v) => ({ ...v, cost: v.cost / 100 })),
    ...rest,
  };
}
export function importieren(text) {
  let j;
  try {
    j = JSON.parse(text);
  } catch {
    throw new Error('Die Datei ist kein gültiges JSON.');
  }
  if (!j || typeof j !== 'object' || j.app !== 'Haushalts-App' || typeof j.monate !== 'object')
    throw new Error('Das ist keine Sicherung aus dieser App.');
  if (j.version > 1) throw new Error('Die Sicherung stammt aus einer neueren Version der App.');
  const D = leer(),
    obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {}),
    arr = (x) => (Array.isArray(x) ? x : []);
  const zahl = (x) => {
    if (typeof x !== 'number' || !Number.isFinite(x))
      throw new Error('Ein Betrag ist keine Zahl: ' + JSON.stringify(x));
    return Math.round(x * 100);
  };
  const txt = (x) => String(x ?? '');
  D.eigene = arr(j.eigene)
    .filter((x) => GR[x.g] && x.n)
    .map((x) => ({ a: x.a === 'h' ? 'h' : 'p', g: x.g, n: txt(x.n), ab: txt(x.ab) }));
  for (const a of ['p', 'h'])
    for (const [ym, gs] of Object.entries(obj(j.monate[BER[a]]))) {
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(ym)) throw new Error('Unbekannter Monat: ' + ym);
      const w = {};
      for (const [g, ks] of Object.entries(obj(gs))) {
        const i = GR.findIndex((x) => x[1] === g);
        if (i < 0) throw new Error('Unbekannte Gruppe in ' + ym + ': ' + g);
        for (const [n, v] of Object.entries(obj(ks))) {
          if (v === null) continue;
          if (!allCats(D, a, i).includes(i + ':' + n)) D.eigene.push({ a, g: i, n, ab: ym });
          w[i + ':' + n] = zahl(v);
        }
      }
      if (Object.keys(w).length) D.werte[a + '|' + ym] = w;
    }
  D.vertraege = arr(j.vertraege)
    .filter((v) => v && v.who && GR[+txt(v.c).split(':')[0]])
    .map((v, i) => ({
      id: v.id || i + 1,
      a: v.a === 'h' ? 'h' : 'p',
      who: txt(v.who),
      c: txt(v.c),
      cost: zahl(v.cost || 0),
      end: txt(v.end),
      due: txt(v.due),
      rem: +v.rem || 14,
    }));
  D.rezepte = arr(j.rezepte)
    .filter((r) => r && r.n)
    .map((r, i) => ({
      id: r.id || i + 1,
      n: txt(r.n),
      min: +r.min || 30,
      por: +r.por || 2,
      veg: !!r.veg,
      fav: !!r.fav,
      ing: arr(r.ing)
        .filter((g) => g && g.n)
        .map((g) => ({ n: txt(g.n), q: +g.q || 0, u: txt(g.u), b: !!g.b })),
      st: arr(r.st).map(txt),
    }));
  const ids = new Set(D.rezepte.map((r) => r.id));
  for (const [t, p] of Object.entries(obj(j.plan)))
    if (/^\d{4}-\d\d-\d\d$/.test(t) && p && ids.has(p.id)) D.plan[t] = p.b ? { id: p.id, b: 1 } : { id: p.id };
  for (const k in obj(j.angehakt)) if (ids.has(+k)) D.angehakt[k] = 1;
  for (const [k, v] of Object.entries(obj(j.portionen))) if (ids.has(+k) && +v > 0) D.portionen[k] = +v;
  D.artikel = arr(j.artikel)
    .filter((x) => x && x.n)
    .map((x) => ({ n: txt(x.n), q: +x.q || 0, u: txt(x.u) }));
  for (const f of ['erledigt', 'haeufig'])
    for (const [k, v] of Object.entries(obj(j[f]))) if (Number.isFinite(+v)) D[f][k] = +v;
  for (const [n, ar] of Object.entries(obj(j.produkte))) if (n && AREAS.includes(ar)) D.produkte[n] = ar;
  for (const k in obj(j.ausgeblendet)) D.ausgeblendet[k] = 1;
  for (const [k, v] of Object.entries(obj(j.notizen))) D.notizen[k] = txt(v);
  D.bereich = j.bereich === 'h' ? 'h' : 'p';
  D.gesichert = txt(j.exportiert) || null;
  return D;
}
export const inhalt = (D) =>
  [
    [Object.keys(D.werte).length, 'Monat', 'Monate'],
    [D.vertraege.length, 'Vertrag', 'Verträge'],
    [D.rezepte.length, 'Rezept', 'Rezepte'],
    [D.artikel.length, 'Artikel', 'Artikel'],
  ]
    .map(([n, e, p]) => n + ' ' + (n === 1 ? e : p))
    .join(', ');
