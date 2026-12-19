// Kleiner Webserver für die fertige App: http://localhost:8080
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORDNER = fileURLToPath(new URL('../app', import.meta.url));
const TYP = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
};

export const starten = (port) =>
  new Promise((ok) => {
    const s = createServer(async (req, res) => {
      const pfad = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
      try {
        const datei = pfad === '/' ? '/index.html' : pfad;
        const inhalt = await readFile(ORDNER + datei);
        res.writeHead(200, {
          'content-type': TYP[extname(datei)] || 'application/octet-stream',
          'cache-control': 'no-store',
        });
        res.end(inhalt);
      } catch {
        res.writeHead(404).end();
      }
    }).listen(port, '127.0.0.1', () => ok(s));
  });

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await starten(8080);
  console.log('App läuft auf http://localhost:8080');
}
