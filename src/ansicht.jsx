// Alle Screens der App. Werte und Aktionen kommen aus app.jsx (modell).
export function Ansicht({
  v,
  st,
  ek,
  rz,
  wk,
  wp,
  pk,
  pr,
  de,
  rf,
  fi,
  mo,
  vl,
  jr,
  mj,
  co,
  cf,
  ka,
  ab,
  ae,
  da,
  tb,
  toast,
  toastT,
  toastB,
  canUndo,
  undo,
  err,
  hasErr,
  fehler,
}) {
  return (
    <div class="app">
      {fehler && (
        <>
          <div
            role="alert"
            style="flex: none; padding: calc(var(--oben) + 8px) 24px 10px; background: var(--ab); font-size: 15px; line-height: 1.35; font-weight: 600"
          >
            {fehler}
          </div>
        </>
      )}
      {v.start && (
        <>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: calc(var(--oben) + 24px) 24px 20px"
          >
            <h1 style="margin: 0 0 6px; font-size: 34px; line-height: 1.15; font-weight: 700; letter-spacing: -0.6px">
              {st.datum}
              <br />
              {st.tag}
            </h1>
            <button
              type="button"
              onClick={st.surGo}
              style="flex: none; width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; padding: 14px 0 18px; display: flex; align-items: center; gap: 12px"
            >
              <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">
                <span style="font-size: 15px; color: var(--mu)">{st.surL}</span>
                <span style="font-size: 42px; line-height: 1.15; font-weight: 600; letter-spacing: -1.3px; white-space: nowrap">
                  {st.sur}
                </span>
                <span style="font-size: 15px; color: var(--mu); display: flex; align-items: center; gap: 5px">
                  {st.priv && (
                    <>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.1"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        style="flex: none"
                      >
                        <rect x="5" y="11" width="14" height="9" rx="2" />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                      </svg>
                    </>
                  )}
                  {st.house && (
                    <>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.1"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        style="flex: none"
                      >
                        <circle cx="9" cy="8.500" r="3.200" />
                        <path d="M3 19c0-3.300 2.700-5.500 6-5.500s6 2.200 6 5.500M15.500 5.600a3.200 3.200 0 0 1 0 5.800M17.500 14c2.100.700 3.500 2.600 3.500 5" />
                      </svg>
                    </>
                  )}
                  {st.surS}
                </span>
              </span>
              <span style="color: var(--ch); display: flex">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
            {st.hint && (
              <>
                <button
                  type="button"
                  onClick={st.hintGo}
                  style="flex: none; width: 100%; min-height: 72px; margin-bottom: 6px; padding: 12px 16px; border: 0; border-radius: 14px; background: var(--ab); text-align: left; display: flex; align-items: center; gap: 12px"
                >
                  <span style="color: var(--ac); display: flex">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7.500v5.500M12 16.300v.200" />
                    </svg>
                  </span>
                  <span style="flex: 1; display: flex; flex-direction: column; gap: 2px">
                    <span style="font-size: 17px; font-weight: 600">{st.hintT}</span>
                    <span style="font-size: 15px; color: var(--mu)">{st.hintS}</span>
                  </span>
                  <span style="color: var(--ac); display: flex">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={st.conGo}
              style="flex: none; width: 100%; padding: 18px 0; border: 0; border-bottom: 1px solid var(--ln); background: transparent; text-align: left; display: flex; align-items: center; gap: 12px"
            >
              <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px">
                <span style="font-size: 15px; color: var(--mu)">Nächste Kündigungsfrist</span>
                <span style="font-size: 22px; line-height: 1.25; font-weight: 600; letter-spacing: -0.3px">
                  {st.con}
                </span>
                <span style="font-size: 15px; color: var(--mu)">{st.conS}</span>
              </span>
              <span style="color: var(--ch); display: flex">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
            <button
              type="button"
              onClick={st.listGo}
              style="flex: none; width: 100%; padding: 18px 0; border: 0; border-bottom: 1px solid var(--ln); background: transparent; text-align: left; display: flex; align-items: center; gap: 12px"
            >
              <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px">
                <span style="font-size: 15px; color: var(--mu)">Einkaufsliste</span>
                <span style="font-size: 22px; line-height: 1.25; font-weight: 600; letter-spacing: -0.3px">
                  {st.list}
                </span>
                <span style="font-size: 15px; color: var(--mu)">{st.listS}</span>
              </span>
              <span style="color: var(--ch); display: flex">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
            <button
              type="button"
              onClick={st.foodGo}
              style="flex: none; width: 100%; padding: 18px 0; border: 0; border-bottom: 1px solid var(--ln); background: transparent; text-align: left; display: flex; align-items: center; gap: 12px"
            >
              <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px">
                <span style="font-size: 15px; color: var(--mu)">Heute zu essen</span>
                <span style="font-size: 22px; line-height: 1.25; font-weight: 600; letter-spacing: -0.3px">
                  {st.food}
                </span>
                <span style="font-size: 15px; color: var(--mu)">{st.foodS}</span>
              </span>
              <span style="color: var(--ch); display: flex">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
            <button
              type="button"
              onClick={st.sichGo}
              style="flex: none; width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 64px; display: flex; align-items: center; gap: 12px"
            >
              <span style="flex: 1; display: flex; flex-direction: column">
                <span style="font-size: 17px; font-weight: 500">Daten sichern und einlesen</span>
                <span style="font-size: 15px; color: var(--mu)">{st.sich}</span>
              </span>
              <span style="color: var(--ch); display: flex">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </main>
        </>
      )}
      {v.einkauf && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 16px) 24px 6px; display: flex; align-items: baseline; justify-content: space-between">
            <h1 style="margin: 0; font-size: 34px; line-height: 1.15; font-weight: 700; letter-spacing: -0.6px">
              Einkauf
            </h1>
            <span style="font-size: 16px; color: var(--mu)">{ek.n} offen</span>
          </header>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 0 24px 72px"
          >
            {ek.none && (
              <>
                <section style="flex: none; padding: 56px 0 0; display: flex; flex-direction: column; gap: 8px">
                  <span style="width: 56px; height: 56px; margin-bottom: 8px; border-radius: 50%; background: var(--ab); color: var(--ac); display: grid; place-items: center">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <path d="M4 9h16l-1.6 9.2a1.5 1.5 0 0 1-1.5 1.3H7.100a1.500 1.500 0 0 1-1.500-1.300z" />
                      <path d="M8.500 9l2.500-5M15.500 9L13 4" />
                    </svg>
                  </span>
                  <h2 style="margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.4px">
                    Die Liste ist leer
                  </h2>
                  <p style="margin: 0; font-size: 17px; line-height: 1.45; color: var(--mu)">
                    Trage unten ein, was fehlt, oder hake ein Gericht unter Essen an. Dann kommen die Zutaten von
                    selbst.
                  </p>
                </section>
              </>
            )}
            {ek.allDone && (
              <>
                <div style="padding: 28px 0 12px; display: flex; align-items: center; gap: 12px">
                  <span style="color: var(--ac); display: flex">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <path d="M5 12.500l4.500 4.500L19 7.500" />
                    </svg>
                  </span>
                  <span style="font-size: 20px; font-weight: 600">Alles eingekauft</span>
                </div>
              </>
            )}
            {ek.groups.map((g) => (
              <>
                <section style="flex: none">
                  <h2 style="margin: 0; padding: 12px 0 2px; font-size: 15px; font-weight: 600">{g.n}</h2>
                  {g.items.map((x) => (
                    <>
                      <button
                        type="button"
                        onClick={x.tap}
                        style="width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; display: flex; align-items: center; gap: 14px"
                      >
                        <span style="box-sizing: border-box; width: 24px; height: 24px; flex: none; border: 1.5px solid var(--bd); border-radius: 50%"></span>
                        <span style="flex: 1; min-width: 0; min-height: 47px; box-sizing: border-box; padding: 5px 0; border-bottom: 1px solid var(--ln); display: flex; align-items: center; gap: 12px">
                          <span style="flex: 1; min-width: 0; display: flex; flex-direction: column">
                            <span style="font-size: 17px; line-height: 1.25">{x.n}</span>
                            {x.has && (
                              <>
                                <span style="font-size: 13px; line-height: 1.3; color: var(--mu)">{x.src}</span>
                              </>
                            )}
                          </span>
                          <span style="font-size: 16px; color: var(--mu); white-space: nowrap">{x.q}</span>
                        </span>
                      </button>
                    </>
                  ))}
                </section>
              </>
            ))}
            {ek.hasB && (
              <>
                <section style="flex: none; margin-top: 16px">
                  <h2 style="margin: 0; padding: 8px 0 2px; font-size: 15px; font-weight: 600">Noch da?</h2>
                  {ek.basics.map((x) => (
                    <>
                      <button
                        type="button"
                        onClick={x.add}
                        style="width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 46px; border-bottom: 1px solid var(--ln); display: flex; align-items: center; justify-content: space-between; font-size: 17px"
                      >
                        <span>{x.n}</span>
                        <span style="font-size: 16px; color: var(--ac)">Auf die Liste</span>
                      </button>
                    </>
                  ))}
                </section>
              </>
            )}
            {ek.hasD && (
              <>
                <section style="flex: none; margin-top: 16px">
                  <div style="display: flex; align-items: center; justify-content: space-between">
                    <h2 style="margin: 0; font-size: 15px; font-weight: 600; color: var(--mu)">Erledigt</h2>
                    <button
                      type="button"
                      onClick={ek.weg}
                      style="border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 44px; font-size: 16px; color: var(--ac)"
                    >
                      Erledigte entfernen
                    </button>
                  </div>
                  {ek.done.map((x) => (
                    <>
                      <button
                        type="button"
                        onClick={x.tap}
                        style="width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 46px; display: flex; align-items: center; gap: 14px; color: var(--mu)"
                      >
                        <span style="width: 24px; height: 24px; flex: none; border-radius: 50%; background: var(--mu); color: var(--bg); display: grid; place-items: center">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            style="flex: none"
                          >
                            <path d="M5 12.500l4.500 4.500L19 7.500" />
                          </svg>
                        </span>
                        <span style="flex: 1; font-size: 17px; text-decoration: line-through">{x.n}</span>
                        <span style="font-size: 16px">{x.q}</span>
                      </button>
                    </>
                  ))}
                </section>
              </>
            )}
          </main>
          <div style="flex: none; background: var(--sf); padding: 2px 12px 10px; border-top: 1px solid var(--ln)">
            <div style="display: flex; align-items: center; min-height: 44px">
              <div
                class="scr"
                style="flex: 1; min-width: 0; display: flex; align-items: center; overflow-x: auto; scrollbar-width: none"
              >
                {ek.sug.map((x) => (
                  <>
                    <button
                      type="button"
                      onClick={x.add}
                      style={`flex: 1 0 auto; min-height: 44px; padding: 0 10px; border: 0; border-left: ${x.bl}; background: transparent; font-size: 16px; font-weight: 500; white-space: nowrap; color: var(--ac)`}
                    >
                      {x.n}
                    </button>
                  </>
                ))}
              </div>
              <button
                type="button"
                aria-label="Eigenes Produkt anlegen"
                onClick={ek.eigen}
                style="flex: none; min-height: 44px; padding: 0 6px 0 12px; border: 0; border-left: 1px solid var(--bd); background: transparent; font-size: 16px; font-weight: 600; color: var(--ac)"
              >
                + Eigenes
              </button>
            </div>
            <div style="display: flex; align-items: center; gap: 4px">
              <input
                type="text"
                aria-label="Artikel hinzufügen"
                placeholder="Artikel hinzufügen, z. B. 2 l Milch"
                value={ek.txt}
                onInput={ek.type}
                onKeyDown={ek.keyd}
                style="flex: 1; min-width: 0; height: 46px; box-sizing: border-box; padding: 0 16px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px"
              />
              <button
                type="button"
                aria-label="Hinzufügen"
                onClick={ek.submit}
                style="width: 46px; height: 46px; padding: 0; border: 0; background: transparent; color: var(--ac); display: grid; place-items: center"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </>
      )}
      {v.rez && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 16px) 24px 10px; display: flex; flex-direction: column; gap: 12px">
            <h1 style="margin: 0; font-size: 34px; line-height: 1.15; font-weight: 700; letter-spacing: -0.6px">
              Essen
            </h1>
            <div style="flex: none; height: 48px; box-sizing: border-box; padding: 2px; border-radius: 11px; background: var(--sg); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">
              <button
                type="button"
                aria-pressed={rz.sR.p}
                onClick={rz.sR.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${rz.sR.bg}; box-shadow: ${rz.sR.sh}; font-size: 16px; font-weight: ${rz.sR.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                Rezepte
              </button>
              <button
                type="button"
                aria-pressed={rz.sW.p}
                onClick={rz.sW.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${rz.sW.bg}; box-shadow: ${rz.sW.sh}; font-size: 16px; font-weight: ${rz.sW.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                Wochenplan
              </button>
            </div>
          </header>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 4px 24px 72px"
          >
            {rz.none && (
              <>
                <section style="flex: none; padding: 56px 0 0; display: flex; flex-direction: column; gap: 8px">
                  <span style="width: 56px; height: 56px; margin-bottom: 8px; border-radius: 50%; background: var(--ab); color: var(--ac); display: grid; place-items: center">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2.500 1-3.500 4-3.500 7.500 0 2 1 3 3.500 3" />
                    </svg>
                  </span>
                  <h2 style="margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.4px">
                    Noch keine Rezepte
                  </h2>
                  <p style="margin: 0; font-size: 17px; line-height: 1.45; color: var(--mu)">
                    Lege dein erstes Gericht an. Danach landen die Zutaten mit einem Tipp auf der Einkaufsliste.
                  </p>
                </section>
                <button
                  type="button"
                  onClick={rz.neu}
                  style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600; margin-top: 24px; flex: none"
                >
                  Erstes Rezept anlegen
                </button>
              </>
            )}
            {rz.nohit && (
              <>
                <div style="padding: 40px 0; display: flex; flex-direction: column; gap: 6px">
                  <span style="font-size: 20px; font-weight: 600">Kein Gericht gefunden</span>
                  <button
                    type="button"
                    onClick={rz.reset}
                    style="border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 44px; font-size: 17px; color: var(--ac)"
                  >
                    Suche und Filter zurücksetzen
                  </button>
                </div>
              </>
            )}
            {rz.rows.map((r) => (
              <>
                <div style="flex: none; display: flex; align-items: center; border-bottom: 1px solid var(--ln)">
                  <button
                    type="button"
                    aria-label={r.lab}
                    aria-pressed={r.on}
                    onClick={r.tap}
                    style="width: 48px; height: 64px; margin-left: -10px; flex: none; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; display: grid; place-items: center"
                  >
                    {r.off && (
                      <>
                        <span style="box-sizing: border-box; width: 24px; height: 24px; flex: none; border: 1.5px solid var(--bd); border-radius: 50%; width: 26px; height: 26px"></span>
                      </>
                    )}
                    {r.on && (
                      <>
                        <span style="width: 26px; height: 26px; border-radius: 50%; background: var(--ac); color: var(--on); display: grid; place-items: center">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            style="flex: none"
                          >
                            <path d="M5 12.500l4.500 4.500L19 7.500" />
                          </svg>
                        </span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={r.open}
                    style="flex: 1; min-width: 0; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 68px; padding: 8px 0 8px 6px; display: flex; align-items: center; gap: 10px"
                  >
                    <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px">
                      <span style="font-size: 17px; line-height: 1.25; font-weight: 500">{r.n}</span>
                      <span style="font-size: 14px; color: var(--mu)">{r.sub}</span>
                      {r.hp && (
                        <>
                          <span style="font-size: 14px; color: var(--ac)">{r.pl}</span>
                        </>
                      )}
                    </span>
                    {r.fav && (
                      <>
                        <span style="color: var(--ac); display: flex">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            style="flex: none"
                          >
                            <path
                              fill="currentColor"
                              d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"
                            />
                          </svg>
                        </span>
                      </>
                    )}
                    <span style="color: var(--ch); display: flex">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        style="flex: none"
                      >
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </button>
                </div>
              </>
            ))}
          </main>
          <div style="flex: none; background: var(--sf); padding: 8px 12px 10px; border-top: 1px solid var(--ln); display: flex; flex-direction: column; gap: 8px">
            <div style="display: flex; gap: 8px">
              {rz.f.map((f) => (
                <>
                  <button
                    type="button"
                    aria-pressed={f.p}
                    onClick={f.tap}
                    style={`flex: 1; min-height: 44px; padding: 0 8px; border: 1px solid ${f.bd}; border-radius: 12px; background: ${f.bg}; color: ${f.c}; font-size: 16px; font-weight: 500`}
                  >
                    {f.n}
                  </button>
                </>
              ))}
            </div>
            <div style="display: flex; align-items: center; gap: 4px">
              <input
                type="search"
                aria-label="Rezepte suchen"
                placeholder="Gericht oder Zutat suchen"
                value={rz.q}
                onInput={rz.type}
                style="flex: 1; min-width: 0; height: 46px; box-sizing: border-box; padding: 0 16px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px"
              />
              <button
                type="button"
                aria-label="Neues Rezept"
                onClick={rz.neu}
                style="width: 46px; height: 46px; padding: 0; border: 0; background: transparent; color: var(--ac); display: grid; place-items: center"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </div>
          </div>
        </>
      )}
      {v.woche && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 16px) 24px 10px; display: flex; flex-direction: column; gap: 12px">
            <h1 style="margin: 0; font-size: 34px; line-height: 1.15; font-weight: 700; letter-spacing: -0.6px">
              Essen
            </h1>
            <div style="flex: none; height: 48px; box-sizing: border-box; padding: 2px; border-radius: 11px; background: var(--sg); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">
              <button
                type="button"
                aria-pressed={rz.sR.p}
                onClick={rz.sR.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${rz.sR.bg}; box-shadow: ${rz.sR.sh}; font-size: 16px; font-weight: ${rz.sR.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                Rezepte
              </button>
              <button
                type="button"
                aria-pressed={rz.sW.p}
                onClick={rz.sW.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${rz.sW.bg}; box-shadow: ${rz.sW.sh}; font-size: 16px; font-weight: ${rz.sW.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                Wochenplan
              </button>
            </div>
          </header>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 4px 24px 72px"
          >
            <div style="flex: none; margin: 0 -12px; display: flex; align-items: center; justify-content: space-between">
              <button
                type="button"
                aria-label="Vorherige Woche"
                onClick={wk.prev}
                style={`width: 44px; height: 44px; padding: 0; border: 0; background: transparent; color: ${wk.c}; display: grid; place-items: center`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <h1 style="margin: 0; font-size: 17px; font-weight: 600">{wk.t}</h1>
              <button
                type="button"
                aria-label="Nächste Woche"
                onClick={wk.next}
                style={`width: 44px; height: 44px; padding: 0; border: 0; background: transparent; color: ${wk.c}; display: grid; place-items: center`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {wp.map((d) => (
              <>
                <button
                  type="button"
                  onClick={d.tap}
                  style="flex: none; width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 76px; padding: 10px 0; border-bottom: 1px solid var(--ln); display: flex; align-items: center; gap: 12px"
                >
                  <span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">
                    <span style={`font-size: 15px; font-weight: 500; color: ${d.dc}`}>{d.d}</span>
                    <span style={`font-size: 18px; line-height: 1.25; font-weight: ${d.w}; color: ${d.c}`}>{d.n}</span>
                  </span>
                  <span style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px; font-size: 14px; color: var(--mu)">
                    <span>{d.dt}</span>
                    <span>{d.sub}</span>
                  </span>
                </button>
              </>
            ))}
          </main>
        </>
      )}
      {v.detail && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 12px) 12px 0; display: flex; align-items: center; justify-content: space-between">
            <button
              type="button"
              onClick={de.back}
              style="height: 44px; padding: 0 12px 0 4px; border: 0; background: transparent; color: var(--ac); font-size: 17px; display: flex; align-items: center; gap: 2px"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                style="flex: none"
              >
                <path d="M15 5l-7 7 7 7" />
              </svg>
              <span>Zurück</span>
            </button>
            <span style="display: flex; align-items: center">
              <button
                type="button"
                aria-label={de.favL}
                aria-pressed={de.fav}
                onClick={de.favT}
                style="width: 48px; height: 48px; padding: 0; border: 0; background: transparent; color: var(--ac); display: grid; place-items: center"
              >
                {de.fav && (
                  <>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <path
                        fill="currentColor"
                        d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"
                      />
                    </svg>
                  </>
                )}
                {de.nofav && (
                  <>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <path d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z" />
                    </svg>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={de.edit}
                style="height: 44px; padding: 0 12px 0 4px; border: 0; background: transparent; color: var(--ac); font-size: 17px; display: flex; align-items: center; gap: 2px; padding: 0 12px"
              >
                Bearbeiten
              </button>
            </span>
          </header>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 8px 24px 76px"
          >
            <h1 style="margin: 0; font-size: 30px; line-height: 1.15; font-weight: 700; letter-spacing: -0.5px">
              {de.n}
            </h1>
            <div style="flex: none; padding-top: 4px; font-size: 16px; color: var(--mu)">{de.sub}</div>
            {de.hp && (
              <>
                <div style="flex: none; padding-top: 2px; font-size: 16px; color: var(--ac)">{de.pl}</div>
              </>
            )}
            <div style="flex: none; margin-top: 18px; min-height: 52px; padding: 0 4px 0 16px; border-radius: 12px; background: var(--sf); display: flex; align-items: center; justify-content: space-between">
              <span style="font-size: 17px; font-weight: 600">
                {de.p} {de.pT}
              </span>
              <span style="display: flex">
                <button
                  type="button"
                  aria-label="Eine Portion weniger"
                  onClick={de.less}
                  style="width: 48px; height: 48px; padding: 0; border: 0; background: transparent; color: var(--ac); display: grid; place-items: center"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    style="flex: none"
                  >
                    <path d="M5 12h14" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Eine Portion mehr"
                  onClick={de.more}
                  style="width: 48px; height: 48px; padding: 0; border: 0; background: transparent; color: var(--ac); display: grid; place-items: center"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    style="flex: none"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </span>
            </div>
            <h2 style="margin: 0; padding: 20px 0 4px; font-size: 17px; font-weight: 600">Zutaten</h2>
            {de.ing.map((x) => (
              <>
                <div style="flex: none; min-height: 40px; border-bottom: 1px solid var(--ln); display: flex; align-items: center; justify-content: space-between; font-size: 17px">
                  <span>{x.n}</span>
                  <span style="color: var(--mu)">{x.q}</span>
                </div>
              </>
            ))}
            {de.hb && (
              <>
                <div style="flex: none; padding-top: 10px; font-size: 15px; line-height: 1.4; color: var(--mu)">
                  Grundzutaten: {de.ba}
                </div>
              </>
            )}
            {de.hs && (
              <>
                <h2 style="margin: 0; padding: 22px 0 6px; font-size: 17px; font-weight: 600">Zubereitung</h2>
              </>
            )}
            <ol style="margin: 0; padding: 0; list-style: none; flex: none; display: flex; flex-direction: column; gap: 12px">
              {de.st.map((x) => (
                <>
                  <li style="display: flex; gap: 12px; font-size: 17px; line-height: 1.4">
                    <span style="width: 18px; flex: none; font-weight: 600; color: var(--ac)">{x.i}</span>
                    <span>{x.x}</span>
                  </li>
                </>
              ))}
            </ol>
          </main>
          <div style="flex: none; padding: 8px 24px; background: var(--bg); border-top: 1px solid var(--ln)">
            {de.off && (
              <>
                <button
                  type="button"
                  onClick={de.tap}
                  style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600"
                >
                  Auf die Einkaufsliste
                </button>
              </>
            )}
            {de.on && (
              <>
                <button
                  type="button"
                  aria-pressed="true"
                  onClick={de.tap}
                  style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600; background: var(--ab); color: var(--ac); display: flex; align-items: center; justify-content: center; gap: 8px"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    style="flex: none"
                  >
                    <path d="M5 12.500l4.500 4.500L19 7.500" />
                  </svg>
                  Steht auf der Einkaufsliste
                </button>
              </>
            )}
          </div>
        </>
      )}
      {v.rf && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 12px) 12px 0; display: flex; flex-direction: column">
            <button
              type="button"
              onClick={rf.close}
              style="height: 44px; padding: 0 12px 0 4px; border: 0; background: transparent; color: var(--ac); font-size: 17px; display: flex; align-items: center; gap: 2px; padding: 0 12px; align-self: flex-start"
            >
              Abbrechen
            </button>
            <h1 style="margin: 4px 12px 8px; font-size: 30px; line-height: 1.15; font-weight: 700; letter-spacing: -0.5px">
              {rf.title}
            </h1>
          </header>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 8px 24px 24px; gap: 16px"
          >
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
              Name
              <input
                type="text"
                value={rf.n}
                onInput={rf.sn}
                placeholder="z. B. Kartoffelsuppe"
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
              />
            </label>
            <div style="flex: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
              <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
                Minuten
                <input
                  type="text"
                  inputmode="numeric"
                  value={rf.min}
                  onInput={rf.smin}
                  style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
                />
              </label>
              <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
                Portionen
                <input
                  type="text"
                  inputmode="numeric"
                  value={rf.por}
                  onInput={rf.spor}
                  style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
                />
              </label>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={rf.veg}
              onClick={rf.sveg}
              style="flex: none; width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 44px; display: flex; align-items: center; justify-content: space-between; font-size: 17px"
            >
              <span>Vegetarisch</span>
              <span
                style={`width: 51px; height: 31px; box-sizing: border-box; padding: 2px; border-radius: 16px; background: ${rf.vbg}`}
              >
                <span
                  style={`display: block; width: 27px; height: 27px; border-radius: 50%; background: #FFFFFF; transform: translateX(${rf.vx}px)`}
                ></span>
              </span>
            </button>
            <section style="flex: none; display: flex; flex-direction: column; gap: 8px">
              <h2 style="margin: 0; font-size: 15px; font-weight: 600; color: var(--mu)">Zutaten</h2>
              {rf.ing.map((g) => (
                <>
                  <div style="display: flex; gap: 6px">
                    <input
                      type="text"
                      inputmode="decimal"
                      aria-label={`${g.no}, Menge`}
                      placeholder="Menge"
                      value={g.q}
                      onInput={g.sq}
                      style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400; width: 74px; flex: none; padding: 0 10px"
                    />
                    <select
                      aria-label={`${g.no}, Einheit`}
                      value={g.u}
                      onChange={g.su}
                      style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400; width: 92px; flex: none; padding: 0 8px"
                    >
                      {rf.units.map((u) => (
                        <>
                          <option value={u}>{u}</option>
                        </>
                      ))}
                    </select>
                    <input
                      type="text"
                      aria-label={`${g.no}, Name`}
                      placeholder="Zutat"
                      value={g.n}
                      onInput={g.sn}
                      style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400; flex: 1; min-width: 0"
                    />
                  </div>
                </>
              ))}
              <button
                type="button"
                onClick={rf.add}
                style="border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 44px; display: flex; align-items: center; gap: 8px; font-size: 17px; color: var(--ac)"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Zutat hinzufügen
              </button>
            </section>
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
              Grundzutaten, mit Komma getrennt
              <input
                type="text"
                value={rf.ba}
                onInput={rf.sba}
                placeholder="Salz, Öl"
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
              />
            </label>
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
              Zubereitung, ein Schritt pro Zeile
              <textarea
                rows="6"
                value={rf.st}
                onInput={rf.sst}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400; height: auto; padding: 12px 14px; line-height: 1.4; resize: none"
              ></textarea>
            </label>
            {rf.alt && (
              <>
                <button
                  type="button"
                  onClick={rf.del}
                  style="border: 0; background: transparent; padding: 0; text-align: left; color: inherit; flex: none; min-height: 48px; font-size: 17px; color: var(--ac)"
                >
                  Rezept löschen
                </button>
              </>
            )}
          </main>
          <div style="flex: none; padding: 8px 24px calc(env(safe-area-inset-bottom, 0px) + 12px); background: var(--bg); border-top: 1px solid var(--ln)">
            {hasErr && (
              <>
                <div
                  role="alert"
                  style="display: flex; align-items: center; gap: 6px; padding: 2px 0 10px; font-size: 15px; font-weight: 600"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.0"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    style="flex: none"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7.500v5.500M12 16.300v.200" />
                  </svg>
                  {err}
                </div>
              </>
            )}
            <button
              type="button"
              onClick={rf.save}
              style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600"
            >
              Rezept speichern
            </button>
          </div>
        </>
      )}
      {v.fin && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 12px) 24px 0; display: flex; flex-direction: column">
            <div style="flex: none; height: 48px; box-sizing: border-box; padding: 2px; border-radius: 11px; background: var(--sg); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">
              <button
                type="button"
                aria-pressed={fi.p.p}
                onClick={fi.p.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${fi.p.bg}; box-shadow: ${fi.p.sh}; font-size: 16px; font-weight: ${fi.p.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.0"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                Privat
              </button>
              <button
                type="button"
                aria-pressed={fi.h.p}
                onClick={fi.h.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${fi.h.bg}; box-shadow: ${fi.h.sh}; font-size: 16px; font-weight: ${fi.h.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.0"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <circle cx="9" cy="8.500" r="3.200" />
                  <path d="M3 19c0-3.300 2.700-5.500 6-5.500s6 2.200 6 5.500M15.500 5.600a3.200 3.200 0 0 1 0 5.800M17.500 14c2.100.700 3.500 2.600 3.500 5" />
                </svg>
                Haushalt
              </button>
            </div>
            <div style="margin: 6px -24px 0; padding: 0 24px; border-bottom: 1px solid var(--ln); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr))">
              {fi.t.map((t) => (
                <>
                  <button
                    type="button"
                    aria-pressed={t.p}
                    onClick={t.go}
                    style={`height: 44px; padding: 0; border: 0; border-bottom: 2px solid ${t.b}; background: transparent; font-size: 16px; font-weight: ${t.w}; color: ${t.c}`}
                  >
                    {t.n}
                  </button>
                </>
              ))}
            </div>
          </header>
        </>
      )}
      {v.monat && (
        <>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 4px 24px 24px"
          >
            <div style="flex: none; margin: 0 -12px; display: flex; align-items: center; justify-content: space-between">
              <button
                type="button"
                aria-label="Vormonat"
                onClick={mo.prev}
                style={`width: 44px; height: 44px; padding: 0; border: 0; background: transparent; color: ${mo.pc}; display: grid; place-items: center`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <h1 style="margin: 0; font-size: 17px; font-weight: 600">{mo.t}</h1>
              <button
                type="button"
                aria-label="Nächster Monat"
                onClick={mo.next}
                style={`width: 44px; height: 44px; padding: 0; border: 0; background: transparent; color: ${mo.nc}; display: grid; place-items: center`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {mo.has && (
              <>
                <section style="flex: none; padding: 4px 0 14px; text-align: center">
                  <div style="font-size: 15px; color: var(--mu)">{mo.lab}</div>
                  <div style="font-size: 48px; line-height: 1.15; font-weight: 600; letter-spacing: -1.6px; white-space: nowrap">
                    {mo.sur}
                  </div>
                  {mo.miss && (
                    <>
                      <div style="display: flex; align-items: center; justify-content: center; gap: 6px; padding-top: 4px; font-size: 15px; color: var(--ac)">
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2.0"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          aria-hidden="true"
                          style="flex: none"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7.500v5.500M12 16.300v.200" />
                        </svg>
                        {mo.missT}
                      </div>
                    </>
                  )}
                </section>
              </>
            )}
            {mo.blank && (
              <>
                <section style="flex: none; padding: 20px 0 22px; display: flex; flex-direction: column; gap: 6px">
                  <h2 style="margin: 0; font-size: 26px; font-weight: 700; letter-spacing: -0.4px">{mo.newT}</h2>
                  <p style="margin: 0; font-size: 16px; line-height: 1.45; color: var(--mu)">{mo.newS}</p>
                </section>
              </>
            )}
            <section style="flex: none">
              <div style="min-height: 30px; display: flex; align-items: center; justify-content: space-between; font-size: 17px">
                <span>Einnahmen</span>
                <span style="font-weight: 600">{mo.inc}</span>
              </div>
              <div style="min-height: 30px; display: flex; align-items: center; justify-content: space-between; font-size: 17px">
                <span style="display: flex; align-items: center; gap: 8px">
                  <span style="width: 10px; height: 10px; border-radius: 3px; background: var(--ac)"></span>Fixe
                  Ausgaben <span style="color: var(--mu)">{mo.pf} %</span>
                </span>
                <span style="font-weight: 600">{mo.fix}</span>
              </div>
              <div style="min-height: 30px; display: flex; align-items: center; justify-content: space-between; font-size: 17px">
                <span style="display: flex; align-items: center; gap: 8px">
                  <span style="width: 10px; height: 10px; border-radius: 3px; background: var(--b2)"></span>Variable
                  Ausgaben <span style="color: var(--mu)">{mo.pv} %</span>
                </span>
                <span style="font-weight: 600">{mo.vr}</span>
              </div>
              <div
                aria-hidden="true"
                style="margin-top: 10px; height: 8px; border-radius: 4px; overflow: hidden; background: var(--sg); display: flex"
              >
                <span style={`flex: ${mo.ff} 1 0px; border-radius: 4px; background: var(--ac)`}></span>
                <span style={`flex: ${mo.fv} 1 0px; border-radius: 4px; background: var(--b2)`}></span>
              </div>
            </section>
            {mo.g.map((g) => (
              <>
                <section style="flex: none">
                  <h2 style="margin: 0; padding: 18px 0 4px; font-size: 15px; font-weight: 600; color: var(--mu)">
                    {g.t}
                  </h2>
                  {g.c.map((c) => (
                    <>
                      <div style="border-bottom: 1px solid var(--ln)">
                        <button
                          type="button"
                          aria-expanded={c.op}
                          onClick={c.tog}
                          style="width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 50px; display: flex; align-items: center; gap: 8px"
                        >
                          <span style="flex: 1; font-size: 17px; font-weight: 500">{c.n}</span>
                          <span style="font-size: 14px; color: var(--mu)">{c.pc}</span>
                          <span style="min-width: 88px; text-align: right; font-size: 17px; white-space: nowrap">
                            {c.sum}
                          </span>
                          <span style={`display: flex; color: var(--mu); transform: rotate(${c.rot}deg)`}>
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="2.2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              aria-hidden="true"
                              style="flex: none"
                            >
                              <path d="M5 9l7 7 7-7" />
                            </svg>
                          </span>
                        </button>
                        {c.op && (
                          <>
                            <div style="padding: 0 24px 8px 16px">
                              {c.rows.map((x) => (
                                <>
                                  <button
                                    type="button"
                                    onClick={x.tap}
                                    style="width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 44px; display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 16px; color: var(--mu)"
                                  >
                                    <span>{x.n}</span>
                                    <span style={`white-space: nowrap; color: ${x.c}`}>{x.v}</span>
                                  </button>
                                </>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </>
                  ))}
                </section>
              </>
            ))}
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu); margin-top: 20px">
              Notiz zum Monat
              <textarea
                rows="3"
                value={mo.note}
                onInput={mo.setNote}
                placeholder="Was war besonders?"
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400; height: auto; padding: 12px 14px; line-height: 1.4; resize: none"
              ></textarea>
            </label>
            <button
              type="button"
              onClick={mo.kat}
              style="flex: none; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; margin-top: 8px; min-height: 48px; display: flex; align-items: center; justify-content: space-between; font-size: 17px; color: var(--ac)"
            >
              Kategorien anpassen
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                style="flex: none"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </main>
          <div style="flex: none; padding: 8px 24px; background: var(--bg); border-top: 1px solid var(--ln)">
            <button
              type="button"
              onClick={mo.start}
              style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600"
            >
              {mo.cta}
            </button>
          </div>
        </>
      )}
      {v.verlauf && (
        <>
          <div style="flex: none; padding: 10px 24px">
            <div style="flex: none; height: 48px; box-sizing: border-box; padding: 2px; border-radius: 11px; background: var(--sg); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">
              <button
                type="button"
                aria-pressed={vl.j.p}
                onClick={vl.j.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${vl.j.bg}; box-shadow: ${vl.j.sh}; font-size: 16px; font-weight: ${vl.j.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                Jahr
              </button>
              <button
                type="button"
                aria-pressed={vl.m.p}
                onClick={vl.m.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${vl.m.bg}; box-shadow: ${vl.m.sh}; font-size: 16px; font-weight: ${vl.m.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                Mehrere Jahre
              </button>
            </div>
          </div>
        </>
      )}
      {v.jahr && (
        <>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 2px 24px 24px"
          >
            <div style="flex: none; margin: 0 -12px; display: flex; align-items: center; justify-content: space-between">
              <button
                type="button"
                aria-label="Vorjahr"
                onClick={jr.prev}
                style={`width: 44px; height: 44px; padding: 0; border: 0; background: transparent; color: ${jr.pc}; display: grid; place-items: center`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <h1 style="margin: 0; font-size: 17px; font-weight: 600">{jr.y}</h1>
              <button
                type="button"
                aria-label="Nächstes Jahr"
                onClick={jr.next}
                style={`width: 44px; height: 44px; padding: 0; border: 0; background: transparent; color: ${jr.nc}; display: grid; place-items: center`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <section style="flex: none; display: flex; align-items: baseline; justify-content: space-between; gap: 8px">
              <span style="font-size: 15px; color: var(--mu)">Überschuss</span>
              <span style="font-size: 28px; font-weight: 600; letter-spacing: -0.6px">{jr.sur}</span>
            </section>
            <div style="flex: none; display: flex; gap: 16px; padding-top: 10px; font-size: 13px; color: var(--mu)">
              <span style="display: flex; align-items: center; gap: 6px">
                <span style="width: 10px; height: 10px; border-radius: 3px; background: var(--nt)"></span>Einnahmen
              </span>
              <span style="display: flex; align-items: center; gap: 6px">
                <span style="width: 10px; height: 10px; border-radius: 3px; background: var(--ac)"></span>Fix
              </span>
              <span style="display: flex; align-items: center; gap: 6px">
                <span style="width: 10px; height: 10px; border-radius: 3px; background: var(--b2)"></span>Variabel
              </span>
            </div>
            <div
              role="img"
              aria-label={jr.al}
              style="flex: none; height: 158px; margin-top: 8px; display: flex; align-items: flex-end"
            >
              {jr.bars.map((b) => (
                <>
                  <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px">
                    <div style="width: 100%; display: flex; align-items: flex-end; justify-content: center; gap: 2px; border-bottom: 1px solid var(--bd)">
                      <span
                        style={`width: 8px; height: ${b.i}px; border-radius: 3px 3px 0 0; background: var(--nt)`}
                      ></span>
                      <span style="width: 8px; display: flex; flex-direction: column; gap: 2px">
                        <span style={`height: ${b.v}px; border-radius: 3px 3px 0 0; background: var(--b2)`}></span>
                        <span style={`height: ${b.f}px; background: var(--ac)`}></span>
                      </span>
                    </div>
                    <span style="font-size: 13px; color: var(--mu)">{b.l}</span>
                  </div>
                </>
              ))}
            </div>
            <table class="t" style="width: 100%; margin-top: 12px; font-size: 13px">
              <thead>
                <tr>
                  <th
                    scope="col"
                    style="width: 16%; padding: 0 0 6px; border-bottom: 1px solid var(--bd); text-align: right; font-weight: 500; color: var(--mu); text-align: left"
                  >
                    Monat
                  </th>
                  <th
                    scope="col"
                    style="width: 28%; padding: 0 0 6px; border-bottom: 1px solid var(--bd); text-align: right; font-weight: 500; color: var(--mu)"
                  >
                    Einnahmen
                  </th>
                  <th
                    scope="col"
                    style="width: 28%; padding: 0 0 6px; border-bottom: 1px solid var(--bd); text-align: right; font-weight: 500; color: var(--mu)"
                  >
                    Ausgaben
                  </th>
                  <th
                    scope="col"
                    style="width: 28%; padding: 0 0 6px; border-bottom: 1px solid var(--bd); text-align: right; font-weight: 500; color: var(--mu)"
                  >
                    Überschuss
                  </th>
                </tr>
              </thead>
              <tbody>
                {jr.rows.map((r) => (
                  <>
                    <tr>
                      <th
                        scope="row"
                        style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap; text-align: left"
                      >
                        <button
                          type="button"
                          aria-label={r.al}
                          onClick={r.go}
                          style="border: 0; background: transparent; padding: 0; text-align: left; color: inherit; width: 100%; height: 44px; font-size: 14px; font-weight: 500; color: var(--ac)"
                        >
                          {r.m}
                        </button>
                      </th>
                      <td style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap">
                        {r.i}
                      </td>
                      <td style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap">
                        {r.a}
                      </td>
                      <td style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap; font-weight: 600">
                        {r.s}
                      </td>
                    </tr>
                  </>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th
                    scope="row"
                    style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap; height: 44px; text-align: left; font-weight: 600"
                  >
                    Jahr
                  </th>
                  <td style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap; font-weight: 600">
                    {jr.inc}
                  </td>
                  <td style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap; font-weight: 600">
                    {jr.aus}
                  </td>
                  <td style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap; font-weight: 600">
                    {jr.sur}
                  </td>
                </tr>
              </tfoot>
            </table>
            {jr.hn && (
              <>
                <p style="margin: 10px 0 0; font-size: 14px; color: var(--mu)">{jr.note}</p>
              </>
            )}
          </main>
        </>
      )}
      {v.mehr && (
        <>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 16px 24px 24px"
          >
            <h1 style="margin: 0; font-size: 20px; font-weight: 600">{mj.t}</h1>
            <div style="flex: none; display: flex; gap: 16px; padding-top: 10px; font-size: 13px; color: var(--mu)">
              <span style="display: flex; align-items: center; gap: 6px">
                <span style="width: 10px; height: 10px; border-radius: 3px; background: var(--nt)"></span>Einnahmen
              </span>
              <span style="display: flex; align-items: center; gap: 6px">
                <span style="width: 10px; height: 10px; border-radius: 3px; background: var(--ac)"></span>Fix
              </span>
              <span style="display: flex; align-items: center; gap: 6px">
                <span style="width: 10px; height: 10px; border-radius: 3px; background: var(--b2)"></span>Variabel
              </span>
            </div>
            <div
              role="img"
              aria-label="Einnahmen und Ausgaben pro Jahr"
              style="flex: none; height: 158px; margin-top: 8px; display: flex; align-items: flex-end"
            >
              {mj.bars.map((b) => (
                <>
                  <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px">
                    <div style="width: 100%; display: flex; align-items: flex-end; justify-content: center; gap: 3px; border-bottom: 1px solid var(--bd)">
                      <span
                        style={`width: 20px; height: ${b.i}px; border-radius: 3px 3px 0 0; background: var(--nt)`}
                      ></span>
                      <span style="width: 20px; display: flex; flex-direction: column; gap: 2px">
                        <span style={`height: ${b.v}px; border-radius: 3px 3px 0 0; background: var(--b2)`}></span>
                        <span style={`height: ${b.f}px; background: var(--ac)`}></span>
                      </span>
                    </div>
                    <span style="font-size: 13px; color: var(--mu)">{b.l}</span>
                  </div>
                </>
              ))}
            </div>
            <table class="t" style="width: 100%; margin-top: 12px; font-size: 13px">
              <thead>
                <tr>
                  <th
                    scope="col"
                    style="width: 13%; padding: 0 0 6px; border-bottom: 1px solid var(--bd); text-align: right; font-weight: 500; color: var(--mu); text-align: left"
                  >
                    Jahr
                  </th>
                  <th
                    scope="col"
                    style="width: 29%; padding: 0 0 6px; border-bottom: 1px solid var(--bd); text-align: right; font-weight: 500; color: var(--mu)"
                  >
                    Einnahmen
                  </th>
                  <th
                    scope="col"
                    style="width: 29%; padding: 0 0 6px; border-bottom: 1px solid var(--bd); text-align: right; font-weight: 500; color: var(--mu)"
                  >
                    Ausgaben
                  </th>
                  <th
                    scope="col"
                    style="width: 29%; padding: 0 0 6px; border-bottom: 1px solid var(--bd); text-align: right; font-weight: 500; color: var(--mu)"
                  >
                    Überschuss
                  </th>
                </tr>
              </thead>
              <tbody>
                {mj.rows.map((r) => (
                  <>
                    <tr>
                      <th
                        scope="row"
                        style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap; height: 38px; text-align: left; font-weight: 500"
                      >
                        {r.y}
                      </th>
                      <td style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap">
                        {r.i}
                      </td>
                      <td style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap">
                        {r.a}
                      </td>
                      <td style="padding: 0; border-bottom: 1px solid var(--ln); text-align: right; white-space: nowrap; font-weight: 600">
                        {r.s}
                      </td>
                    </tr>
                  </>
                ))}
              </tbody>
            </table>
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu); margin-top: 24px">
              Entwicklung einer Kategorie
              <select
                value={mj.vc}
                onChange={mj.set}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
              >
                {mj.opts.map((x) => (
                  <>
                    <option value={x.v}>{x.n}</option>
                  </>
                ))}
              </select>
            </label>
            <div style="flex: none; padding-top: 14px; font-size: 14px; color: var(--mu)">Durchschnitt pro Monat</div>
            <div style="flex: none; height: 146px; display: flex; align-items: flex-end">
              {mj.cb.map((b) => (
                <>
                  <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 5px; font-size: 13px">
                    <span style="white-space: nowrap">{b.v}</span>
                    <span
                      style={`width: 24px; height: ${b.h}px; border-radius: 4px 4px 0 0; background: ${b.c}`}
                    ></span>
                    <span style="color: var(--mu)">{b.l}</span>
                  </div>
                </>
              ))}
            </div>
            <p style="margin: 12px 0 0; flex: none; font-size: 16px; line-height: 1.45">{mj.ct}</p>
          </main>
        </>
      )}
      {v.con && (
        <>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 12px 24px 24px"
          >
            {co.none && (
              <>
                <section style="flex: none; padding: 56px 0 0; display: flex; flex-direction: column; gap: 8px">
                  <span style="width: 56px; height: 56px; margin-bottom: 8px; border-radius: 50%; background: var(--ab); color: var(--ac); display: grid; place-items: center">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <rect x="4" y="5.500" width="16" height="14.500" rx="2" />
                      <path d="M4 10h16M8.500 3v4M15.500 3v4" />
                    </svg>
                  </span>
                  <h2 style="margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.4px">
                    Noch keine Verträge
                  </h2>
                  <p style="margin: 0; font-size: 17px; line-height: 1.45; color: var(--mu)">
                    Trage Anbieter, Kosten und Kündigungsfrist ein. Du wirst in der App rechtzeitig erinnert und die
                    fixe Ausgabe füllt sich von selbst.
                  </p>
                </section>
              </>
            )}
            {co.rem.map((r) => (
              <>
                <div
                  role="status"
                  style="flex: none; margin-bottom: 8px; padding: 14px 16px; border-radius: 14px; background: var(--ab); display: flex; align-items: center; gap: 12px"
                >
                  <span style="color: var(--ac); display: flex">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.9"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 21h4" />
                    </svg>
                  </span>
                  <span style="flex: 1; display: flex; flex-direction: column; gap: 2px">
                    <span style="font-size: 16px; line-height: 1.3; font-weight: 600">{r.t}</span>
                    <span style="font-size: 15px; color: var(--mu)">{r.s}</span>
                  </span>
                </div>
              </>
            ))}
            {co.rows.map((r) => (
              <>
                <button
                  type="button"
                  onClick={r.tap}
                  style="flex: none; width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; padding: 13px 0; border-bottom: 1px solid var(--ln); display: flex; flex-direction: column; gap: 2px"
                >
                  <span style="width: 100%; display: flex; justify-content: space-between; gap: 10px; font-size: 17px; font-weight: 600">
                    <span>{r.n}</span>
                    <span style={`white-space: nowrap; color: ${r.lc}`}>{r.l}</span>
                  </span>
                  <span style="width: 100%; display: flex; justify-content: space-between; gap: 10px; font-size: 15px">
                    <span>{r.c}</span>
                    <span style="white-space: nowrap">{r.k} im Monat</span>
                  </span>
                  <span style="width: 100%; display: flex; justify-content: space-between; gap: 10px; font-size: 14px; color: var(--mu)">
                    <span>{r.d}</span>
                    <span>{r.e}</span>
                  </span>
                </button>
              </>
            ))}
          </main>
          <div style="flex: none; padding: 8px 24px; background: var(--bg); border-top: 1px solid var(--ln)">
            <button
              type="button"
              onClick={co.neu}
              style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600"
            >
              Vertrag hinzufügen
            </button>
          </div>
        </>
      )}
      {v.cf && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 12px) 12px 0; display: flex; flex-direction: column">
            <button
              type="button"
              onClick={cf.close}
              style="height: 44px; padding: 0 12px 0 4px; border: 0; background: transparent; color: var(--ac); font-size: 17px; display: flex; align-items: center; gap: 2px; padding: 0 12px; align-self: flex-start"
            >
              Abbrechen
            </button>
            <h1 style="margin: 4px 12px 8px; font-size: 30px; line-height: 1.15; font-weight: 700; letter-spacing: -0.5px">
              {cf.title}
            </h1>
          </header>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 8px 24px 24px; gap: 16px"
          >
            <div style="flex: none; height: 48px; box-sizing: border-box; padding: 2px; border-radius: 11px; background: var(--sg); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">
              <button
                type="button"
                aria-pressed={cf.p.p}
                onClick={cf.p.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${cf.p.bg}; box-shadow: ${cf.p.sh}; font-size: 16px; font-weight: ${cf.p.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.0"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                Privat
              </button>
              <button
                type="button"
                aria-pressed={cf.h.p}
                onClick={cf.h.go}
                style={`padding: 0; border: 0; border-radius: 9px; background: ${cf.h.bg}; box-shadow: ${cf.h.sh}; font-size: 16px; font-weight: ${cf.h.fw}; display: flex; align-items: center; justify-content: center; gap: 6px`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.0"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <circle cx="9" cy="8.500" r="3.200" />
                  <path d="M3 19c0-3.300 2.700-5.500 6-5.500s6 2.200 6 5.500M15.500 5.600a3.200 3.200 0 0 1 0 5.800M17.500 14c2.100.700 3.500 2.600 3.500 5" />
                </svg>
                Haushalt
              </button>
            </div>
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
              Anbieter
              <input
                type="text"
                value={cf.who}
                onInput={cf.sw}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
              />
            </label>
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
              Kosten pro Monat in €
              <input
                type="text"
                inputmode="decimal"
                placeholder="0,00"
                value={cf.cost}
                onInput={cf.sk}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
              />
            </label>
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
              Füllt diese fixe Ausgabe vor
              <select
                value={cf.c}
                onChange={cf.sc}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
              >
                {cf.ops.map((x) => (
                  <>
                    <option value={x.v}>{x.n}</option>
                  </>
                ))}
              </select>
            </label>
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
              Laufzeit bis
              <input
                type="date"
                value={cf.end}
                onInput={cf.se}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
              />
            </label>
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
              Kündbar bis
              <input
                type="date"
                value={cf.due}
                onInput={cf.sd}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
              />
            </label>
            <label style="flex: none; display: flex; flex-direction: column; gap: 6px; font-size: 15px; font-weight: 600; color: var(--mu)">
              Erinnerung
              <select
                value={cf.rem}
                onChange={cf.sr}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400"
              >
                <option value="14">2 Wochen vor der Frist</option>
                <option value="30">1 Monat vor der Frist</option>
                <option value="90">3 Monate vor der Frist</option>
              </select>
            </label>
            {cf.alt && (
              <>
                <button
                  type="button"
                  onClick={cf.del}
                  style="border: 0; background: transparent; padding: 0; text-align: left; color: inherit; flex: none; min-height: 48px; font-size: 17px; color: var(--ac)"
                >
                  Vertrag löschen
                </button>
              </>
            )}
          </main>
          <div style="flex: none; padding: 8px 24px calc(env(safe-area-inset-bottom, 0px) + 12px); background: var(--bg); border-top: 1px solid var(--ln)">
            {hasErr && (
              <>
                <div
                  role="alert"
                  style="display: flex; align-items: center; gap: 6px; padding: 2px 0 10px; font-size: 15px; font-weight: 600"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.0"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    style="flex: none"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7.500v5.500M12 16.300v.200" />
                  </svg>
                  {err}
                </div>
              </>
            )}
            <button
              type="button"
              onClick={cf.save}
              style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600"
            >
              Vertrag speichern
            </button>
          </div>
        </>
      )}
      {v.kat && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 12px) 12px 0; display: flex; align-items: center">
            <button
              type="button"
              onClick={ka.back}
              style="height: 44px; padding: 0 12px 0 4px; border: 0; background: transparent; color: var(--ac); font-size: 17px; display: flex; align-items: center; gap: 2px"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                style="flex: none"
              >
                <path d="M15 5l-7 7 7 7" />
              </svg>
              <span>Monat</span>
            </button>
          </header>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 4px 24px 40px"
          >
            <h1 style="margin: 0; font-size: 30px; line-height: 1.15; font-weight: 700; letter-spacing: -0.5px">
              Kategorien {ka.ar}
            </h1>
            <p style="margin: 8px 0 0; font-size: 15px; line-height: 1.45; color: var(--mu)">
              Ausgeblendete Kategorien bleiben in Monaten stehen, in denen schon ein Betrag eingetragen ist.
            </p>
            {ka.g.map((g) => (
              <>
                <section style="flex: none">
                  <h2 style="margin: 0; padding: 20px 0 2px; font-size: 15px; font-weight: 600; color: var(--mu)">
                    {g.n}
                  </h2>
                  {g.rows.map((x) => (
                    <>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={x.on}
                        onClick={x.tap}
                        style="width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 48px; border-bottom: 1px solid var(--ln); display: flex; align-items: center; justify-content: space-between; font-size: 17px"
                      >
                        <span>{x.n}</span>
                        <span
                          style={`width: 51px; height: 31px; flex: none; box-sizing: border-box; padding: 2px; border-radius: 16px; background: ${x.bg}`}
                        >
                          <span
                            style={`display: block; width: 27px; height: 27px; border-radius: 50%; background: #FFFFFF; transform: translateX(${x.x}px)`}
                          ></span>
                        </span>
                      </button>
                    </>
                  ))}
                </section>
              </>
            ))}
          </main>
          <div style="flex: none; background: var(--sf); border-top: 1px solid var(--ln); padding: 12px 12px calc(env(safe-area-inset-bottom, 0px) + 10px); display: flex; flex-direction: column; gap: 8px">
            <div style="display: flex; gap: 8px">
              <input
                type="text"
                aria-label="Name der eigenen Kategorie"
                placeholder="Eigene Kategorie"
                value={ka.nc}
                onInput={ka.sn}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400; flex: 1; min-width: 0"
              />
              <select
                aria-label="Gruppe"
                value={ka.ng}
                onChange={ka.sg}
                style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px; font-weight: 400; width: 150px; flex: none; padding: 0 8px"
              >
                {ka.ops.map((x) => (
                  <>
                    <option value={x.v}>{x.n}</option>
                  </>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={ka.add}
              style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600"
            >
              Kategorie hinzufügen
            </button>
          </div>
        </>
      )}
      {v.ab && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 12px) 12px 0; display: grid; grid-template-columns: 48px 1fr 48px; align-items: center">
            <button
              type="button"
              aria-label="Schließen"
              onClick={ab.close}
              style="width: 48px; height: 48px; padding: 0; border: 0; background: transparent; color: var(--ac); display: grid; place-items: center"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                style="flex: none"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <span style="text-align: center; font-size: 17px; font-weight: 600">{ab.t}</span>
            <span></span>
          </header>
          <div style="flex: none; display: flex; align-items: center; justify-content: center; gap: 5px; font-size: 14px; color: var(--mu)">
            {ab.priv && (
              <>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </>
            )}
            {ab.house && (
              <>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <circle cx="9" cy="8.500" r="3.200" />
                  <path d="M3 19c0-3.300 2.700-5.500 6-5.500s6 2.200 6 5.500M15.500 5.600a3.200 3.200 0 0 1 0 5.800M17.500 14c2.100.700 3.500 2.600 3.500 5" />
                </svg>
              </>
            )}
            {ab.ar}
          </div>
          {ab.multi && (
            <>
              <div style="flex: none; padding: 18px 24px 0; display: flex; align-items: center; gap: 12px">
                <span aria-hidden="true" style="flex: 1; height: 6px; border-radius: 3px; background: var(--sg)">
                  <span
                    style={`display: block; height: 6px; border-radius: 3px; width: ${ab.w}%; background: var(--ac)`}
                  ></span>
                </span>
                <span style="font-size: 14px; color: var(--mu)">{ab.pos}</span>
              </div>
            </>
          )}
          <main style="flex: 1; min-height: 0; padding: 0 24px; display: flex; flex-direction: column; justify-content: center; text-align: center">
            <div style="font-size: 16px; color: var(--mu)">{ab.g}</div>
            <h1 style="margin: 2px 0 0; font-size: 26px; line-height: 1.2; font-weight: 700; letter-spacing: -0.4px; text-wrap: balance">
              {ab.n}
            </h1>
            <div
              aria-live="polite"
              style={`padding: 20px 0 10px; font-size: 54px; line-height: 1.1; font-weight: 600; letter-spacing: -1.8px; white-space: nowrap; color: ${ab.ac}`}
            >
              {ab.amt}
            </div>
            <div style="font-size: 17px">{ab.pm}</div>
            {ab.pre && (
              <>
                <div style="padding-top: 4px; font-size: 15px; color: var(--mu)">{ab.preT}</div>
              </>
            )}
          </main>
          <div style="flex: none; background: var(--sf); border-top: 1px solid var(--ln); padding: 8px 12px calc(env(safe-area-inset-bottom, 0px) + 10px)">
            <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px">
              {ab.keys.map((k) => (
                <>
                  <button
                    type="button"
                    aria-label={k.l}
                    onClick={k.tap}
                    style="height: 58px; border: 0; border-radius: 10px; background: var(--bg); font-size: 27px; font-weight: 500"
                  >
                    {k.x}
                  </button>
                </>
              ))}
              <button
                type="button"
                aria-label="Letzte Ziffer löschen"
                onClick={ab.del}
                style="height: 58px; border: 0; border-radius: 10px; background: transparent; display: grid; place-items: center"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  style="flex: none"
                >
                  <path d="M9 5h10a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 19 19H9l-6-7zM11 9.500l5 5M16 9.500l-5 5" />
                </svg>
              </button>
            </div>
            <div style="margin-top: 10px; display: flex; gap: 8px">
              {ab.canBack && (
                <>
                  <button
                    type="button"
                    aria-label="Vorherige Kategorie"
                    onClick={ab.back}
                    style="width: 48px; height: 50px; flex: none; padding: 0; border: 0; background: transparent; color: var(--ac); display: grid; place-items: center"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                      style="flex: none"
                    >
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                </>
              )}
              {ab.multi && (
                <>
                  <button
                    type="button"
                    onClick={ab.skip}
                    style="flex: 1; height: 50px; border: 0; background: transparent; color: var(--ac); font-size: 17px; font-weight: 500"
                  >
                    Überspringen
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={ab.next}
                style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600; flex: 1.2; width: auto; height: 50px"
              >
                {ab.nextT}
              </button>
            </div>
          </div>
        </>
      )}
      {v.abe && (
        <>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: calc(env(safe-area-inset-top, 0px) + 40px) 24px 24px"
          >
            <span style="width: 56px; height: 56px; flex: none; border-radius: 50%; background: var(--ab); color: var(--ac); display: grid; place-items: center">
              {ae.ok && (
                <>
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    style="flex: none"
                  >
                    <path d="M5 12.500l4.500 4.500L19 7.500" />
                  </svg>
                </>
              )}
              {ae.nok && (
                <>
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.0"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    style="flex: none"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7.500v5.500M12 16.300v.200" />
                  </svg>
                </>
              )}
            </span>
            <h1 style="margin: 20px 0 0; font-size: 34px; line-height: 1.15; font-weight: 700; letter-spacing: -0.6px">
              {ae.h}
            </h1>
            <div style="flex: none; padding: 28px 0 20px">
              <div style="font-size: 15px; color: var(--mu)">{ae.lab}</div>
              <div style="font-size: 48px; line-height: 1.15; font-weight: 600; letter-spacing: -1.6px">{ae.sur}</div>
            </div>
            <div style="min-height: 30px; display: flex; align-items: center; justify-content: space-between; font-size: 17px; flex: none">
              <span>Einnahmen</span>
              <span style="font-weight: 600">{ae.inc}</span>
            </div>
            <div style="min-height: 30px; display: flex; align-items: center; justify-content: space-between; font-size: 17px; flex: none">
              <span>Fixe Ausgaben</span>
              <span style="font-weight: 600">{ae.fix}</span>
            </div>
            <div style="min-height: 30px; display: flex; align-items: center; justify-content: space-between; font-size: 17px; flex: none">
              <span>Variable Ausgaben</span>
              <span style="font-weight: 600">{ae.vr}</span>
            </div>
            {ae.nok && (
              <>
                <section style="flex: none; padding-top: 28px">
                  <h2 style="margin: 0 0 4px; font-size: 15px; font-weight: 600; color: var(--mu)">Noch offen</h2>
                  {ae.miss.map((x) => (
                    <>
                      <div style="min-height: 40px; border-bottom: 1px solid var(--ln); display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 17px">
                        <span style="min-width: 0; overflow-wrap: anywhere; hyphens: auto">{x.n}</span>
                        <span style="flex: none; font-size: 14px; color: var(--mu)">{x.v}</span>
                      </div>
                    </>
                  ))}
                </section>
              </>
            )}
          </main>
          <div style="flex: none; padding: 8px 24px calc(env(safe-area-inset-bottom, 0px) + 12px); display: flex; flex-direction: column; gap: 4px">
            {ae.nok && (
              <>
                <button
                  type="button"
                  onClick={ae.rest}
                  style="width: 100%; height: 46px; border: 0; background: transparent; color: var(--ac); font-size: 17px; font-weight: 500"
                >
                  Offene jetzt eintragen
                </button>
                <button
                  type="button"
                  onClick={ae.null0}
                  style="width: 100%; height: 46px; border: 0; background: transparent; color: var(--ac); font-size: 17px; font-weight: 500"
                >
                  Offene auf 0,00&nbsp;€ setzen
                </button>
              </>
            )}
            <button
              type="button"
              onClick={ae.fin}
              style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600"
            >
              Zum Monat
            </button>
          </div>
        </>
      )}
      {v.dat && (
        <>
          <header style="flex: none; padding: calc(var(--oben) + 12px) 12px 0; display: flex">
            <button
              type="button"
              onClick={da.back}
              style="height: 44px; padding: 0 12px 0 4px; border: 0; background: transparent; color: var(--ac); font-size: 17px; display: flex; align-items: center; gap: 2px"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                style="flex: none"
              >
                <path d="M15 5l-7 7 7 7" />
              </svg>
              <span>Start</span>
            </button>
          </header>
          <main
            class="scr"
            style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; box-sizing: border-box; display: flex; flex-direction: column; padding: 4px 24px calc(env(safe-area-inset-bottom, 0px) + 24px)"
          >
            <h1 style="margin: 0; font-size: 30px; line-height: 1.15; font-weight: 700; letter-spacing: -0.5px">
              Datensicherung
            </h1>
            <p style="margin: 10px 0 0; font-size: 17px; line-height: 1.45">
              Deine Daten liegen nur auf diesem Gerät. Erstelle regelmäßig eine Sicherung, zum Beispiel in iCloud Drive.
              Löschst du die App oder wechselst das iPhone, stellst du damit alles wieder her.
            </p>
            <div style="flex: none; margin: 20px 0; padding: 14px 16px; border-radius: 12px; background: var(--sf); display: flex; flex-direction: column; gap: 3px">
              <span style="font-size: 17px; font-weight: 600">{da.ges}</span>
              <span style="font-size: 15px; line-height: 1.4; color: var(--mu)">{da.inh}</span>
            </div>
            <button
              type="button"
              onClick={da.ex}
              style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600; flex: none"
            >
              Daten exportieren
            </button>
            <label
              class="datei"
              style="flex: none; position: relative; margin-top: 10px; height: 48px; border-radius: 12px; background: var(--ab); color: var(--ac); font-size: 17px; font-weight: 600; display: grid; place-items: center"
            >
              Daten importieren
              <input
                type="file"
                accept=".json,application/json"
                onChange={da.im}
                style="position: absolute; inset: 0; width: 100%; opacity: 0"
              />
            </label>
            {hasErr && (
              <>
                <div
                  role="alert"
                  style="margin-top: 14px; display: flex; gap: 8px; font-size: 16px; line-height: 1.4; font-weight: 600"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.0"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    style="flex: none"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7.500v5.500M12 16.300v.200" />
                  </svg>
                  <span>{err}</span>
                </div>
              </>
            )}
            {da.hi && (
              <>
                <section style="flex: none; margin-top: 20px; padding: 16px; border: 1px solid var(--bd); border-radius: 14px; display: flex; flex-direction: column; gap: 6px">
                  <h2 style="margin: 0; font-size: 17px; font-weight: 600">Aktuelle Daten ersetzen?</h2>
                  <span style="font-size: 15px; line-height: 1.45; color: var(--mu); overflow-wrap: anywhere">
                    {da.in} enthält {da.it}. Alles, was jetzt in der App steht, wird dadurch ersetzt.
                  </span>
                  <button
                    type="button"
                    onClick={da.ja}
                    style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600; margin-top: 8px"
                  >
                    Ersetzen
                  </button>
                  <button
                    type="button"
                    onClick={da.nein}
                    style="width: 100%; height: 46px; border: 0; background: transparent; color: var(--ac); font-size: 17px; font-weight: 500"
                  >
                    Abbrechen
                  </button>
                </section>
              </>
            )}
            <div style="flex: 1; min-height: 32px"></div>
            {da.nfr && (
              <>
                <button
                  type="button"
                  onClick={da.frag}
                  style="border: 0; background: transparent; padding: 0; text-align: left; color: inherit; flex: none; min-height: 48px; font-size: 17px; color: var(--ac)"
                >
                  Alle Daten löschen
                </button>
              </>
            )}
            {da.fr && (
              <>
                <section style="flex: none; padding: 16px; border: 1px solid var(--bd); border-radius: 14px; display: flex; flex-direction: column; gap: 6px">
                  <h2 style="margin: 0; font-size: 17px; font-weight: 600">Wirklich alles löschen?</h2>
                  <span style="font-size: 15px; line-height: 1.45; color: var(--mu)">
                    Finanzen, Verträge, Rezepte und Einkaufsliste werden von diesem Gerät entfernt.
                  </span>
                  <button
                    type="button"
                    onClick={da.weg}
                    style="width: 100%; height: 48px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600; margin-top: 8px"
                  >
                    Alles löschen
                  </button>
                  <button
                    type="button"
                    onClick={da.doch}
                    style="width: 100%; height: 46px; border: 0; background: transparent; color: var(--ac); font-size: 17px; font-weight: 500"
                  >
                    Behalten
                  </button>
                </section>
              </>
            )}
          </main>
        </>
      )}
      {v.tabs && (
        <>
          <nav
            aria-label="Hauptnavigation"
            style="flex: none; box-sizing: border-box; padding: 4px 8px calc(env(safe-area-inset-bottom, 0px) + 0px); display: flex; background: var(--bg); border-top: 1px solid var(--ln)"
          >
            <button
              type="button"
              aria-current={tb.start.cur}
              onClick={tb.start.go}
              style={`flex: 1; height: 50px; padding: 0; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-size: 11px; font-weight: ${tb.start.w}; color: ${tb.start.c}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                style="flex: none"
              >
                <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
              </svg>
              <span>Start</span>
            </button>
            <button
              type="button"
              aria-current={tb.finanzen.cur}
              onClick={tb.finanzen.go}
              style={`flex: 1; height: 50px; padding: 0; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-size: 11px; font-weight: ${tb.finanzen.w}; color: ${tb.finanzen.c}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                style="flex: none"
              >
                <path d="M5 20v-7M12 20V4M19 20v-10" />
              </svg>
              <span>Finanzen</span>
            </button>
            <button
              type="button"
              aria-current={tb.einkauf.cur}
              onClick={tb.einkauf.go}
              style={`flex: 1; height: 50px; padding: 0; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-size: 11px; font-weight: ${tb.einkauf.w}; color: ${tb.einkauf.c}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                style="flex: none"
              >
                <path d="M4 9h16l-1.6 9.2a1.5 1.5 0 0 1-1.5 1.3H7.100a1.500 1.500 0 0 1-1.500-1.300z" />
                <path d="M8.500 9l2.500-5M15.500 9L13 4" />
              </svg>
              <span>Einkauf</span>
            </button>
            <button
              type="button"
              aria-current={tb.essen.cur}
              onClick={tb.essen.go}
              style={`flex: 1; height: 50px; padding: 0; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-size: 11px; font-weight: ${tb.essen.w}; color: ${tb.essen.c}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                style="flex: none"
              >
                <path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2.500 1-3.500 4-3.500 7.500 0 2 1 3 3.500 3" />
              </svg>
              <span>Essen</span>
            </button>
          </nav>
        </>
      )}
      {v.prod && (
        <>
          <div style="position: absolute; inset: 0; background: rgba(10,12,16,0.45); display: flex; flex-direction: column; justify-content: flex-end">
            <section
              aria-label="Eigenes Produkt"
              style="max-height: 85%; box-sizing: border-box; border-radius: 20px 20px 0 0; background: var(--bg); padding: 8px 24px calc(env(safe-area-inset-bottom, 0px) + 10px); display: flex; flex-direction: column"
            >
              <div style="flex: none; min-height: 52px; display: flex; align-items: center; justify-content: space-between">
                <h2 style="margin: 0; font-size: 20px; font-weight: 600">Eigenes Produkt</h2>
                <button
                  type="button"
                  onClick={pr.close}
                  style="border: 0; background: transparent; padding: 0; min-height: 44px; font-size: 17px; color: var(--ac)"
                >
                  Abbrechen
                </button>
              </div>
              <div class="scr" style="min-height: 0; overflow-y: auto; scrollbar-width: none; padding: 4px 2px 0">
                <input
                  type="text"
                  aria-label="Name des Produkts"
                  placeholder="Name, z. B. Kokoswasser"
                  value={pr.n}
                  onInput={pr.type}
                  style="width: 100%; height: 48px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--bd); border-radius: 12px; background: var(--bg); color: var(--tx); font-size: 17px"
                />
                {pr.err && (
                  <p role="alert" style="margin: 8px 0 0; font-size: 15px; font-weight: 600">
                    {pr.err}
                  </p>
                )}
                <h3 style="margin: 16px 0 8px; font-size: 15px; font-weight: 600; color: var(--mu)">Abteilung</h3>
                <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
                  {pr.areas.map((x) => (
                    <button
                      type="button"
                      aria-pressed={x.on}
                      onClick={x.tap}
                      style={`min-height: 44px; padding: 0 8px; border: 1px solid ${x.bd}; border-radius: 12px; background: ${x.bg}; color: ${x.c}; font-size: 16px; font-weight: 500`}
                    >
                      {x.n}
                    </button>
                  ))}
                </div>
                {pr.hasR && (
                  <section>
                    <h3 style="margin: 20px 0 0; font-size: 15px; font-weight: 600; color: var(--mu)">
                      Deine Produkte
                    </h3>
                    {pr.rows.map((x) => (
                      <div style="display: flex; align-items: center; border-bottom: 1px solid var(--ln)">
                        <button
                          type="button"
                          onClick={x.tap}
                          style="flex: 1; min-width: 0; min-height: 52px; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; display: flex; flex-direction: column; justify-content: center"
                        >
                          <span style="font-size: 17px; overflow-wrap: anywhere">{x.n}</span>
                          <span style="font-size: 14px; color: var(--mu)">{x.ar}</span>
                        </button>
                        <button
                          type="button"
                          aria-label={x.lab}
                          onClick={x.weg}
                          style="flex: none; min-height: 44px; padding: 0 0 0 12px; border: 0; background: transparent; font-size: 16px; color: var(--ac)"
                        >
                          Löschen
                        </button>
                      </div>
                    ))}
                  </section>
                )}
              </div>
              <button
                type="button"
                onClick={pr.ok}
                style="flex: none; width: 100%; height: 48px; margin-top: 14px; border: 0; border-radius: 12px; background: var(--ac); color: var(--on); font-size: 17px; font-weight: 600"
              >
                Speichern und auf die Liste
              </button>
            </section>
          </div>
        </>
      )}
      {v.pick && (
        <>
          <div style="position: absolute; inset: 0; background: rgba(10,12,16,0.45); display: flex; flex-direction: column; justify-content: flex-end">
            <section
              aria-label="Gericht auswählen"
              style="max-height: 660px; border-radius: 20px 20px 0 0; background: var(--bg); padding: 8px 24px calc(env(safe-area-inset-bottom, 0px) + 10px); display: flex; flex-direction: column"
            >
              <div style="flex: none; min-height: 52px; display: flex; align-items: center; justify-content: space-between">
                <h2 style="margin: 0; font-size: 20px; font-weight: 600">{pk.title}</h2>
                <button
                  type="button"
                  onClick={pk.close}
                  style="border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 44px; font-size: 17px; color: var(--ac)"
                >
                  Abbrechen
                </button>
              </div>
              <div class="scr" style="min-height: 0; overflow-y: auto; scrollbar-width: none">
                {pk.none && (
                  <>
                    <p style="margin: 12px 0 20px; font-size: 17px; line-height: 1.45; color: var(--mu)">
                      Es gibt noch keine Rezepte. Lege unter Rezepte das erste Gericht an.
                    </p>
                  </>
                )}
                {pk.rows.map((r) => (
                  <>
                    <button
                      type="button"
                      aria-pressed={r.on}
                      onClick={r.tap}
                      style="width: 100%; border: 0; background: transparent; padding: 0; text-align: left; color: inherit; min-height: 60px; border-bottom: 1px solid var(--ln); display: flex; align-items: center; gap: 10px"
                    >
                      <span style="flex: 1; display: flex; flex-direction: column">
                        <span style="font-size: 17px; font-weight: 500">{r.n}</span>
                        <span style="font-size: 14px; color: var(--mu)">{r.sub}</span>
                      </span>
                      {r.on && (
                        <>
                          <span style="color: var(--ac); display: flex">
                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="2.4"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              aria-hidden="true"
                              style="flex: none"
                            >
                              <path d="M5 12.500l4.500 4.500L19 7.500" />
                            </svg>
                          </span>
                        </>
                      )}
                    </button>
                  </>
                ))}
              </div>
              {pk.can && (
                <>
                  <button
                    type="button"
                    onClick={pk.clear}
                    style="flex: none; width: 100%; height: 50px; margin-top: 8px; border: 0; background: transparent; font-size: 17px; font-weight: 500; color: var(--ac)"
                  >
                    Tag frei lassen
                  </button>
                </>
              )}
            </section>
          </div>
        </>
      )}
      {toast && (
        <>
          <div
            role="status"
            style={`position: absolute; left: 12px; right: 12px; bottom: ${toastB}; min-height: 52px; box-sizing: border-box; padding: 4px 6px 4px 16px; border-radius: 14px; background: var(--ts); color: var(--tt); box-shadow: 0 6px 20px rgba(0,0,0,0.22); display: flex; align-items: center; gap: 8px`}
          >
            <span style="flex: 1; padding: 6px 0; font-size: 15px; line-height: 1.3">{toastT}</span>
            {canUndo && (
              <>
                <button
                  type="button"
                  onClick={undo}
                  style="min-height: 44px; padding: 0 10px; border: 0; background: transparent; font-size: 15px; font-weight: 600; color: var(--ta)"
                >
                  Rückgängig
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
