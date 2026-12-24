// Produit les vignettes des tableaux de bord (trajectoires/vignettes/*.webp, claires et sombres).
// À relancer après un changement d'interface ou de données : node tools/vignettes_tableaux.mjs
// Dépendances : playwright (Chromium) et ImageMagick (convert). Le site est servi localement le temps du rendu.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, extname, normalize } from 'node:path';
import { tmpdir } from 'node:os';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const ROOT = join(import.meta.dirname, '..'), OUT = join(ROOT, 'trajectoires/vignettes');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  try {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    const data = await readFile(join(ROOT, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }).end(data);
  } catch { res.writeHead(404).end(); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/trajectoires/`;
await mkdir(OUT, { recursive: true });

const exemples = ['infirmiere', 'developpeur', 'comptable', 'soins', 'administration', 'industrie', 'banque'];
const vues = [...exemples.map((id) => [id, `exemples-tableaux.html#${id}`, '.xp-app']),
  ...['personnel', 'equipe', 'organisation'].map((t) => [`tableau-${t}`, `tableau-${t}.html`, '#tb'])];

const browser = await chromium.launch();
await Promise.all([false, true].map(async (sombre) => {
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 1020 }, reducedMotion: 'reduce' });
  if (sombre) await ctx.addInitScript(() => localStorage.setItem('obs-theme', 'dark'));
  for (const [nom, url, sel] of vues) {
    const page = await ctx.newPage();
    await page.goto(base + url, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);
    const box = await page.locator(sel).evaluate((e) => { const r = e.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width }; });
    const nomFichier = nom + (sombre ? '-sombre' : ''), png = join(tmpdir(), `vignette-${nomFichier}.png`);
    await page.screenshot({ path: png, fullPage: true, clip: { ...box, height: box.width * 0.75 } });
    execFileSync('convert', [png, '-resize', '640x480!', '-quality', '82', join(OUT, `${nomFichier}.webp`)]);
    await rm(png);
    await page.close();
  }
}));
await browser.close();
server.close();
