// Klickt die wichtigsten Abläufe im Browser durch. Einmalig nötig: npx playwright install chromium
import { chromium } from 'playwright';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { starten } from './server.mjs';

const server = await starten(8099);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
try {
  const ctx = await browser.newContext({
    viewport: { width: 393, height: 852 },
    locale: 'de-DE',
    timezoneId: 'Europe/Berlin',
    serviceWorkers: 'block',
  });
  const s = await ctx.newPage();
  const fehler = [];
  s.on('pageerror', (e) => fehler.push(String(e)));
  await s.clock.install({ time: new Date('2026-12-19T20:00:00+01:00') });
  const knopf = (name, exact = false) => s.getByRole('button', { name, exact }).first().click();
  const text = async () => (await s.locator('body').innerText()).replace(/\u00a0/g, ' ');
  const enthaelt = async (...t) => {
    const x = await text();
    for (const y of t) assert(x.includes(y), `"${y}" fehlt in:\n${x}`);
  };

  await s.goto('http://localhost:8099/');
  await enthaelt('Noch offen', 'Keine Verträge', 'Die Liste ist leer');

  // Monatsabschluss und Speicherung
  await knopf('Finanzen', true);
  await knopf('Monatsabschluss starten');
  for (const k of '3280') await knopf(k, true);
  await knopf('Weiter');
  await knopf('Schließen');
  await enthaelt('+3.280,00 €');
  await s.reload();
  await enthaelt('+3.280,00 €');

  // Rezept, Einkaufsliste, Rückgängig
  await knopf('Essen', true);
  await knopf('Erstes Rezept');
  await s.getByLabel('Name', { exact: true }).fill('Pfannkuchen');
  await s.getByLabel('Zutat 1, Menge').fill('500');
  await s.getByLabel('Zutat 1, Name').fill('Mehl');
  await knopf('Rezept speichern');
  await knopf('Auf die Einkaufsliste');
  await knopf('Einkauf', true);
  await enthaelt('Mehl', '500 g', 'Pfannkuchen');
  await s.getByLabel('Artikel hinzufügen').fill('1 kg Mehl');
  await s.keyboard.press('Enter');
  await enthaelt('1,5 kg');
  await knopf('Rückgängig');
  await enthaelt('500 g');

  // Eigenes Produkt: anlegen, vorschlagen, löschen
  await s.getByLabel('Artikel hinzufügen').fill('2 l Kokoswasser');
  await knopf('Eigenes Produkt anlegen');
  assert.equal(await s.getByLabel('Name des Produkts').inputValue(), 'Kokoswasser');
  await knopf('Getränke', true);
  if (process.env.BILD) await s.screenshot({ path: process.env.BILD + '/prod.png' });
  await knopf('Speichern und auf die Liste');
  await enthaelt('Kokoswasser hinzugefügt.', 'Getränke', '2 l');
  await knopf('Rückgängig');
  await s.getByLabel('Artikel hinzufügen').fill('Kokoswasser');
  await knopf('Eigenes Produkt anlegen');
  await knopf('Speichern und auf die Liste');
  await s.reload();
  await knopf('Einkauf', true);
  await enthaelt('Kokoswasser');
  await knopf('Eigenes Produkt anlegen');
  await enthaelt('Deine Produkte');
  await knopf('Kokoswasser löschen');
  await enthaelt('Kokoswasser gelöscht.');
  await s.getByLabel('Artikel hinzufügen').fill('zwie');
  await enthaelt('Zwiebeln (rot)');
  if (process.env.BILD) await s.screenshot({ path: process.env.BILD + '/suche.png' });

  // Export, Import, Löschen
  await knopf('Start', true);
  await knopf('Daten sichern');
  const [download] = await Promise.all([s.waitForEvent('download'), knopf('Daten exportieren')]);
  assert.equal(download.suggestedFilename(), 'haushalt-2026-12-19.json');
  const sicherung = JSON.parse(readFileSync(await download.path(), 'utf8'));
  assert.equal(sicherung.monate.privat['2026-12'].Einkommen.Nettogehalt, 3280);
  await s
    .locator('input[type=file]')
    .setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{}') });
  await s.getByText('keine Sicherung aus dieser App').waitFor();
  await s.locator('input[type=file]').setInputFiles('beispiel/beispieldaten.json');
  await knopf('Ersetzen');
  await knopf('Start', true);
  await enthaelt('+494,87 €', 'November ist unvollständig', '8 Artikel offen');

  // Jahresübersicht am Computer
  await s.setViewportSize({ width: 1440, height: 1000 });
  await knopf('Finanzen', true);
  await knopf('Verlauf');
  await enthaelt('Jahresübersicht 2026', '+6.410,61 €');
  await knopf('Lebenshaltung');
  await s.getByLabel('Drogerie, November').fill('51,3');
  await s.keyboard.press('Tab');
  assert.equal(await s.getByLabel('Drogerie, November').inputValue(), '51,30');

  assert.deepEqual(fehler, []);
  console.log('Bedienung: alles in Ordnung');
} finally {
  await browser.close();
  server.close();
}
