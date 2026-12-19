# Haushalts-App

Persönliche Web-App für Finanzen, Einkaufsliste und Essen. Genutzt wird sie vor allem auf dem iPhone, vom Home-Bildschirm aus. Priorität: 1. Finanzen, 2. Einkauf, 3. Essen. Aktuell nutzt sie eine Person allein.

## Befehle

- `npm install`, danach `npm start` (baut und startet http://localhost:8080)
- `npm test` Rechenregeln, Import, Export. Nach jeder Änderung an `src/kern.js`
- `npm run test:ui` Klicktest (einmalig vorher `npx playwright install chromium`). Vor jedem Commit an der Oberfläche
- `npm run build` fertige App nach `app/` (nicht eingecheckt)

## Aufbau

- `src/kern.js` reine Funktionen ohne Oberfläche: Kategorien, Finanzen, Einkaufslogik, Dateiformat. Neue Rechenregeln gehören hierher und bekommen einen Test
- `src/app.jsx` Zustand, Aktionen, Speichern. `modell()` bereitet alle Werte für die Anzeige auf
- `src/ansicht.jsx` alle Screens, nur Darstellung. Die kurzen Namen (`mo`, `ek`, `rz` …) kommen aus `modell()`
- `src/jahr.jsx` Jahresübersicht ab 1000 px Breite mit direkter Eingabe in der Tabelle
- `src/stil.css` Farben (hell und dunkel) und Computeransicht
- `bauen.mjs` packt alles in eine `index.html`. Preact und esbuild, kein weiteres Framework

## Daten

- Kein Server, kein Login. Alles liegt in `localStorage` unter `haushalts-app-v1`
- Das Format in `leer()` ist echt in Benutzung. Neue Felder brauchen einen Standardwert dort. Umbenennen oder Umbauen nur mit Migration in `laden()` **und** `importieren()`, Version erhöhen, Test ergänzen
- Alte Sicherungen müssen immer lesbar bleiben
- Beträge intern in Cent (ganze Zahlen), in der Sicherung in Euro
- Bereich `p` privat, `h` Haushalt. Kategorie-Schlüssel: `"Gruppennummer:Name"`. Reihenfolge und Namen in `GR` deshalb nicht ändern, neue Gruppen nur hinten anfügen
- Nie echte Finanzdaten einchecken. `beispiel/beispieldaten.json` ist erfunden

## Fachregeln

- Pro Kategorie und Monat genau eine Summe, keine Einzelbuchungen
- Ein Monat zählt erst mit dem ersten Eintrag. Dabei werden die fixen Ausgaben aus dem Vormonat übernommen. Ab dem laufenden Monat gehen laufende Verträge vor
- Nicht eingetragen (`null`) ist etwas anderes als 0,00 €
- Ausgeblendete Kategorien bleiben in Monaten sichtbar, in denen ein Betrag steht
- Angehaktes oder eingeplantes Gericht bringt seine Zutaten auf die Liste. Angehakt und eingeplant zählt einmal, zwei geplante Tage zählen doppelt. Gleiche Zutaten werden addiert, Mengen folgen der Portionszahl
- Häkchen entfernen nimmt nur die Menge dieses Gerichts weg, Eigenes bleibt
- Bekannte Produkte mit Abteilung stehen in `KNOWN`, eigene Produkte des Nutzers in `produkte` (`{ Name: Abteilung }`). Eigene gehen vor
- Grundzutaten stehen getrennt unter „Noch da?“
- „Erledigte entfernen“ schließt ein Gericht erst ab, wenn alle seine Zutaten gekauft sind

## Gestaltung

- Richtung „klar und reduziert“: viel Weißraum, feine Linien, vertraute iPhone-Bedienung, Blau als einzige Akzentfarbe
- Farben nur über die Variablen in `stil.css`, immer hell und dunkel prüfen
- Einhändig bedienbar: wichtige Aktionen unten, Tippflächen mindestens 44 px, Eingabefelder mindestens 16 px Schrift (sonst zoomt Safari)
- Safe Areas mit `env(safe-area-inset-*)`
- Plus und Minus immer mit Vorzeichen oder Wort, nie nur über Farbe
- Oberfläche auf Deutsch, per Du, Beträge als `1.234,56 €`
- Änderungen an Daten mit kurzer Meldung und „Rückgängig“ (`say(text, { D }, alterStand)`)

## Offene Ideen, nur auf Wunsch umsetzen

- Excel-Haushaltsbücher der letzten 5 Jahre in das Sicherungsformat umwandeln
- Zweite Person mit Login und Abgleich. „Privat“ muss dann auf dem Server geschützt sein
- Erinnerungen an Kündigungsfristen als Mitteilung
- Test auf einem echten iPhone steht noch aus: Safe Areas, Tastatur, Teilen-Menü beim Export, Datei-Auswahl beim Import
