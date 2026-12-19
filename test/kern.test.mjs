import * as K from '../src/kern.js';
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
const H = '2026-12-19',
  D = K.importieren(readFileSync('beispiel/beispieldaten.json', 'utf8'));
let r = K.month(D, 'h', 2026, 12, H);
assert.equal(r.sur, 49487);
assert.equal(r.fix, 185983);
assert.equal(K.yearSum(D, 'h', 2026, H).sur, 641061);
r = K.month(D, 'h', 2026, 11, H);
assert.equal(r.miss.length, 3);
// Rundreise
const E1 = K.exportieren(D, H),
  D2 = K.importieren(JSON.stringify(E1));
assert.deepEqual(D2, D);
// Beträge
for (const [t, v] of [
  ['1.280,50', 128050],
  ['1280,5', 128050],
  ['1.280', 128000],
  ['12.50', 1250],
  ['3.4', 340],
  ['0,07', 7],
  ['1.234.567,89', 123456789],
  ['abc', 0],
  ['1 280 €', 128000],
  ['19,99', 1999],
])
  assert.equal(K.cents(t), v, t);
// Leerer Start, Übernahme der fixen Ausgaben
let L = K.leer();
L = K.setWert(L, 'p', '1:Strom', 2022, 1, 7000, H);
assert.equal(K.val(L, 'p', '1:Strom', 2022, 2, H), 7000);
assert.equal(K.yearSum(L, 'p', 2022, H).fix, 7000);
L = K.setWert(L, 'p', '6:Drogerie', 2022, 2, 1000, H);
assert.equal(K.yearSum(L, 'p', 2022, H).fix, 14000);
L = K.setWert(L, 'p', '1:Strom', 2022, 1, 5000, H);
assert.equal(K.val(L, 'p', '1:Strom', 2022, 2, H), 7000);
L = K.setWert(L, 'p', '1:Strom', 2022, 1, null, H);
assert(!K.begonnen(L, 'p', 2022, 1));
// Vertrag gilt ab heute, abgelaufener nicht
L.vertraege = [{ id: 1, a: 'p', c: '1:Strom', cost: 8000, end: '2027-01-31', due: '2026-12-31' }];
assert.equal(K.val(L, 'p', '1:Strom', 2027, 1, H), 8000);
assert.equal(K.val(L, 'p', '1:Strom', 2022, 3, H), 7000);
assert.equal(K.val(L, 'p', '1:Strom', 2027, 2, H), null);
// Einkauf
const q = (d, n, t = H) => {
  const l = K.liste(d, t);
  const o = l.open.find((x) => x.n === n),
    e = l.done.find((x) => x.n === n);
  return [o ? o.q : 0, e ? e.q : 0];
};
assert.deepEqual(q(D, 'Zwiebeln'), [3, 0]);
assert.equal(K.liste(D, H).open.length, 8);
let S = K.kappen({ ...D, angehakt: { 3: 1 } }, H);
assert.deepEqual(q(S, 'Zwiebeln'), [4, 0]);
S = { ...S, plan: { ...S.plan, '2026-12-21': { id: 3 } } };
assert.deepEqual(q(S, 'Zwiebeln'), [4, 0]);
S = { ...S, plan: { ...S.plan, '2026-12-22': { id: 3 } } };
assert.deepEqual(q(S, 'Zwiebeln'), [5, 0]);
// alles vom Curry kaufen, entfernen: Flammkuchen-Zwiebeln bleiben erledigt
S = D;
for (const n of ['Hokkaido-Kürbis', 'Zwiebeln', 'Rote Linsen', 'Kokosmilch', 'Milch'])
  S = K.abhaken(S, K.liste(S, H).open.find((x) => x.n === n).k, H);
S = K.erledigteEntfernen(S, H);
assert(S.plan['2026-12-19'].b);
assert(!S.plan['2026-12-20'].b);
assert.deepEqual(q(S, 'Zwiebeln'), [0, 2]);
assert.deepEqual(q(S, 'Milch'), [0, 0]);
assert.deepEqual(q(S, 'Kokosmilch'), [0, 0]);
assert.deepEqual(q(S, 'Bananen'), [6, 0]);
// danach dasselbe Gericht erneut: Zutaten wieder offen
S = K.kappen({ ...S, angehakt: { 1: 1 } }, H);
assert.deepEqual(q(S, 'Kokosmilch'), [400, 0]);
assert.deepEqual(q(S, 'Zwiebeln'), [1, 2]);
// Tageswechsel
let W = K.tageswechsel(D, '2026-12-20');
assert.deepEqual(q(W, 'Zwiebeln', '2026-12-20'), [2, 0]);
W = K.tageswechsel(D, '2026-12-25');
assert.deepEqual(W.erledigt, {});
assert.equal(K.liste(W, '2026-12-25').open.length, 3);
// kg + g
assert.equal(
  K.liste(
    {
      ...K.leer(),
      artikel: [
        { n: 'Mehl', q: 1, u: 'kg' },
        { n: 'mehl', q: 500, u: 'g' },
      ],
    },
    H,
  ).open[0].q,
  1500,
);
assert.equal(K.qty(1500, 'g'), '1,5\u00a0kg');
// Produktsuche und eigene Produkte
const sug = (t, d = K.leer()) => K.vorschlaege(d, [], t);
assert.equal(sug('Mandelm')[0], 'Mandelmilch');
assert.equal(sug('2 l Hafermi')[0], 'Hafermilch');
assert.equal(sug('500g meh')[0], 'Mehl');
assert.equal(sug('2 Limo')[0], 'Limo');
assert.equal(sug('apfel')[0], 'Äpfel');
assert(sug('frischk').includes('Körniger Frischkäse'));
assert.equal(K.areaOf('Sprudel'), 'Getränke');
let E = K.mitProdukt(K.leer(), 'Kokoswasser', 'Getränke');
assert.equal(sug('kokosw', E)[0], 'Kokoswasser');
assert.equal(K.liste({ ...E, artikel: [{ n: 'kokoswasser', q: 1, u: 'l' }] }, H).open[0].ar, 'Getränke');
assert.deepEqual(K.importieren(JSON.stringify(K.exportieren(E, H))).produkte, { Kokoswasser: 'Getränke' });
E = K.mitProdukt(E, 'KOKOSWASSER', 'Vorrat');
assert.deepEqual(E.produkte, { KOKOSWASSER: 'Vorrat' });
assert.deepEqual(K.ohneProdukt(E, 'Kokoswasser').produkte, {});
// Alte Sicherungen kennen noch keine eigenen Produkte
assert.deepEqual(K.importieren('{"app":"Haushalts-App","version":1,"monate":{}}').produkte, {});
// Import-Fehler
for (const t of [
  'x',
  '{}',
  '{"app":"Haushalts-App","version":1,"monate":{"privat":{"2026-13":{}}}}',
  '{"app":"Haushalts-App","version":1,"monate":{"privat":{"2026-12":{"Quatsch":{"x":1}}}}}',
  '{"app":"Haushalts-App","version":1,"monate":{"privat":{"2026-12":{"Einkommen":{"Nettogehalt":"1"}}}}}',
])
  assert.throws(() => K.importieren(t));
// Sommerzeit und Jahreswechsel
assert.equal(K.montag('2027-01-01'), '2026-12-28');
assert.equal(K.tage('2027-03-27', '2027-03-29'), 2);
assert.equal(K.plus('2026-12-31', 1), '2027-01-01');
console.log('Kern: alles in Ordnung');
