/* Produit trajectoires/illustrations/*.webp à partir des modèles 3D de tools/illustrations/modeles.js.
   À relancer seulement si un modèle change (three.js sert au rendu, pas au site) :
   npm i --prefix /tmp/three three@0.180.0
   THREE_PATH=/tmp/three/node_modules/three PLAYWRIGHT_PATH=... node tools/illustrations_low_poly.mjs */
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join, normalize } from 'node:path';
import { chromium, ROOT } from './serveur_local.mjs';
const TROIS = process.env.THREE_PATH || '/tmp/three/node_modules/three', OUT = join(ROOT, 'trajectoires/illustrations');
const CARTE = '<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><script type="module" src="/m/page.js"></script>';
const srv = createServer(async (q, r) => { const u = normalize(q.url.split('?')[0]); if (u === '/') return r.writeHead(200, { 'content-type': 'text/html' }).end(CARTE);
  try { const d = await readFile(u.startsWith('/three/') ? join(TROIS, u.slice(7)) : join(ROOT, 'tools/illustrations', u.slice(3))); r.writeHead(200, { 'content-type': 'text/javascript' }).end(d); } catch { r.writeHead(404).end(); } });
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); await mkdir(OUT, { recursive: true });
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
p.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForFunction('window.pret');
const ecrire = async (nom, url) => { const d = Buffer.from(url.split(',')[1], 'base64'); await writeFile(join(OUT, nom + '.webp'), d); return d.length; };
const types = await p.evaluate('TYPES'); let n = 0;
for (const t of types) for (let i = 0; i < 3; i++) n += await ecrire(`${t}-${i}`, await p.evaluate(([t, i]) => webp(rendrePoste(t, i, 22), .88), [t, i]));
const planche = (cols, w, h, liste, q) => p.evaluate(([cols, w, h, liste, q]) => { const c = document.createElement('canvas'); c.width = cols * w; c.height = 3 * h; const g = c.getContext('2d'); liste.forEach((e, k) => { for (let i = 0; i < 3; i++) g.drawImage(window[e[0]](e[1], i, e[2]), k * w, i * h); }); return webp(c, q); }, [cols, w, h, liste, q]);
n += await ecrire('foule', await planche(11, 300, 340, types.map((t) => ['rendrePoste', t, 10]), .84));
n += await ecrire('cubes', await planche(5, 144, 162, ['#F08A24', '#F6CF7E', '#1C77BA', '#43A5E4', '#A9B8C6'].map((c) => ['rendreCube', c, 18]), .92));
n += await ecrire('sol-clair', await p.evaluate(() => webp(rendreSol('#DCE9F3', '#B9CCDC', 20), .9)));
n += await ecrire('sol-sombre', await p.evaluate(() => webp(rendreSol('#1D4468', '#12304C', 20), .9)));
console.log(types.length * 3 + 4 + ' images, ' + Math.round(n / 1024) + ' Ko'); await b.close(); srv.close();
