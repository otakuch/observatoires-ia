// Produit les démonstrations animées des tableaux de bord : trajectoires/demos/*.gif (Full HD)
// et l'image fixe affichée à l'arrêt (*.webp). Elles filment l'interface graphique de
// exemples-tableaux.html (parcours, roue des compétences, temps libéré, actions).
// À relancer après un changement d'interface ou de données : node tools/demos_tableaux.mjs [personnel|equipe|organisation]
// Dépendances : playwright (Chromium), ffmpeg et ImageMagick (convert).
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { ROOT, chromium, servir } from './serveur_local.mjs';

const OUT = join(ROOT, 'trajectoires/demos'), W = 1280, H = 720, ECHELLE = Number(process.env.ECHELLE || 1.5);
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

const BAS = 84, LARGE = 1500; // bandeau de sous-titre, largeur de mise en page du tableau

// Les titres d'étape sont repris dans trajectoires/trajectoires-demo.js.
const DEMOS = {
  personnel: { id: 'infirmiere', titre: 'Tableau de bord personnel', etapes: ['Situez-vous dans votre parcours', 'Comparez votre niveau actuel et le niveau visé', 'Décidez de l’usage du temps libéré', 'Avancez avec des actions concrètes'] },
  equipe: { id: 'soins', titre: 'Tableau de bord Équipe', etapes: ['Voyez où en est l’équipe', 'Repérez les compétences à renforcer', 'Partagez le temps libéré', 'Suivez les actions de chacun'] },
  organisation: { id: 'industrie', titre: 'Tableau de bord Organisation', etapes: ['Situez l’organisation et ses métiers', 'Mesurez les compétences à développer', 'Réaffectez le temps libéré', 'Pilotez la feuille de route'] },
};

const HABILLAGE = `
  html{ overflow:hidden; } *{ transition:none !important; animation:none !important; }
  body > *:not(main):not(#dm-b):not(#dm-c),#tb > *:not(#xp-body),#xp-body > *:not(.xp-app){ display:none !important; }
  #tb{ padding:0; } #xp-body{ display:block !important; position:fixed; left:0; top:0; width:${LARGE}px; transform-origin:0 0; }
  #dm-c{ position:fixed; left:0; top:0; width:26px; height:26px; z-index:99; pointer-events:none; }
  #dm-c i{ position:absolute; left:-19px; top:-19px; width:44px; height:44px; border-radius:50%; background:rgba(28,119,186,.28); border:2px solid #1C77BA; display:none; } #dm-c.on i{ display:block; }
  #dm-b{ position:fixed; left:0; right:0; bottom:0; height:${BAS}px; z-index:98; background:#103454; color:#FFFFFF; display:flex; align-items:center; gap:20px; padding:0 36px; font:600 28px/36px Figtree,Arial,sans-serif; }
  #dm-b b{ width:44px; height:44px; border-radius:50%; background:#43A5E4; color:#0E2D49; display:flex; align-items:center; justify-content:center; font-size:22px; } #dm-b b[hidden]{ display:none; }
  #dm-b span{ flex:1; } #dm-b em{ font:500 17px/24px Figtree,Arial,sans-serif; color:#D9E4F2; } #dm-p{ position:absolute; left:0; top:0; height:5px; background:#43A5E4; }`;

// Exécuté dans la page : dessine la roue, le parcours et la barre de temps à l'avancement voulu (0 à 1).
const dessiner = ({ roue, parcours, temps }) => {
  const borne = (v) => Math.max(0, Math.min(1, v));
  if (roue != null) {
    const parts = [...document.querySelectorAll('.xp-w')];
    parts.forEach((g, i) => {
      const t = borne(roue * 1.6 - (i / parts.length) * 0.6);
      for (const [cls, k] of [['n', borne(t * 1.8)], ['t', borne(t * 1.8 - 0.8)]]) { const p = g.querySelector('.' + cls); p.style.transformOrigin = '300px 196px'; p.style.transform = `scale(${1 - (1 - k) ** 3})`; }
    });
  }
  if (parcours != null) { const L = [...document.querySelectorAll('.xp-path i')], n = L.length; L.forEach((e, i) => { e.style.clipPath = e.className ? `inset(0 ${100 - 100 * borne(parcours * n - i)}% 0 0)` : ''; }); }
  if (temps != null) document.querySelector('.xp-app .tb-split').style.clipPath = `inset(0 ${100 - 100 * temps}% 0 0)`;
};

