// Produit les démonstrations animées des trois tableaux de bord : trajectoires/demos/*.gif (HD)
// et l'image fixe affichée à l'arrêt (*.webp).
// À relancer après un changement d'interface ou de données : node tools/demos_tableaux.mjs [personnel|equipe|organisation]
// Dépendances : playwright (Chromium), ffmpeg et ImageMagick (convert).
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { ROOT, chromium, servir } from './serveur_local.mjs';

const OUT = join(ROOT, 'trajectoires/demos'), W = 1280, H = 720, ECHELLE = Number(process.env.ECHELLE || 1.5);
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

const SCENARIOS = {
  async personnel(d) {
    await d.etape(1, 'Choisissez votre métier', '.tb-ctl', 150);
    await d.saisir('#metier', 'Infirmier');
    await d.pause(1400);
    await d.etape(2, 'Décidez à quoi servira le temps libéré', '.tb-split', 230);
    await d.glisser('#al-r', 50);
    await d.pause(1400);
    await d.etape(3, 'Prenez de nouvelles responsabilités', '.tb-r', 120);
    await d.clic('[data-a^="pick:"]:not(:text("✓"))');
    await d.pause(1500);
    await d.etape(4, "Repartez avec un plan et un texte d'entretien", '.tb-chk', 200);
    await d.clic('.tb-chk input');
    await d.pause(2800);
  },
  async equipe(d) {
    await d.etape(1, 'Voyez la trajectoire de chaque membre', '.tb-kpis', 40);
    await d.pause(1800);
    await d.etape(2, 'Confiez le rôle que personne ne porte', '#mr5', 330);
    await d.choisir('#mr5', 'Prise en charge des cas complexes');
    await d.pause(1300);
    await d.etape(3, 'Vérifiez que les rôles attendus sont couverts', '.tb-cov', 170);
    await d.montrer('.tb-cov .tb-chip:text("K. L.")');
    await d.pause(1700);
    await d.etape(4, 'Préparez les formations et les passerelles', '#mo0', 210);
    await d.clic('#mo2');
    await d.pause(2800);
  },
  async organisation(d) {
    await d.etape(1, 'Repérez les métiers qui bougent en premier', '.tb-rows', 220);
    await d.pause(2000);
    await d.etape(2, 'Choisissez qui fait quoi, métier par métier', '#jr0', 250);
    await d.choisir('#jr3', 'Référent IA de l’équipe');
    await d.pause(1500);
    await d.etape(3, 'Chiffrez les formations et le temps libéré', '[data-a="hyp:usage"]', 240);
    await d.clic('[data-a="hyp:usage"]');
    await d.pause(1700);
    await d.etape(4, 'Ouvrez les mobilités avant de recruter', '#jv0', 260);
    await d.saisir('#jv3', '4');
    await d.pause(2800);
  },
};

const HABILLAGE = `
  html{ scroll-behavior:auto !important; } *{ transition:none !important; animation:none !important; caret-color:transparent !important; }
  #dm-c{ position:fixed; left:0; top:0; width:26px; height:26px; z-index:99; pointer-events:none; }
  #dm-c i{ position:absolute; left:-19px; top:-19px; width:44px; height:44px; border-radius:50%; background:rgba(28,119,186,.28); border:2px solid #1C77BA; display:none; } #dm-c.on i{ display:block; }
  #dm-b{ position:fixed; left:0; right:0; bottom:0; height:84px; z-index:98; background:#103454; color:#FFFFFF; display:flex; align-items:center; gap:20px; padding:0 36px; font:600 28px/36px Figtree,Arial,sans-serif; }
  #dm-b b{ width:44px; height:44px; border-radius:50%; background:#43A5E4; color:#0E2D49; display:flex; align-items:center; justify-content:center; font-size:22px; }
  #dm-b b[hidden]{ display:none; } #dm-b span{ flex:1; } #dm-b em{ font:500 17px/24px Figtree,Arial,sans-serif; color:#D9E4F2; } #dm-p{ position:absolute; left:0; top:0; height:5px; background:#43A5E4; }`;

