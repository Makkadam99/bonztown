# Haushalts-App

Web-App für Finanzen, Einkaufsliste und Essen. Ohne Server: Alle Daten bleiben im Speicher des Geräts.

## Starten

```bash
npm install
npm start      # http://localhost:8080
```

## Veröffentlichen mit GitHub Pages

1. Repo auf GitHub anlegen und den Branch `main` hochladen
2. Settings, Pages, Source: **GitHub Actions**
3. Jeder weitere Push auf `main` testet und veröffentlicht die App

Veröffentlicht wird nur die leere App, keine Daten.

## Auf dem iPhone

Adresse in Safari öffnen, Teilen, „Zum Home-Bildschirm“. Daten erst dort eintragen, Safari und die App speichern getrennt. Regelmäßig auf der Startseite unter „Daten sichern und einlesen“ exportieren.

Die Daten hängen an der Adresse. Vor einem Wechsel der Adresse also exportieren und danach importieren.

## Format der Sicherung

Beträge in Euro als Zahl. Unbekannte Kategorien werden beim Import als eigene angelegt, Gruppen müssen so heißen wie in der App. Nur `app`, `version` und `monate` sind Pflicht, ein vollständiges Beispiel ist `beispiel/beispieldaten.json`.

```json
{
  "app": "Haushalts-App",
  "version": 1,
  "monate": {
    "privat": { "2026-01": { "Einkommen": { "Nettogehalt": 3280 }, "Lebenshaltung": { "Drogerie": 31.4 } } },
    "haushalt": { "2026-01": { "Wohnen (fix)": { "Miete (warm)": 1280 } } }
  }
}
```