async function enregistrer(browser, base, nom) {
  const D = DEMOS[nom], dir = await mkdtemp(join(tmpdir(), `demo-${nom}-`)), images = [];
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: ECHELLE, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => localStorage.setItem('obs-mesure', JSON.stringify({ c: 'non', t: Date.now() })));
  const page = await ctx.newPage();
  await page.goto(`${base}exemples-tableaux.html#${D.id}`, { waitUntil: 'domcontentloaded' });
  await page.addStyleTag({ content: HABILLAGE });
  await page.evaluate(async () => {
    await document.fonts.ready; await Promise.all([...document.querySelectorAll('.xp-pt img')].map((i) => i.decode().catch(() => {})));
    document.body.insertAdjacentHTML('beforeend', '<div id="dm-b"><i id="dm-p"></i><b hidden></b><span></span><em>Trajectoires·ia · données fictives</em></div><div id="dm-c"><i></i><svg width="26" height="26" viewBox="0 0 26 26"><path d="M4 2v19l5-4.6 3.4 7.4 3.4-1.6-3.4-7.2H19z" fill="#1A1D21" stroke="#FFFFFF" stroke-width="1.6" stroke-linejoin="round"/></svg></div>');
  });
  let x = W * 0.72, y = H * 0.62, cam;
  const image = async (ms) => {
    await page.evaluate(([a, b]) => { document.getElementById('dm-c').style.transform = `translate(${a}px,${b}px)`; }, [x, y]);
    const f = join(dir, `${String(images.length).padStart(4, '0')}.png`);
    await page.screenshot({ path: f });
    images.push([f, ms]);
  };
  const poser = async (c) => { cam = c; await page.evaluate(([k, a, b]) => { document.getElementById('xp-body').style.transform = `translate(${a}px,${b}px) scale(${k})`; }, [c.k, c.x, c.y]); };
  const taille = () => page.locator('.xp-app').evaluate((e) => [e.offsetWidth, e.offsetHeight]);
  const ensemble = { k: (W - 40) / LARGE, x: 20, y: 18 };
  // cadre la réunion des éléments demandés, sans sortir du tableau
  const cadrer = async (sels, max) => {
    const r = await page.evaluate((L) => { const R = L.map((s) => document.querySelector(s).getBoundingClientRect()); return [Math.min(...R.map((q) => q.left)), Math.min(...R.map((q) => q.top)), Math.max(...R.map((q) => q.right)), Math.max(...R.map((q) => q.bottom))]; }, sels);
    const [a, b, c, e] = [(r[0] - cam.x) / cam.k, (r[1] - cam.y) / cam.k, (r[2] - cam.x) / cam.k, (r[3] - cam.y) / cam.k], [w, h] = await taille();
    const k = Math.min(max, (W - 48) / (c - a), (H - BAS - 36) / (e - b)), limite = (v, vue, dim) => Math.min(18, Math.max(vue - 18 - dim * k, v));
    return { k, x: limite(W / 2 - k * (a + c) / 2, W, w), y: limite((H - BAS) / 2 - k * (b + e) / 2, H - BAS, h) };
  };
  const voler = async (c) => { const o = cam; for (let i = 1; i <= 10; i++) { const t = ease(i / 10); await poser({ k: o.k + (c.k - o.k) * t, x: o.x + (c.x - o.x) * t, y: o.y + (c.y - o.y) * t }); await image(50); } };
  const vers = async (tx, ty) => {
    const x0 = x, y0 = y, n = Math.max(4, Math.min(12, Math.round(Math.hypot(tx - x, ty - y) / 45)));
    for (let i = 1; i <= n; i++) { const t = ease(i / n); x = x0 + (tx - x0) * t; y = y0 + (ty - y0) * t; await image(40); }
  };
  const animer = async (cle, n, ms) => { for (let i = 0; i <= n; i++) { await page.evaluate(dessiner, { [cle]: i / n }); await image(ms); } };
  const clic = async (sel, avant) => {
    const b = await page.locator(sel).boundingBox();
    if (!b || b.x < 0 || b.y < 0 || b.x + b.width > W || b.y + b.height > H - BAS) throw new Error(`${nom} : ${sel} hors du cadre`);
    await vers(b.x + b.width / 2, b.y + b.height / 2);
    const appui = (v) => page.evaluate((o) => document.getElementById('dm-c').classList.toggle('on', o), v);
    await appui(true); await image(160); await page.locator(sel).evaluate((e) => { e.click(); document.activeElement.blur(); }); await appui(false);
    if (avant) await avant();
    await image(80);
  };
  const lirePart = async (i) => { // survole le milieu d'une part de la roue
    const p = await page.evaluate((k) => { const s = document.querySelector('.xp-wheel svg'), n = s.querySelectorAll('.xp-w').length, a = (k + 0.5) * 2 * Math.PI / n, q = s.createSVGPoint(); q.x = 300 + 85 * Math.sin(a); q.y = 196 - 85 * Math.cos(a); const r = q.matrixTransform(s.getScreenCTM()); return [r.x, r.y]; }, i);
    await vers(p[0], p[1]); await page.mouse.move(p[0], p[1]); await image(1100);
  };
  const titre = (n, t) => page.evaluate(([k, v]) => { const b = document.getElementById('dm-b'); b.querySelector('b').hidden = !k; b.querySelector('b').textContent = k; b.querySelector('span').textContent = v; document.getElementById('dm-p').style.width = `${k * 25}%`; }, [n, t]);

  await titre(0, D.titre);
  await poser(ensemble);
  await page.evaluate(dessiner, { roue: 0, parcours: 0, temps: 0 });
  await image(400);
  for (let i = 1; i <= 16; i++) { await page.evaluate(dessiner, { roue: i / 16, parcours: i / 16, temps: i / 16 }); await image(60); }
  await image(1400);

  await titre(1, D.etapes[0]);
  await page.evaluate(dessiner, { parcours: 0 });
  await voler(await cadrer(['.xp-who', '.xp-path'], 1.6));
  await animer('parcours', 12, 60);
  await image(1700);

  await titre(2, D.etapes[1]);
  await voler(await cadrer(['.xp-wheel', '#b-wtout', '#xp-tip'], 1.6));
  await image(700);
  await lirePart(1);
  await lirePart(nom === 'organisation' ? 4 : 5);
  await page.mouse.move(2, 2);
  await clic(`.xp-tabs [data-k="w"]:nth-child(${nom === 'organisation' ? 2 : 3})`, () => page.evaluate(dessiner, { roue: 0 }));
  await animer('roue', 10, 60);
  await image(1300);

  await titre(3, D.etapes[2]);
  await page.evaluate(dessiner, { temps: 0 });
  await voler(await cadrer(['.xp-app .tb-split', '.xp-leg4'], 1.9));
  await animer('temps', 12, 60);
  await image(1700);

  await titre(4, D.etapes[3]);
  await voler(await cadrer(['#b-ta', '.xp-pg'], 1.6));
  await image(900);
  await clic('#pg-n');
  await image(1100);
  await clic('#b-tg');
  await image(1300);
  await clic('#b-ta');
  await page.locator('.xp-tabs [data-k="w"]').first().evaluate((e) => { e.click(); document.activeElement.blur(); });
  await voler(ensemble);
  await image(2600);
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
await Promise.all((process.argv[2] ? [process.argv[2]] : Object.keys(DEMOS)).map((nom) => enregistrer(browser, base, nom)));
await browser.close();
fermer();