async function enregistrer(browser, base, nom) {
  const dir = await mkdtemp(join(tmpdir(), `demo-${nom}-`)), images = [];
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: ECHELLE, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`${base}tableau-${nom}.html`, { waitUntil: 'domcontentloaded' });
  await page.addStyleTag({ content: HABILLAGE });
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.body.insertAdjacentHTML('beforeend', '<div id="dm-b"><i id="dm-p"></i><b></b><span></span><em>Trajectoires·ia · données fictives</em></div><div id="dm-c"><i></i><svg width="26" height="26" viewBox="0 0 26 26"><path d="M4 2v19l5-4.6 3.4 7.4 3.4-1.6-3.4-7.2H19z" fill="#1A1D21" stroke="#FFFFFF" stroke-width="1.6" stroke-linejoin="round"/></svg></div>');
    document.body.style.paddingBottom = '84px';
  });
  let x = W * 0.62, y = H * 0.6;
  const image = async (ms) => {
    await page.evaluate(([a, b]) => { document.getElementById('dm-c').style.transform = `translate(${a}px,${b}px)`; }, [x, y]);
    const f = join(dir, `${String(images.length).padStart(4, '0')}.png`);
    await page.screenshot({ path: f });
    images.push([f, ms]);
  };
  const vers = async (tx, ty) => {
    const x0 = x, y0 = y, n = Math.max(4, Math.min(12, Math.round(Math.hypot(tx - x, ty - y) / 45)));
    for (let i = 1; i <= n; i++) { const t = ease(i / n); x = x0 + (tx - x0) * t; y = y0 + (ty - y0) * t; await image(40); }
  };
  const boite = async (sel) => { const b = await page.locator(sel).first().boundingBox(); if (!b || b.y < 0 || b.y + b.height > H - 84) throw new Error(`${nom} : ${sel} hors du cadre`); return b; };
  const presser = async (oui) => { await page.evaluate((v) => document.getElementById('dm-c').classList.toggle('on', v), oui); await image(oui ? 160 : 80); };
  const d = {
    pause: (ms) => image(ms),
    async etape(n, texte, sel, marge) {
      await page.evaluate(([k, t]) => { const b = document.getElementById('dm-b'); b.querySelector('b').hidden = false; b.querySelector('b').textContent = k; b.querySelector('span').textContent = t; document.getElementById('dm-p').style.width = `${k * 25}%`; }, [n, texte]);
      const [de, a] = await page.locator(sel).first().evaluate((e, m) => [scrollY, Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, e.getBoundingClientRect().top + scrollY - m))], marge);
      for (let i = 1; i <= 8 && a !== de; i++) { await page.evaluate((v) => scrollTo(0, v), Math.round(de + (a - de) * ease(i / 8))); await image(50); }
      await image(1100);
    },
    async montrer(sel) { const b = await boite(sel); await vers(b.x + b.width + 6, b.y + b.height / 2); },
    async clic(sel) { const b = await boite(sel); await vers(b.x + b.width / 2, b.y + b.height / 2); await presser(true); await page.locator(sel).first().click(); await presser(false); },
    async saisir(sel, texte) {
      const b = await boite(sel); await vers(b.x + Math.min(b.width / 2, 120), b.y + b.height / 2); await presser(true); await page.locator(sel).focus(); await presser(false);
      for (let i = 1; i <= texte.length; i++) { await page.locator(sel).evaluate((e, v) => { e.value = v; }, texte.slice(0, i)); await image(90); }
      await page.locator(sel).evaluate((e) => { e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); });
    },
    async choisir(sel, label) { const b = await boite(sel); await vers(b.x + b.width - 18, b.y + b.height / 2); await presser(true); await page.locator(sel).selectOption({ label }); await presser(false); },
    async glisser(sel, valeur) {
      const b = await boite(sel), de = Number(await page.locator(sel).inputValue()), px = (v) => b.x + 8 + (b.width - 16) * v / 100;
      await vers(px(de), b.y + b.height / 2);
      await page.evaluate(() => document.getElementById('dm-c').classList.add('on'));
      for (let v = de; v <= valeur; v += 2) { await page.locator(sel).evaluate((e, k) => { e.value = k; e.dispatchEvent(new Event('input', { bubbles: true })); }, v); x = px(v); await image(70); }
      await presser(false);
    },
  };
  await page.evaluate((t) => { const b = document.getElementById('dm-b'); b.querySelector('b').hidden = true; b.querySelector('span').textContent = t; }, await page.locator('h1').innerText());
  await image(1100);
  await SCENARIOS[nom](d);
  await ctx.close();
  const liste = join(dir, 'liste.txt');
  await writeFile(liste, images.map(([f, ms]) => `file '${f}'\nduration ${ms / 1000}`).join('\n') + `\nfile '${images.at(-1)[0]}'\n`);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', liste, '-fps_mode', 'vfr',
    '-lavfi', 'split[a][b];[a]palettegen=stats_mode=full:reserve_transparent=1[p];[b][p]paletteuse=dither=none:diff_mode=rectangle', '-loop', '0', join(OUT, `${nom}.gif`)]);
  execFileSync('convert', [images.at(-1)[0], '-resize', '1280x', '-quality', '84', join(OUT, `${nom}.webp`)]);
  console.log(nom, images.length, 'images', (images.reduce((s, i) => s + i[1], 0) / 1000).toFixed(1), 's');
  await rm(dir, { recursive: true });
}

await mkdir(OUT, { recursive: true });
const { base, fermer } = await servir(), browser = await chromium.launch();
await Promise.all((process.argv[2] ? [process.argv[2]] : Object.keys(SCENARIOS)).map((nom) => enregistrer(browser, base, nom)));
await browser.close();
fermer();
