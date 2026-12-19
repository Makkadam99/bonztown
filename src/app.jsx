import { Component, render } from 'preact';
import * as K from './kern.js';
import { Ansicht } from './ansicht.jsx';
import { Jahr } from './jahr.jsx';

const { GR, MO, TAGE, eur, cname, kind, allCats } = K;
const SCHLUESSEL = 'haushalts-app-v1';
const jetzt = () => K.iso(new Date());
let ladefehler = false;
function laden() {
  try {
    const t = localStorage.getItem(SCHLUESSEL);
    return t ? { ...K.leer(), ...JSON.parse(t) } : K.leer();
  } catch {
    ladefehler = true;
    return K.leer();
  }
}
const tag = (r) => r.min + ' Minuten' + (r.veg ? ', vegetarisch' : '');
const formOf = (r) =>
  r
    ? {
        id: r.id,
        n: r.n,
        min: String(r.min),
        por: String(r.por),
        veg: r.veg,
        ing: r.ing
          .filter((g) => !g.b)
          .map((g) => ({ q: g.q ? String(g.q).replace('.', ',') : '', u: g.u || 'g', n: g.n })),
        ba: r.ing
          .filter((g) => g.b)
          .map((g) => g.n)
          .join(', '),
        st: r.st.join('\n'),
      }
    : {
        id: null,
        n: '',
        min: '',
        por: '2',
        veg: false,
        ing: [
          { q: '', u: 'g', n: '' },
          { q: '', u: 'g', n: '' },
          { q: '', u: 'g', n: '' },
        ],
        ba: '',
        st: '',
      };
const cformOf = (c) =>
  c
    ? { ...c, cost: K.cs(c.cost), rem: String(c.rem) }
    : { id: null, a: 'p', who: '', c: '1:Strom', cost: '', end: '', due: '', rem: '30' };
const nextId = (l) => Math.max(0, ...l.map((x) => x.id)) + 1;
const plural = (n, e, p) => n + ' ' + (n === 1 ? e : p);

