// node bauen.mjs  ->  fertige App im Ordner app/
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
const r = await build({
  entryPoints: ['src/app.jsx'],
  bundle: true,
  minify: true,
  write: false,
  format: 'iife',
  target: 'safari15',
  charset: 'utf8',
  jsx: 'automatic',
  jsxImportSource: 'preact',
  legalComments: 'none',
});
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'),
  css = readFileSync('src/stil.css', 'utf8');
mkdirSync('app', { recursive: true });
writeFileSync(
  'app/index.html',
  readFileSync('public/index.html', 'utf8')
    .replace('/*CSS*/', () => css)
    .replace('/*JS*/', () => js),
);
writeFileSync('app/sw.js', readFileSync('public/sw.js', 'utf8').replace('VERSION', Date.now().toString(36)));
for (const f of ['manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'])
  copyFileSync('public/' + f, 'app/' + f);
console.log('fertig', js.length);
