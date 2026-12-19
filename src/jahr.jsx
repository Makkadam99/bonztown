// Breite Ansicht am Computer: Jahresübersicht, Beträge direkt in der Tabelle eintragen
import { useState } from 'preact/hooks';
import { MO, eur, cs, cname, pctI } from './kern.js';
const M = MO.map((n, i) => ({ n, k: n.slice(0, 3), m: i + 1 }));
const Seg = ({ x, children }) => (
  <button
    type="button"
    aria-pressed={x.p}
    onClick={x.go}
    class="seg"
    style={{ background: x.bg, boxShadow: x.sh, fontWeight: x.fw }}
  >
    {children}
  </button>
);
function feldtaste(e) {
  if (e.key !== 'Enter' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  const f = [...document.querySelectorAll('input[data-m="' + e.target.dataset.m + '"]')],
    n = f[f.indexOf(e.target) + (e.key === 'ArrowUp' ? -1 : 1)];
  if (n) {
    n.focus();
    n.select();
  } else e.target.blur();
}
export function Jahr(p) {
  const [hv, setHv] = useState(0),
    { Y } = p,
    mx = Math.max(1, ...Y.ms.map((r) => Math.max(r.inc, r.aus))),
    h = (v) => Math.round((v / mx) * 196),
    z = hv ? Y.ms[hv - 1] : null;
  const summe = (n, k, cl) => (
    <tr class={cl}>
      <th scope="row">{n}</th>
      {Y.ms.map((r) => (
        <td>{r.begonnen ? eur(r[k], k === 'sur') : '–'}</td>
      ))}
      <td>
        <b>{eur(Y[k], k === 'sur')}</b>
      </td>
    </tr>
  );
  return (
    <div class="desk">
      <header>
        <div class="innen zeile">
          <nav aria-label="Hauptnavigation">
            {[
              ['start', 'Start'],
              ['finanzen', 'Finanzen'],
              ['einkauf', 'Einkauf'],
              ['essen', 'Essen'],
            ].map(([k, n]) => (
              <button
                type="button"
                aria-current={p.tb[k].cur}
                onClick={p.tb[k].go}
                style={{ color: p.tb[k].c, fontWeight: p.tb[k].w === 700 ? 600 : 400 }}
              >
                {n}
              </button>
            ))}
          </nav>
          <div class="segs" style="width: 300px">
            <Seg x={p.fi.p}>Privat</Seg>
            <Seg x={p.fi.h}>Haushalt</Seg>
          </div>
        </div>
        <div class="innen zeile unter">
          <nav aria-label="Finanzen">
            {p.fi.t.map((t) => (
              <button
                type="button"
                aria-pressed={t.p}
                onClick={t.go}
                style={{ color: t.c, fontWeight: t.w, borderBottom: '2px solid ' + t.b }}
              >
                {t.n}
              </button>
            ))}
          </nav>
          <div class="segs" style="width: 300px">
            <Seg x={p.vl.j}>Jahr</Seg>
            <Seg x={p.vl.m}>Mehrere Jahre</Seg>
          </div>
        </div>
      </header>
      <main class="innen">
        {p.fehler && (
          <p role="alert" class="fehler">
            {p.fehler}
          </p>
        )}
        <div class="zeile">
          <h1>Jahresübersicht {p.y}</h1>
          <div style="display: flex; gap: 4px">
            <button type="button" class="pfeil" aria-label="Vorjahr" onClick={p.prev}>
              ‹
            </button>
            <button type="button" class="pfeil" aria-label="Nächstes Jahr" onClick={p.next}>
              ›
            </button>
          </div>
        </div>
        <section class="kpis">
          <div>
            <span>{Y.sur < 0 ? 'Minus im Jahr' : 'Überschuss im Jahr'}</span>
            <b class="gross">{eur(Y.sur, 1)}</b>
          </div>
          <div>
            <span>Einnahmen</span>
            <b>{eur(Y.inc)}</b>
          </div>
          <div>
            <span>Fixe Ausgaben, {pctI(Y.fix, Y.aus)} %</span>
            <b>{eur(Y.fix)}</b>
          </div>
          <div>
            <span>Variable Ausgaben, {Y.aus ? 100 - pctI(Y.fix, Y.aus) : 0} %</span>
            <b>{eur(Y.var)}</b>
          </div>
        </section>
        <section class="zwei">
          <div style="flex: 999 1 560px; min-width: 0">
            <div class="zeile">
              <h2>{z ? (z.begonnen ? MO[hv - 1] : MO[hv - 1] + ', nicht eingetragen') : 'Monat für Monat'}</h2>
              <span class="leise">
                {z
                  ? z.begonnen && `Einnahmen ${eur(z.inc)}, Ausgaben ${eur(z.aus)}, Überschuss ${eur(z.sur, 1)}`
                  : 'Auf einen Monat zeigen, um die Werte zu sehen'}
              </span>
            </div>
            <div class="legende">
              <span>
                <i style="background: var(--nt)" />
                Einnahmen
              </span>
              <span>
                <i style="background: var(--ac)" />
                Fix
              </span>
              <span>
                <i style="background: var(--b2)" />
                Variabel
              </span>
            </div>
            <div class="balken" onMouseLeave={() => setHv(0)}>
              {Y.ms.map((r) => (
                <button
                  type="button"
                  aria-label={MO[r.m - 1] + ' öffnen'}
                  onMouseEnter={() => setHv(r.m)}
                  onFocus={() => setHv(r.m)}
                  onClick={() => p.go(r.m)}
                  style={{ background: hv === r.m ? 'var(--sf)' : 'transparent' }}
                >
                  <span class="saeulen">
                    <i style={{ height: h(r.inc) + 'px', background: 'var(--nt)' }} />
                    <span>
                      <i style={{ height: h(r.var) + 'px', background: 'var(--b2)' }} />
                      <i style={{ height: h(r.fix) + 'px', background: 'var(--ac)', borderRadius: 0 }} />
                    </span>
                  </span>
                  <span class="leise">{M[r.m - 1].k}</span>
                </button>
              ))}
            </div>
          </div>
          <div style="flex: 1 1 400px; min-width: 0">
            <h2>Vergleich der Jahre</h2>
            <table class="jahre">
              <thead>
                <tr>
                  <th scope="col">Jahr</th>
                  <th scope="col">Einnahmen</th>
                  <th scope="col">Ausgaben</th>
                  <th scope="col">Überschuss</th>
                </tr>
              </thead>
              <tbody>
                {p.js.map(({ r, on, go }) => (
                  <tr class={on ? 'an' : ''}>
                    <th scope="row">
                      <button type="button" onClick={go}>
                        {r.y}
                      </button>
                    </th>
                    <td>{r.n ? eur(r.inc) : '–'}</td>
                    <td>{r.n ? eur(r.aus) : '–'}</td>
                    <td>
                      <b>{r.n ? eur(r.sur, 1) : '–'}</b>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section>
          <div class="zeile">
            <h2>Alle Kategorien</h2>
            <button type="button" class="link" onClick={p.alle}>
              {p.auf ? 'Alle zuklappen' : 'Alle aufklappen und eintragen'}
            </button>
          </div>
          <p class="leise" style="margin: 0 0 12px">
            Klappe eine Gruppe auf und trage die Monatssummen direkt ein. Mit Tab geht es zum nächsten Monat, mit Enter
            zur nächsten Kategorie.
          </p>
          <div class="rollen">
            <table class="alles">
              <thead>
                <tr>
                  <th scope="col">Kategorie</th>
                  {M.map((m) => (
                    <th scope="col">{m.k}</th>
                  ))}
                  <th scope="col">Jahr</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['inc', 'Einnahmen gesamt'],
                  ['fix', 'Fixe Ausgaben gesamt'],
                  ['var', 'Variable Ausgaben gesamt'],
                ].map(([k, t]) => (
                  <>
                    {p.gr
                      .filter((g) => g.k === k)
                      .map((g) => {
                        const w = (m) => g.cs.reduce((s, c) => s + (p.beg(m) ? p.wert(c, m) || 0 : 0), 0),
                          auf = !!p.op[g.i];
                        return (
                          <>
                            <tr key={'g' + g.i}>
                              <th scope="row">
                                <button type="button" aria-expanded={auf} onClick={() => p.tog(g.i)}>
                                  <span style={{ transform: auf ? 'rotate(90deg)' : 'none' }}>›</span>
                                  {g.n}
                                </button>
                              </th>
                              {M.map((m) => (
                                <td class="mitte">{p.beg(m.m) ? eur(w(m.m)) : '–'}</td>
                              ))}
                              <td>
                                <b>{eur(M.reduce((s, m) => s + w(m.m), 0))}</b>
                              </td>
                            </tr>
                            {auf &&
                              g.cs.map((c) => (
                                <tr key={p.y + c} class="kind">
                                  <th scope="row">{cname(c)}</th>
                                  {M.map((m) => {
                                    const v = p.wert(c, m.m),
                                      b = p.beg(m.m);
                                    return (
                                      <td>
                                        <input
                                          data-m={m.m}
                                          inputmode="decimal"
                                          autocomplete="off"
                                          aria-label={cname(c) + ', ' + m.n}
                                          value={b && v !== null ? cs(v) : ''}
                                          placeholder={!b && v !== null ? cs(v) : '–'}
                                          onFocus={(e) => e.target.select()}
                                          onKeyDown={feldtaste}
                                          onChange={(e) => {
                                            const t = p.setz(c, m.m, e.target.value);
                                            if (t !== undefined) e.target.value = t;
                                          }}
                                        />
                                      </td>
                                    );
                                  })}
                                  <td>
                                    <b>{eur(M.reduce((s, m) => s + (p.beg(m.m) ? p.wert(c, m.m) || 0 : 0), 0))}</b>
                                  </td>
                                </tr>
                              ))}
                          </>
                        );
                      })}
                    {summe(t, k, 'summe')}
                  </>
                ))}
                {summe('Überschuss', 'sur', 'ergebnis')}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