class App extends Component {
  constructor() {
    super();
    const h = jetzt(),
      [y, m] = h.split('-').map(Number);
    this.state = {
      D: K.tageswechsel(laden(), h),
      heute: h,
      tab: 'start',
      view: null,
      toast: null,
      undo: null,
      speicherfehler:
        ladefehler &&
        'Deine gespeicherten Daten sind nicht lesbar. Bitte lies auf der Startseite deine letzte Sicherung ein.',
      txt: '',
      esc: 'r',
      q: '',
      fl: {},
      rid: null,
      day: h,
      wo: K.montag(h),
      form: null,
      cf: null,
      fs: 'm',
      y,
      m,
      op: {},
      vs: 'j',
      vy: y,
      vc: '6:Lebensmitteleinkäufe',
      ab: null,
      nc: '',
      ng: '6',
      err: '',
      sicher: null,
      imp: null,
      prod: null,
      breit: innerWidth >= 1000,
    };
  }
  componentDidMount() {
    this.wach = () => {
      if (document.hidden) return;
      const h = jetzt();
      if (h !== this.state.heute) this.save(K.tageswechsel(this.state.D, h), { heute: h, day: h, wo: K.montag(h) });
    };
    document.addEventListener('visibilitychange', this.wach);
    addEventListener('focus', this.wach);
    addEventListener('resize', () => {
      const b = innerWidth >= 1000;
      if (b !== this.state.breit) this.put({ breit: b });
    });
    addEventListener('storage', (e) => {
      if (e.key === SCHLUESSEL) this.put({ D: laden() });
    });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }
  put(p) {
    this.setState(p);
  }
  save(D, p) {
    let speicherfehler = false;
    // Nicht lesbare Daten nie stillschweigend überschreiben
    try {
      if (ladefehler) {
        const alt = localStorage.getItem(SCHLUESSEL);
        if (alt) localStorage.setItem(SCHLUESSEL + '-defekt', alt);
        ladefehler = false;
      }
      localStorage.setItem(SCHLUESSEL, JSON.stringify(D));
    } catch {
      speicherfehler =
        'Speichern ist auf diesem Gerät gerade nicht möglich. Bitte erstelle auf der Startseite eine Datensicherung.';
    }
    this.setState({ ...p, D, speicherfehler });
  }
  // Meldung zeigen; mit alt lässt sich der vorherige Stand wiederherstellen
  say(text, p, alt) {
    clearTimeout(this.t);
    this.t = setTimeout(() => this.put({ toast: null, undo: null }), 7000);
    const { D, ...r } = p || {},
      q = { ...r, toast: text, undo: alt || null };
    D ? this.save(D, q) : this.put(q);
  }
  kauf(D) {
    return K.kappen(D, this.state.heute);
  }
  check(r) {
    const { D, heute } = this.state,
      on = !D.angehakt[r.id],
      angehakt = { ...D.angehakt },
      d = K.geplant(D, r.id, heute),
      n = r.ing.filter((g) => !g.b).length;
    if (on) angehakt[r.id] = 1;
    else delete angehakt[r.id];
    this.say(
      on
        ? d.length
          ? 'Die Zutaten stehen schon auf der Einkaufsliste.'
          : plural(n, 'Zutat ist', 'Zutaten sind') + ' auf der Einkaufsliste.'
        : d.length
          ? 'Die Zutaten bleiben, weil das Gericht für ' + this.tagName(d[0]) + ' geplant ist.'
          : 'Zutaten entfernt. Alles andere bleibt auf der Liste.',
      { D: this.kauf({ ...D, angehakt }) },
      D,
    );
  }
  tagName(t) {
    const n = K.tage(this.state.heute, t);
    return n === 0
      ? 'heute'
      : n === 1
        ? 'morgen'
        : TAGE[(K.vonIso(t).getDay() + 6) % 7] + (n > 6 ? ', ' + K.dF(t).slice(0, 6) : '');
  }
  setPlan(id) {
    const { D, day, heute } = this.state,
      alt = D.plan[day],
      plan = { ...D.plan };
    if (id) plan[day] = day < heute ? { id, b: 1 } : { id };
    else delete plan[day];
    const N = this.kauf({ ...D, plan }),
      w = this.tagName(day),
      W = w[0].toUpperCase() + w.slice(1);
    let t;
    if (!id)
      t = W + ' ist wieder frei.' + (alt && !alt.b && !K.mal(N, alt.id, heute) ? ' Die Zutaten sind entfernt.' : '');
    else if (day < heute) t = 'Eingetragen. Für vergangene Tage kommen keine Zutaten auf die Liste.';
    else
      t =
        'Für ' +
        w +
        ' eingeplant. ' +
        (K.mal(N, id, heute) > K.mal(D, id, heute)
          ? 'Die Zutaten sind auf der Liste.'
          : 'Die Zutaten stehen schon auf der Liste.');
    this.say(t, { D: N, view: null }, D);
  }
  addItem(raw, p) {
    const alt = this.state.D,
      heute = this.state.heute,
      D = (p && p.D) || alt;
    raw = raw.trim();
    if (!raw) return;
    const m = raw.match(/^(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|Stück|Stk\.?|Packung(?:en)?|Pck\.?|Dosen?|Bund)?\s+(.+)$/i);
    let q = 0,
      u = '',
      n = raw;
    if (m) {
      q = parseFloat(m[1].replace(',', '.'));
      const e = (m[2] || 'st').toLowerCase();
      u = /^(pack|pck)/.test(e)
        ? 'Packung'
        : /^st/.test(e)
          ? 'Stück'
          : /^dos/.test(e)
            ? 'Dose'
            : e === 'bund'
              ? 'Bund'
              : e;
      n = m[3];
    }
    n = n[0].toUpperCase() + n.slice(1);
    if (!m && K.liste(D, heute).open.some((x) => x.n.toLowerCase() === n.toLowerCase())) {
      this.say(n + ' steht schon auf der Liste.', { ...p, txt: '' }, p && alt);
      return;
    }
    const haeufig = { ...D.haeufig, [n]: (D.haeufig[n] || 0) + 1 };
    // Schon Abgehaktes mit demselben Namen und derselben Einheit macht dem neuen Eintrag Platz
    const gleich = (x) => x.n.toLowerCase() === n.toLowerCase() && (x.u || '') === u;
    const schluessel = n.toLowerCase() + '|' + (u === 'kg' ? 'g' : u === 'l' ? 'ml' : u),
      erledigt = { ...D.erledigt };
    let artikel = D.artikel;
    if (erledigt[schluessel] !== undefined && !K.liste(D, heute).open.some((x) => x.k === schluessel)) {
      artikel = artikel.filter((x) => !gleich(x));
      const rest = K.liste({ ...D, artikel, erledigt: {} }, heute).open.find((x) => x.k === schluessel);
      if (rest) erledigt[schluessel] = rest.q;
      else delete erledigt[schluessel];
    }
    this.say(
      n + ' hinzugefügt.',
      { ...p, D: { ...D, artikel: artikel.concat({ n, q, u }), haeufig, erledigt }, txt: '' },
      alt,
    );
  }
  // Eigenes Produkt merken und gleich auf die Liste setzen
  addProdukt() {
    const { D, prod, txt } = this.state;
    let n = prod.n.trim();
    if (!n) return this.put({ prod: { ...prod, err: 'Gib noch einen Namen ein.' } });
    n = n[0].toUpperCase() + n.slice(1);
    const menge = (txt.trimStart().match(K.MENGE) || [''])[0];
    this.addItem(menge + n, { D: K.mitProdukt(D, n, prod.ar), view: null, prod: null });
  }
  // ---- Monatsabschluss ----
  openAb(y, m, nurFehlende, eine) {
    const { D, heute } = this.state,
      r = K.month(D, D.bereich, y, m, heute),
      qu = eine ? [eine] : nurFehlende && r.miss.length ? r.miss : r.cats;
    if (!qu.length) return;
    this.put({
      tab: 'finanzen',
      fs: 'm',
      y,
      m,
      view: 'ab',
      toast: null,
      ab: this.load(D, { y, m, qu, i: 0, one: !!eine }),
    });
  }
  load(D, ab) {
    const v = K.val(D, D.bereich, ab.qu[ab.i], ab.y, ab.m, this.state.heute);
    return { ...ab, str: v === null ? '' : K.cs(v), fresh: true };
  }
  key(k) {
    const { ab } = this.state;
    let str = ab.str.replace(/\./g, '');
    if (k === 'x') str = ab.fresh ? '' : str.slice(0, -1);
    else {
      if (ab.fresh) str = '';
      if (k === ',') {
        if (!str.includes(',')) str = (str || '0') + ',';
      } else if (!/,\d\d$/.test(str) && (str.includes(',') || str.length < 7)) str = (str === '0' ? '' : str) + k;
    }
    this.put({ ab: { ...ab, str, fresh: false } });
  }
  step(speichern) {
    const { D, ab, heute } = this.state,
      c = ab.qu[ab.i],
      N = speichern ? K.setWert(D, D.bereich, c, ab.y, ab.m, K.cents(ab.str), heute) : D;
    if (ab.one) {
      this.say(cname(c) + ' gespeichert.', { D: N, view: null, ab: null }, D);
      return;
    }
    const p =
      ab.i + 1 >= ab.qu.length
        ? { view: 'abe', ab: { ...ab, i: ab.qu.length } }
        : { ab: this.load(N, { ...ab, i: ab.i + 1 }) };
    speichern ? this.save(N, p) : this.put(p);
  }
  rest0() {
    const { D, ab, heute } = this.state;
    let N = D;
    K.month(D, D.bereich, ab.y, ab.m, heute).miss.forEach((c) => {
      N = K.setWert(N, D.bereich, c, ab.y, ab.m, 0, heute);
    });
    this.say(MO[ab.m - 1] + ' ist vollständig.', { D: N }, D);
  }
  // ---- Formulare ----
  saveRec() {
    const { D, form: f } = this.state;
    if (!f.n.trim()) {
      this.put({ err: 'Bitte gib dem Rezept einen Namen.' });
      return;
    }
    const old = D.rezepte.find((r) => r.id === f.id);
    const r = {
      id: f.id || nextId(D.rezepte),
      n: f.n.trim(),
      min: parseInt(f.min) || 30,
      por: Math.max(1, parseInt(f.por) || 2),
      veg: f.veg,
      fav: old ? old.fav : false,
      ing: f.ing
        .filter((g) => g.n.trim())
        .map((g) => ({ n: g.n.trim(), q: parseFloat(String(g.q).replace(',', '.')) || 0, u: g.q ? g.u : '', b: false }))
        .concat(
          f.ba
            .split(',')
            .map((x) => x.trim())
            .filter(Boolean)
            .map((n) => ({ n, q: 0, u: '', b: true })),
        ),
      st: f.st
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean),
    };
    const portionen = { ...D.portionen };
    if (old && old.por !== r.por) delete portionen[r.id];
    this.say(r.n + ' gespeichert.', {
      D: this.kauf({
        ...D,
        portionen,
        rezepte: old ? D.rezepte.map((x) => (x.id === r.id ? r : x)) : D.rezepte.concat(r),
      }),
      view: 'rez',
      rid: r.id,
      form: null,
      err: '',
    });
  }
  delRec(id) {
    const { D } = this.state,
      r = D.rezepte.find((x) => x.id === id),
      plan = {},
      angehakt = { ...D.angehakt },
      portionen = { ...D.portionen };
    for (const t in D.plan) if (D.plan[t].id !== id) plan[t] = D.plan[t];
    delete angehakt[id];
    delete portionen[id];
    this.say(
      r.n + ' gelöscht.',
      {
        D: this.kauf({ ...D, rezepte: D.rezepte.filter((x) => x.id !== id), plan, angehakt, portionen }),
        view: null,
        form: null,
      },
      D,
    );
  }
  saveCon() {
    const { D, cf: f, heute } = this.state;
    if (!f.who.trim() || !f.due) {
      this.put({ err: 'Bitte trage Anbieter und Kündigungsfrist ein.' });
      return;
    }
    const c = {
      id: f.id || nextId(D.vertraege),
      a: f.a,
      who: f.who.trim(),
      c: f.c,
      cost: K.cents(f.cost),
      end: f.end,
      due: f.due,
      rem: +f.rem,
    };
    const ausgeblendet = { ...D.ausgeblendet };
    delete ausgeblendet[c.a + '|' + c.c];
    let N = {
      ...D,
      ausgeblendet,
      bereich: c.a,
      vertraege: f.id ? D.vertraege.map((x) => (x.id === c.id ? c : x)) : D.vertraege.concat(c),
    };
    const [y, m] = heute.split('-').map(Number),
      ym = heute.slice(0, 7),
      sum = N.vertraege
        .filter((x) => x.a === c.a && x.c === c.c && (!x.end || x.end.slice(0, 7) >= ym))
        .reduce((t, x) => t + x.cost, 0);
    if (K.begonnen(N, c.a, y, m) && sum) N = K.setWert(N, c.a, c.c, y, m, sum, heute);
    this.say(
      sum ? cname(c.c) + ' ist ab ' + MO[m - 1] + ' mit ' + eur(sum) + ' vorausgefüllt.' : c.who + ' gespeichert.',
      { D: N, fs: 'c', view: null, cf: null, err: '' },
      D,
    );
  }
  delCon(id) {
    const { D } = this.state,
      c = D.vertraege.find((x) => x.id === id);
    this.say(
      c.who + ' gelöscht.',
      { D: { ...D, vertraege: D.vertraege.filter((x) => x.id !== id) }, view: null, cf: null },
      D,
    );
  }
  // ---- Sicherung ----
  async exportieren() {
    const { D, heute } = this.state,
      name = 'haushalt-' + heute + '.json',
      text = JSON.stringify(K.exportieren(D, heute), null, 2);
    const fertig = () => this.say('Sicherung erstellt.', { D: { ...this.state.D, gesichert: heute } });
    try {
      const f = new File([text], name, { type: 'application/json' });
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) {
        await navigator.share({ files: [f] });
        fertig();
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    fertig();
  }
  async einlesen(e) {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try {
      const D = K.importieren(await f.text());
      this.put({ imp: { D, name: f.name }, err: '', toast: null });
    } catch (x) {
      this.put({ err: x.message, imp: null });
    }
  }

  modell() {
    const s = this.state,
      { D, heute } = s,
      a = D.bereich,
      [hy, hm] = heute.split('-').map(Number),
      P = (p) => () => this.put(p),
      T = P;
    const mon = (b, y, m) => K.month(D, b, y, m, heute),
      rot = (e) => (e ? 180 : 0);
    const seg = (on) => ({
      bg: on ? 'var(--so)' : 'transparent',
      sh: on ? '0 1px 4px rgba(0,0,0,0.2)' : 'none',
      fw: on ? 600 : 500,
      p: on,
    });
    const o = { v: {}, tb: {}, err: s.err, hasErr: !!s.err, fehler: s.speicherfehler },
      V = o.v,
      vw = s.view;
    const sheet = ['pick', 'imp', 'prod'].includes(vw),
      full = vw && !sheet && vw !== 'rez';
    V.start = !vw && s.tab === 'start';
    V.einkauf = s.tab === 'einkauf' && (!vw || vw === 'prod');
    V.prod = vw === 'prod';
    const es = s.tab === 'essen' && (!vw || vw === 'pick');
    V.rez = es && s.esc === 'r';
    V.woche = es && s.esc === 'w';
    V.pick = vw === 'pick';
    for (const k of ['rf', 'ab', 'abe', 'kat', 'cf', 'dat']) V[k] = vw === k;
    V.detail = vw === 'rez';
    const fi = !vw && s.tab === 'finanzen';
    V.fin = fi;
    V.monat = fi && s.fs === 'm';
    V.verlauf = fi && s.fs === 'v';
    V.con = fi && s.fs === 'c';
    V.jahr = V.verlauf && s.vs === 'j';
    V.mehr = V.verlauf && s.vs === 'm';
    V.tabs = !full;
    for (const t of ['start', 'finanzen', 'einkauf', 'essen'])
      o.tb[t] = {
        go: P({ tab: t, view: null, toast: null }),
        c: s.tab === t ? 'var(--ac)' : 'var(--mu)',
        w: s.tab === t ? 700 : 600,
        cur: s.tab === t ? 'page' : undefined,
      };
    o.toast = !!s.toast;
    o.toastT = s.toast;
    o.canUndo = !!s.undo;
    o.undo = () => {
      clearTimeout(this.t);
      this.save(s.undo, { toast: null, undo: null });
    };
    o.toastB =
      'calc(' +
      (V.einkauf || V.rez ? 166 : V.monat || V.con || V.detail ? 128 : V.kat ? 134 : V.tabs ? 62 : 76) +
      'px + env(safe-area-inset-bottom, 0px))';
    const name = { p: 'Privat', h: 'Haushalt' };

    if (V.start) {
      const cur = mon(a, hy, hm),
        [vy, vm] = hm === 1 ? [hy - 1, 12] : [hy, hm - 1],
        L = K.liste(D, heute),
        pl = D.plan[heute],
        td = pl && D.rezepte.find((r) => r.id === pl.id);
      const nx = D.vertraege.filter((c) => c.due >= heute).sort((x, y) => (x.due < y.due ? -1 : 1))[0],
        da = (b) => Object.keys(D.werte).some((k) => k.startsWith(b + '|') && k.slice(2) < heute.slice(0, 7));
      const hb = [a, a === 'p' ? 'h' : 'p'].find((b) => da(b) && mon(b, vy, vm).miss.length),
        hr = hb && mon(hb, vy, vm);
      o.st = {
        datum: TAGE[(K.vonIso(heute).getDay() + 6) % 7] + ',',
        tag: hd(heute),
        surL: 'Überschuss im ' + MO[hm - 1],
        sur: cur.begonnen ? eur(cur.sur, 1) : 'Noch offen',
        surS: name[a] + (cur.begonnen ? '' : ', noch nichts eingetragen'),
        priv: a === 'p',
        house: a === 'h',
        surGo: P({ tab: 'finanzen', fs: 'm', y: hy, m: hm }),
        hint: !!hb,
        hintT: MO[vm - 1] + (hr && hr.begonnen ? ' ist unvollständig' : ' fehlt noch'),
        hintS: hb
          ? name[hb] +
            ', ' +
            (hr.begonnen ? plural(hr.miss.length, 'Kategorie offen', 'Kategorien offen') : 'noch nicht eingetragen')
          : '',
        hintGo: () => {
          const N = { ...D, bereich: hb };
          this.save(N);
          this.setState({}, () => this.openAb(vy, vm, hr.begonnen));
        },
        con: nx ? cname(nx.c).replace('Telefon / ', '') + ', ' + K.dF(nx.due) : 'Keine Verträge',
        conS: nx ? nx.who + ', ' + noch(K.tage(heute, nx.due)) : 'Verträge im Bereich Finanzen eintragen',
        conGo: () => this.save({ ...D, bereich: nx ? nx.a : a }, { tab: 'finanzen', fs: 'c' }),
        list: L.open.length
          ? L.open.length + ' Artikel offen'
          : L.done.length
            ? 'Alles eingekauft'
            : 'Die Liste ist leer',
        listS: L.open.length
          ? L.open
              .slice(0, 3)
              .map((x) => x.n)
              .join(', ') + (L.open.length > 3 ? ' …' : '')
          : 'Artikel hinzufügen',
        listGo: P({ tab: 'einkauf' }),
        food: td ? td.n : 'Noch nichts geplant',
        foodS: td
          ? plural(K.por(D, td), 'Portion', 'Portionen') + ', ' + td.min + ' Minuten'
          : 'Gericht für heute auswählen',
        foodGo: td
          ? P({ tab: 'essen', view: 'rez', rid: td.id })
          : P({
              tab: 'essen',
              esc: D.rezepte.length ? 'w' : 'r',
              view: D.rezepte.length ? 'pick' : null,
              day: heute,
              wo: K.montag(heute),
            }),
        sich: D.gesichert ? 'Zuletzt am ' + K.dF(D.gesichert) : 'Noch keine Sicherung erstellt',
        sichGo: P({ view: 'dat', err: '', toast: null }),
      };
    }
    if (V.einkauf) {
      const L = K.liste(D, heute);
      o.ek = {
        n: L.open.length,
        none: !L.open.length && !L.done.length,
        allDone: !L.open.length && L.done.length > 0,
        txt: s.txt,
        type: (e) => this.put({ txt: e.target.value }),
        submit: () => this.addItem(this.state.txt),
        keyd: (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            this.addItem(e.target.value);
          }
        },
        groups: K.AREAS.map((n) => ({
          n,
          items: L.open
            .filter((x) => x.ar === n)
            .map((x) => ({
              n: x.n,
              q: K.qty(x.q, x.u),
              src: x.src.join(', '),
              has: x.src.length > 0,
              tap: () => this.save(K.abhaken(D, x.k, heute), { toast: null }),
            })),
        })).filter((g) => g.items.length),
        basics: L.basics.map((n) => ({
          n,
          add: () => this.say(n + ' hinzugefügt.', { D: { ...D, artikel: D.artikel.concat({ n, q: 0, u: '' }) } }, D),
        })),
        hasB: L.basics.length > 0,
        done: L.done.map((x) => ({
          n: x.n,
          q: K.qty(x.q, x.u),
          tap: () => {
            const erledigt = { ...D.erledigt };
            delete erledigt[x.k];
            this.save({ ...D, erledigt }, { toast: null });
          },
        })),
        hasD: L.done.length > 0,
        weg: () => {
          const N = K.erledigteEntfernen(D, heute),
            r = K.liste(N, heute).done.length;
          this.say(
            r
              ? 'Entfernt. ' + plural(r, 'Zutat bleibt', 'Zutaten bleiben') + ', bis das Gericht komplett ist.'
              : 'Erledigtes entfernt.',
            { D: N },
            D,
          );
        },
        sug: K.vorschlaege(D, L.open, s.txt).map((n, i) => ({
          n,
          bl: i ? '1px solid var(--ln)' : '0',
          add: () => this.addItem((s.txt.trimStart().match(K.MENGE) || [''])[0] + n),
        })),
        eigen: () => {
          const n = s.txt.trimStart().replace(K.MENGE, '').trim();
          this.put({ view: 'prod', prod: { n, ar: K.areaOf(n, D.produkte), err: '' }, toast: null });
        },
      };
    }
    const pin = (r) => {
        const d = K.geplant(D, r.id, heute);
        return d.length ? 'Geplant für ' + d.map((t) => this.tagName(t)).join(', ') : '';
      },
      abc = (x, y) => x.n.localeCompare(y.n, 'de');
    if (V.rez || V.woche) {
      const fl = s.fl,
        q = s.q.trim().toLowerCase(),
        rs = D.rezepte
          .filter(
            (r) =>
              (!q || r.n.toLowerCase().includes(q) || r.ing.some((g) => g.n.toLowerCase().includes(q))) &&
              (!fl.s || r.min <= 25) &&
              (!fl.v || r.veg) &&
              (!fl.f || r.fav),
          )
          .sort(abc);
      o.rz = {
        q: s.q,
        type: (e) => this.put({ q: e.target.value }),
        none: !D.rezepte.length,
        nohit: D.rezepte.length > 0 && !rs.length,
        reset: P({ q: '', fl: {} }),
        neu: P({ view: 'rf', form: formOf(null), err: '', toast: null }),
        rows: rs.map((r) => {
          const on = !!D.angehakt[r.id],
            pl = pin(r);
          return {
            n: r.n,
            sub: tag(r),
            pl,
            hp: !!pl,
            fav: r.fav,
            on,
            off: !on,
            lab: (on ? 'Abwählen: ' : 'Auf die Einkaufsliste: ') + r.n,
            tap: () => this.check(r),
            open: P({ view: 'rez', rid: r.id, toast: null }),
          };
        }),
        f: [
          ['s', 'Schnell'],
          ['v', 'Vegetarisch'],
          ['f', 'Favoriten'],
        ].map(([k, n]) => ({
          n,
          p: !!fl[k],
          bg: fl[k] ? 'var(--ac)' : 'var(--bg)',
          c: fl[k] ? 'var(--on)' : 'var(--tx)',
          bd: fl[k] ? 'var(--ac)' : 'var(--bd)',
          tap: P({ fl: { ...fl, [k]: !fl[k] } }),
        })),
        sR: { ...seg(s.esc === 'r'), go: P({ esc: 'r', toast: null }) },
        sW: { ...seg(s.esc === 'w'), go: P({ esc: 'w', toast: null }) },
      };
      const ende = K.plus(s.wo, 6),
        kurz = (t) => +t.slice(8) + '. ' + MO[+t.slice(5, 7) - 1];
      o.wk = {
        t: (s.wo.slice(0, 7) === ende.slice(0, 7) ? +s.wo.slice(8) + '.' : kurz(s.wo)) + ' bis ' + kurz(ende),
        prev: P({ wo: K.plus(s.wo, -7) }),
        next: P({ wo: K.plus(s.wo, 7) }),
        c: 'var(--ac)',
      };
      o.wp = TAGE.map((d, i) => {
        const t = K.plus(s.wo, i),
          p = D.plan[t],
          r = p && D.rezepte.find((x) => x.id === p.id),
          alt = t < heute;
        return {
          d: t === heute ? d + ', heute' : d,
          dt: K.dF(t).slice(0, 6),
          n: r ? r.n : 'Gericht auswählen',
          c: r ? (alt ? 'var(--mu)' : 'var(--tx)') : 'var(--ac)',
          w: r ? 600 : 500,
          dc: t === heute ? 'var(--ac)' : 'var(--mu)',
          sub: r ? (p.b && !alt ? 'Eingekauft' : plural(K.por(D, r), 'Portion', 'Portionen')) : '',
          tap: P({ view: 'pick', day: t, toast: null }),
        };
      });
    }
    if (V.prod) {
      const p = s.prod,
        setz = (x) => this.put({ prod: { ...this.state.prod, err: '', ...x } });
      o.pr = {
        n: p.n,
        err: p.err,
        type: (e) => setz({ n: e.target.value }),
        close: P({ view: null, prod: null }),
        areas: K.AREAS.map((n) => ({
          n,
          on: n === p.ar,
          bg: n === p.ar ? 'var(--ab)' : 'transparent',
          bd: n === p.ar ? 'var(--ac)' : 'var(--ln)',
          c: n === p.ar ? 'var(--ac)' : 'var(--tx)',
          tap: () => setz({ ar: n }),
        })),
        ok: () => this.addProdukt(),
        rows: Object.keys(D.produkte)
          .sort((x, y) => x.localeCompare(y, 'de'))
          .map((n) => ({
            n,
            ar: D.produkte[n],
            tap: () => setz({ n, ar: D.produkte[n] }),
            lab: n + ' löschen',
            weg: () => this.say(n + ' gelöscht.', { D: K.ohneProdukt(D, n), view: null, prod: null }, D),
          })),
      };
      o.pr.hasR = o.pr.rows.length > 0;
    }
    if (V.pick) {
      const pd = D.plan[s.day];
      o.pk = {
        title: TAGE[(K.vonIso(s.day).getDay() + 6) % 7] + ', ' + K.dF(s.day).slice(0, 6),
        close: P({ view: null }),
        can: !!pd,
        clear: () => this.setPlan(null),
        none: !D.rezepte.length,
        rows: D.rezepte
          .slice()
          .sort(abc)
          .map((r) => ({ n: r.n, sub: tag(r), on: !!pd && pd.id === r.id, tap: () => this.setPlan(r.id) })),
      };
    }
    if (V.detail) {
      const r = D.rezepte.find((x) => x.id === s.rid);
      if (!r) {
        V.detail = false;
      } else {
        const p = K.por(D, r),
          pl = pin(r),
          on = !!D.angehakt[r.id],
          sp = (n) => () => {
            if (n < 1 || n > 20) return;
            const N = this.kauf({ ...D, portionen: { ...D.portionen, [r.id]: n } });
            K.mal(D, r.id, heute)
              ? this.say('Mengen auf ' + plural(n, 'Portion', 'Portionen') + ' angepasst.', { D: N }, D)
              : this.save(N);
          };
        o.de = {
          n: r.n,
          sub: tag(r),
          pl,
          hp: !!pl,
          fav: r.fav,
          nofav: !r.fav,
          favL: r.fav ? 'Aus Favoriten entfernen' : 'Zu Favoriten',
          favT: () => this.save({ ...D, rezepte: D.rezepte.map((x) => (x.id === r.id ? { ...x, fav: !x.fav } : x)) }),
          back: P({ view: null, toast: null }),
          edit: P({ view: 'rf', form: formOf(r), err: '', toast: null }),
          p,
          pT: p === 1 ? 'Portion' : 'Portionen',
          less: sp(p - 1),
          more: sp(p + 1),
          ing: r.ing.filter((g) => !g.b).map((g) => ({ n: g.n, q: K.qty((g.q * p) / r.por, g.u) })),
          ba: r.ing
            .filter((g) => g.b)
            .map((g) => g.n)
            .join(', '),
          hb: r.ing.some((g) => g.b),
          st: r.st.map((x, i) => ({ i: i + 1, x })),
          hs: r.st.length > 0,
          on,
          off: !on,
          tap: () => this.check(r),
        };
      }
    }
    if (V.rf) {
      const f = s.form,
        set = (k) => (e) => this.put({ form: { ...this.state.form, [k]: e.target.value }, err: '' }),
        si = (i, k) => (e) => {
          const c = this.state.form;
          this.put({ form: { ...c, ing: c.ing.map((g, j) => (j === i ? { ...g, [k]: e.target.value } : g)) } });
        };
      o.rf = {
        title: f.id ? 'Rezept bearbeiten' : 'Neues Rezept',
        n: f.n,
        min: f.min,
        por: f.por,
        ba: f.ba,
        st: f.st,
        sn: set('n'),
        smin: set('min'),
        spor: set('por'),
        sba: set('ba'),
        sst: set('st'),
        veg: f.veg,
        vbg: f.veg ? 'var(--ac)' : 'var(--bd)',
        vx: f.veg ? 20 : 0,
        sveg: P({ form: { ...f, veg: !f.veg } }),
        ing: f.ing.map((g, i) => ({ ...g, no: 'Zutat ' + (i + 1), sq: si(i, 'q'), su: si(i, 'u'), sn: si(i, 'n') })),
        units: K.UNITS,
        add: () =>
          this.put({ form: { ...this.state.form, ing: this.state.form.ing.concat({ q: '', u: 'g', n: '' }) } }),
        close: P({ view: f.id ? 'rez' : null, form: null, err: '' }),
        save: () => this.saveRec(),
        alt: !!f.id,
        del: () => this.delRec(f.id),
      };
    }
    // ---- Finanzen ----
    if (V.fin) {
      const b = (n) => ({ ...seg(a === n), go: () => this.save({ ...D, bereich: n }, { toast: null }) });
      o.fi = {
        p: b('p'),
        h: b('h'),
        t: ['m', 'v', 'c'].map((k, i) => ({
          n: ['Monat', 'Verlauf', 'Verträge'][i],
          p: s.fs === k,
          c: s.fs === k ? 'var(--tx)' : 'var(--mu)',
          w: s.fs === k ? 600 : 500,
          b: s.fs === k ? 'var(--ac)' : 'transparent',
          go: P({ fs: k, toast: null }),
        })),
      };
    }
    if (V.monat) {
      const r = mon(a, s.y, s.m),
        nk = a + '|' + K.ymOf(s.y, s.m),
        go = (d) => () => {
          const x = new Date(s.y, s.m - 1 + d, 1);
          if (x.getFullYear() < 2000 || x.getFullYear() > hy + 1) return;
          this.put({ y: x.getFullYear(), m: x.getMonth() + 1, toast: null });
        },
        nfix = r.cats.filter((c) => kind(c) === 'fix' && K.val(D, a, c, s.y, s.m, heute) !== null).length;
      const mk = (k) =>
        r.groups
          .filter((g) => g.k === k)
          .map((g) => ({
            n: g.n,
            sum: eur(g.sum),
            pc: k === 'inc' ? '' : K.pct1(g.sum, r.aus),
            op: !!s.op[g.i],
            rot: rot(s.op[g.i]),
            tog: P({ op: { ...s.op, [g.i]: !s.op[g.i] } }),
            rows: g.rows.map((x) => ({
              n: x.n,
              v: x.v === null ? 'eintragen' : eur(x.v),
              c: x.v === null ? 'var(--ac)' : 'var(--tx)',
              tap: () => this.openAb(s.y, s.m, false, x.c),
            })),
          }));
      o.mo = {
        t: MO[s.m - 1] + ' ' + s.y,
        prev: go(-1),
        next: go(1),
        pc: 'var(--ac)',
        nc: 'var(--ac)',
        blank: !r.begonnen,
        has: r.begonnen,
        sur: eur(r.sur, 1),
        lab: r.sur < 0 ? 'Minus in diesem Monat' : 'Überschuss',
        inc: eur(r.inc),
        fix: eur(r.fix),
        vr: eur(r.var),
        pf: K.pctI(r.fix, r.aus),
        pv: r.aus ? 100 - K.pctI(r.fix, r.aus) : 0,
        ff: r.fix,
        fv: r.var,
        miss: r.begonnen && r.miss.length > 0,
        missT: plural(r.miss.length, 'Kategorie', 'Kategorien') + ' noch offen',
        newT: 'Noch nichts eingetragen',
        newS: nfix
          ? plural(nfix, 'fixe Ausgabe ist', 'fixe Ausgaben sind') +
            ' aus dem Vormonat oder deinen Verträgen vorbereitet. Mit dem ersten Eintrag werden sie übernommen.'
          : 'Trage pro Kategorie eine Summe ein. Der Monatsabschluss führt dich durch.',
        g: [
          ['Fixe Ausgaben', 'fix'],
          ['Variable Ausgaben', 'var'],
          ['Einnahmen', 'inc'],
        ]
          .map(([t, k]) => ({ t, c: mk(k) }))
          .filter((g) => g.c.length),
        note: D.notizen[nk] || '',
        setNote: (e) => {
          const notizen = { ...this.state.D.notizen };
          if (e.target.value) notizen[nk] = e.target.value;
          else delete notizen[nk];
          this.save({ ...this.state.D, notizen });
        },
        kat: P({ view: 'kat', toast: null, err: '' }),
        cta:
          r.begonnen && r.miss.length
            ? r.miss.length === 1
              ? 'Offene Kategorie eintragen'
              : r.miss.length + ' offene Kategorien eintragen'
            : 'Monatsabschluss starten',
        start: () => this.openAb(s.y, s.m, r.begonnen),
      };
    }
    if (V.ab) {
      const ab = s.ab,
        c = ab.qu[ab.i],
        x = new Date(ab.y, ab.m - 2, 1),
        pv = K.begonnen(D, a, x.getFullYear(), x.getMonth() + 1)
          ? K.val(D, a, c, x.getFullYear(), x.getMonth() + 1, heute)
          : null,
        ct = D.vertraege.find((v) => v.a === a && v.c === c),
        neu = !K.begonnen(D, a, ab.y, ab.m),
        d = ab.str.replace(/\./g, ''),
        pt = d.split(',');
      o.ab = {
        t: MO[ab.m - 1] + ' ' + ab.y,
        ar: name[a],
        priv: a === 'p',
        house: a === 'h',
        pos: ab.i + 1 + ' von ' + ab.qu.length,
        w: Math.round(((ab.i + 1) / ab.qu.length) * 100),
        multi: !ab.one,
        g: K.gname(c),
        n: cname(c),
        amt: (d ? K.deInt(pt[0] || '0') + (pt.length > 1 ? ',' + pt[1] : '') : '0,00') + '\u00a0€',
        ac: d ? 'var(--tx)' : 'var(--ch)',
        pm: MO[x.getMonth()] + ': ' + (pv === null ? 'nicht eingetragen' : eur(pv)),
        pre: neu && ab.fresh && d !== '' && kind(c) === 'fix',
        preT:
          ct && K.ymOf(ab.y, ab.m) >= heute.slice(0, 7)
            ? 'Aus dem Vertrag mit ' + ct.who
            : 'Aus dem Vormonat übernommen',
        keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0'].map((k) => ({
          x: k,
          l: k === ',' ? 'Komma' : k,
          tap: () => this.key(k),
        })),
        del: () => this.key('x'),
        skip: () => this.step(false),
        next: () => this.step(true),
        nextT: ab.one ? 'Speichern' : ab.i + 1 === ab.qu.length ? 'Fertig' : 'Weiter',
        canBack: !ab.one && ab.i > 0,
        back: () => this.put({ ab: this.load(D, { ...ab, i: ab.i - 1 }) }),
        close: P({ view: null, ab: null }),
      };
    }
    if (V.abe) {
      const ab = s.ab,
        r = mon(a, ab.y, ab.m),
        n = MO[ab.m - 1],
        nok = r.miss.length > 0 || !r.begonnen;
      o.ae = {
        h: !r.begonnen ? n + ' ist noch leer' : nok ? n + ' ist fast fertig' : n + ' ist vollständig',
        ok: !nok,
        nok,
        sur: r.begonnen ? eur(r.sur, 1) : '0,00\u00a0€',
        lab: r.sur < 0 ? 'Minus' : 'Überschuss',
        inc: eur(r.inc),
        fix: eur(r.fix),
        vr: eur(r.var),
        miss: r.miss.map((c) => ({ n: cname(c), v: K.gname(c) })),
        rest: () => this.openAb(ab.y, ab.m, true),
        null0: () => this.rest0(),
        fin: P({ view: null, ab: null, fs: 'm', y: ab.y, m: ab.m }),
      };
    }
    const H = 132,
      js = K.jahre(D, a, hy);
    if (V.verlauf)
      o.vl = { j: { ...seg(s.vs === 'j'), go: T({ vs: 'j' }) }, m: { ...seg(s.vs === 'm'), go: T({ vs: 'm' }) } };
    const vyGo = (d) => () => {
      const y = s.vy + d;
      if (y >= 2000 && y <= hy + 1) this.put({ vy: y });
    };
    if (V.jahr) {
      const Y = K.yearSum(D, a, s.vy, heute),
        mx = Math.max(1, ...Y.ms.map((r) => Math.max(r.inc, r.aus))),
        off = Y.ms.filter((r) => r.begonnen && r.miss.length).map((r) => MO[r.m - 1]);
      o.jr = {
        y: s.vy,
        prev: vyGo(-1),
        next: vyGo(1),
        pc: 'var(--ac)',
        nc: s.vy > hy ? 'var(--ln)' : 'var(--ac)',
        sur: eur(Y.sur, 1),
        inc: eur(Y.inc),
        aus: eur(Y.aus),
        al: 'Einnahmen und Ausgaben pro Monat ' + s.vy,
        bars: Y.ms.map((r) => ({
          l: MO[r.m - 1][0],
          i: Math.round((r.inc / mx) * H),
          f: Math.round((r.fix / mx) * H),
          v: Math.round((r.var / mx) * H),
        })),
        rows: Y.ms.map((r) => ({
          m: MO[r.m - 1].slice(0, 3) + (r.begonnen && r.miss.length ? '*' : ''),
          al: MO[r.m - 1] + ' öffnen',
          i: r.begonnen ? eur(r.inc) : '–',
          a: r.begonnen ? eur(r.aus) : '–',
          s: r.begonnen ? eur(r.sur, 1) : '–',
          go: P({ fs: 'm', y: s.vy, m: r.m }),
        })),
        hn: off.length > 0,
        note: '* Noch Kategorien offen.',
      };
    }
    if (V.mehr) {
      const ys = js.map((y) => K.yearSum(D, a, y, heute)),
        mx = Math.max(1, ...ys.map((r) => Math.max(r.inc, r.aus))),
        cats = [];
      GR.forEach((g, i) =>
        allCats(D, a, i).forEach((c) => {
          if (!D.ausgeblendet[a + '|' + c]) cats.push(c);
        }),
      );
      const vc = cats.includes(s.vc) ? s.vc : cats[0],
        av = js.map((y) => {
          let t = 0,
            n = 0;
          for (let m = 1; m <= 12; m++) {
            if (!K.begonnen(D, a, y, m)) continue;
            const v = K.val(D, a, vc, y, m, heute);
            if (v !== null) {
              t += v;
              n++;
            }
          }
          return n ? Math.round(t / n) : null;
        }),
        mc = Math.max(1, ...av),
        l = av.length - 1,
        v1 = av[l - 1],
        v2 = av[l],
        d = v2 - v1;
      o.mj = {
        t: js.length > 1 ? js[0] + ' bis ' + js[l] : js[0],
        al: 'Einnahmen und Ausgaben pro Jahr',
        bars: ys.map((r) => ({
          l: r.y,
          i: Math.round((r.inc / mx) * H),
          f: Math.round((r.fix / mx) * H),
          v: Math.round((r.var / mx) * H),
        })),
        rows: ys.map((r) => ({
          y: r.y,
          i: r.n ? eur(r.inc) : '–',
          a: r.n ? eur(r.aus) : '–',
          s: r.n ? eur(r.sur, 1) : '–',
        })),
        vc,
        set: (e) => this.put({ vc: e.target.value }),
        opts: cats.map((c) => ({
          v: c,
          n: cname(c) + (/Sonstige Kosten|^Versicherung$/.test(cname(c)) ? ' (' + K.gname(c) + ')' : ''),
        })),
        cb: av.map((v, i) => ({
          l: js[i],
          v: v === null ? '–' : eur(v),
          h: v ? Math.max(2, Math.round((v / mc) * 96)) : 0,
          c: i === l ? 'var(--ac)' : 'var(--b2)',
        })),
        ct:
          v1 && v2 !== null
            ? d === 0
              ? js[l] + ' im Schnitt genauso viel wie ' + js[l - 1] + '.'
              : js[l] +
                ' im Schnitt ' +
                eur(Math.abs(d)) +
                (d > 0 ? ' mehr' : ' weniger') +
                ' pro Monat als ' +
                js[l - 1] +
                ' (' +
                (d > 0 ? '+' : '\u2212') +
                K.pct1(Math.abs(d), v1) +
                ').'
            : 'Ein Vergleich erscheint, sobald zwei Jahre eingetragen sind.',
      };
    }
    if (V.con) {
      const cs = D.vertraege
        .filter((c) => c.a === a)
        .sort((x, y) => (x.due < heute) - (y.due < heute) || (x.due < y.due ? -1 : 1));
      o.co = {
        none: !cs.length,
        neu: P({ view: 'cf', cf: { ...cformOf(null), a }, err: '', toast: null }),
        rem: cs
          .filter((c) => c.due >= heute && K.tage(heute, c.due) <= c.rem)
          .map((c) => ({
            t: c.who + ' jetzt kündigen oder behalten',
            s: 'Frist endet am ' + K.dF(c.due) + ', ' + noch(K.tage(heute, c.due)),
          })),
        rows: cs.map((c) => {
          const n = K.tage(heute, c.due);
          return {
            n: c.who,
            c: cname(c.c),
            k: eur(c.cost),
            e: c.end ? 'Läuft bis ' + K.dF(c.end) : 'Ohne feste Laufzeit',
            d: 'Kündbar bis ' + K.dF(c.due),
            l: n < 0 ? 'Frist vorbei' : n === 0 ? 'Heute' : plural(n, 'Tag', 'Tage'),
            lc: n <= c.rem ? 'var(--ac)' : 'var(--mu)',
            tap: P({ view: 'cf', cf: cformOf(c), err: '', toast: null }),
          };
        }),
      };
    }
    if (V.cf) {
      const f = s.cf,
        set = (k) => (e) => this.put({ cf: { ...this.state.cf, [k]: e.target.value }, err: '' }),
        ops = [];
      GR.forEach(
        (g, i) =>
          g[0] === 'fix' &&
          allCats(D, f.a, i).forEach((c) =>
            ops.push({ v: c, n: cname(c) + (cname(c) === 'Versicherung' ? ' (Mobilität)' : '') }),
          ),
      );
      o.cf = {
        title: f.id ? 'Vertrag bearbeiten' : 'Neuer Vertrag',
        who: f.who,
        cost: f.cost,
        end: f.end,
        due: f.due,
        rem: f.rem,
        c: f.c,
        ops,
        sw: set('who'),
        sk: set('cost'),
        se: set('end'),
        sd: set('due'),
        sr: set('rem'),
        sc: set('c'),
        p: { ...seg(f.a === 'p'), go: P({ cf: { ...f, a: 'p' } }) },
        h: { ...seg(f.a === 'h'), go: P({ cf: { ...f, a: 'h' } }) },
        close: P({ view: null, cf: null, err: '' }),
        save: () => this.saveCon(),
        alt: !!f.id,
        del: () => this.delCon(f.id),
      };
    }
    if (V.kat)
      o.ka = {
        ar: name[a],
        back: P({ view: null, err: '' }),
        g: GR.map((g, i) => ({
          n: g[1],
          rows: allCats(D, a, i).map((c) => {
            const k = a + '|' + c,
              h = !!D.ausgeblendet[k];
            return {
              n: cname(c),
              on: !h,
              bg: h ? 'var(--bd)' : 'var(--ac)',
              x: h ? 0 : 20,
              tap: () => {
                const ausgeblendet = { ...D.ausgeblendet };
                if (h) delete ausgeblendet[k];
                else ausgeblendet[k] = 1;
                this.save({ ...D, ausgeblendet });
              },
            };
          }),
        })),
        nc: s.nc,
        ng: s.ng,
        sn: (e) => this.put({ nc: e.target.value }),
        sg: (e) => this.put({ ng: e.target.value }),
        ops: GR.map((g, i) => ({ v: String(i), n: g[1] })),
        add: () => {
          const n = s.nc.trim();
          if (!n) return;
          if (allCats(D, a, +s.ng).some((c) => cname(c).toLowerCase() === n.toLowerCase())) {
            this.say(n + ' gibt es dort schon.');
            return;
          }
          this.say(
            n + ' unter ' + GR[+s.ng][1] + ' ergänzt.',
            { nc: '', D: { ...D, eigene: D.eigene.concat({ a, g: +s.ng, n, ab: K.ymOf(s.y, s.m) }) } },
            D,
          );
        },
      };
    if (V.dat)
      o.da = {
        back: P({ view: null, err: '', sicher: null, imp: null }),
        inh: K.inhalt(D),
        ges: D.gesichert ? 'Letzte Sicherung: ' + K.dF(D.gesichert) : 'Noch keine Sicherung erstellt',
        ex: () => this.exportieren(),
        im: (e) => this.einlesen(e),
        hi: !!s.imp,
        in: s.imp && s.imp.name,
        it: s.imp && K.inhalt(s.imp.D),
        ja: () => this.say('Daten eingelesen.', { D: K.tageswechsel(s.imp.D, heute), imp: null, op: {} }, D),
        nein: P({ imp: null }),
        frag: P({ sicher: true, imp: null }),
        fr: !!s.sicher,
        nfr: !s.sicher,
        weg: () => this.say('Alle Daten gelöscht.', { D: K.leer(), sicher: null }, D),
        doch: P({ sicher: null }),
      };
    if (V.jahr && s.breit) {
      const Y = K.yearSum(D, a, s.vy, heute),
        hid = (c) => D.ausgeblendet[a + '|' + c];
      o.desk = {
        tb: o.tb,
        fi: o.fi,
        vl: o.vl,
        y: s.vy,
        prev: vyGo(-1),
        next: vyGo(1),
        Y,
        js: js.map((y) => {
          const r = K.yearSum(D, a, y, heute);
          return { r, on: y === s.vy, go: P({ vy: y }) };
        }),
        op: s.op,
        alle: P({ op: Object.keys(s.op).some((k) => s.op[k]) ? {} : Object.fromEntries(GR.map((_, i) => [i, true])) }),
        auf: Object.keys(s.op).some((k) => s.op[k]),
        tog: (i) => this.put({ op: { ...s.op, [i]: !s.op[i] } }),
        gr: GR.map((g, i) => ({
          i,
          k: g[0],
          n: g[1],
          cs: allCats(D, a, i).filter(
            (c) => !hid(c) || Y.ms.some((r) => r.begonnen && K.val(D, a, c, s.vy, r.m, heute)),
          ),
        })).filter((g) => g.cs.length),
        wert: (c, m) => K.val(D, a, c, s.vy, m, heute),
        beg: (m) => Y.ms[m - 1].begonnen,
        setz: (c, m, t) => {
          const alt = K.begonnen(D, a, s.vy, m) ? K.val(D, a, c, s.vy, m, heute) : null,
            v = /\d/.test(t) ? K.cents(t) : null;
          if (v === alt) return alt === null ? '' : K.cs(alt);
          else this.save(K.setWert(this.state.D, a, c, s.vy, m, v, heute));
        },
        go: (m) => this.put({ fs: 'm', y: s.vy, m }),
        fehler: s.speicherfehler,
      };
    }
    return o;
  }
  render() {
    const o = this.modell();
    return o.desk ? <Jahr {...o.desk} /> : <Ansicht {...o} />;
  }
}
const hd = (h) => +h.slice(8) + '.\u00a0' + MO[+h.slice(5, 7) - 1];
const noch = (n) => (n === 0 ? 'heute' : 'noch\u00a0' + n + '\u00a0' + (n === 1 ? 'Tag' : 'Tage'));
render(<App />, document.getElementById('app'));
if ('serviceWorker' in navigator && location.protocol === 'https:')
  navigator.serviceWorker.register('sw.js').catch(() => {});
