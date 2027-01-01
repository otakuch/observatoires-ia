// Produit les vignettes des tableaux de bord (trajectoires/vignettes/*.webp, claires et sombres).
// À relancer après un changement d'interface ou de données : node tools/vignettes_tableaux.mjs
// Dépendances : playwright (Chromium) et ImageMagick (convert). Le site est servi localement le temps du rendu.
import { mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { ROOT, chromium, servir } from './serveur_local.mjs';

const OUT = join(ROOT, 'trajectoires/vignettes');
const { base, fermer } = await servir();
await mkdir(OUT, { recursive: true });

const exemples = ['infirmiere', 'developpeur', 'comptable', 'soins', 'administration', 'industrie', 'banque'];
const vues = exemples.map((id) => [id, `exemples-tableaux.html#${id}`, '.xp-app']);

const browser = await chromium.launch();
await Promise.all([false, true].map(async (sombre) => {
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 1020 }, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => localStorage.setItem('obs-mesure', JSON.stringify({ c: 'non', t: Date.now() })));
  if (sombre) await ctx.addInitScript(() => localStorage.setItem('obs-theme', 'dark'));
  for (const [nom, url, sel] of vues) {
    const page = await ctx.newPage();
    await page.goto(base + url, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.querySelectorAll('.xp-pt img')].map((i) => i.decode().catch(() => {}))]));
    const box = await page.locator(sel).evaluate((e) => { const r = e.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width }; });
    const nomFichier = nom + (sombre ? '-sombre' : ''), png = join(tmpdir(), `vignette-${nomFichier}.png`);
    await page.screenshot({ path: png, fullPage: true, clip: { ...box, height: box.width * 0.75 } });
    execFileSync('convert', [png, '-resize', '640x480!', '-quality', '82', join(OUT, `${nomFichier}.webp`)]);
    await rm(png);
    await page.close();
  }
}));
await browser.close();
fermer();
