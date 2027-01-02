/* Contrôle des données de Trajectoires·ia, à lancer avant chaque publication :
   node tools/verifier_trajectoires.mjs
   Refuse : un libellé inconnu, une valeur hors échelle sans unité reconnue, un métier absent
   des tâches types, plus de 5 % de mots courants sans métier trouvé. */
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const dir = new URL('../trajectoires/', import.meta.url);
const lire = (f) => fs.readFileSync(new URL(f, dir), 'utf8');
const bloc = (s, n) => JSON.parse(s.match(new RegExp('^const ' + n + ' ?= ?(.*?);?$', 'm'))[1]);
const M = bloc(lire('trajectoire.html'), 'M'), T = bloc(lire('situer.html'), 'T'), S = bloc(lire('situer.html'), 'M');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['trajectoires-mesures.js', 'trajectoires-recherche.js', 'trajectoires-passerelles.js']) vm.runInContext(lire(f), ctx);
const { TJRech, TJPass, TJMes } = ctx.window;
const err = [];
try { execFileSync(process.execPath, [fileURLToPath(new URL('build_wef_2027.mjs', import.meta.url)), '--check'], { stdio: 'pipe' }); } catch (e) { err.push(String(e.stderr || e.message).trim()); }
for (const c of ['FR', 'CH']) {
  const L = new Set(M[c].map((x) => x.l));
  TJPass.groupes[c].forEach((g) => g.split(';').forEach((l) => { if (!L.has(l.replace(/^-/, ''))) err.push(`passerelle ${c}, libellé inconnu : ${l}`); }));
  TJRech.syn.forEach(([w, t]) => (t[c] || '').replace(/^~/, '').split(';').filter(Boolean).forEach((l) => { if (!L.has(l)) err.push(`synonyme ${c} « ${w.slice(0, 30)} », libellé inconnu : ${l}`); }));
  M[c].forEach((x) => { if (!T[c][x.l]) err.push(`tâches types absentes, ${c} : ${x.l}`);
    x.s.forEach((s) => { if (s[1] < 0 || (s[1] > 10 && !TJMes.type(s))) err.push(`valeur hors échelle, ${c} ${x.l} : ${s[1]} · ${s[2]}`); }); });
  if (S[c].length !== M[c].length) err.push(`listes différentes entre Situer et la fiche, ${c}`);
}
const mots = lire('../tools/mots-courants.txt').split(/\r?\n/).map((x) => x.trim()).filter((x) => x && x[0] !== '#');
for (const c of ['FR', 'CH']) {
  const r = mots.map((m) => [m, TJRech.chercher(M[c], c, m, (x) => x.l, 8)]);
  const vides = r.filter((x) => !x[1].hits.length), n = (m) => r.filter((x) => x[1].mode === m).length;
  console.log(`${c} : ${mots.length} mots · ${n('exact') + n('synonyme')} avec une fiche · ${n('proche')} sans fiche mais avec les métiers les plus proches · ${vides.length} sans résultat`);
  if (vides.length > mots.length * 0.05) err.push(`${c}, trop de recherches vides : ${vides.map((x) => x[0]).join(', ')}`);
  if (process.argv.includes('--detail')) r.forEach(([m, x]) => console.log(`  ${m} [${x.mode}] ${x.hits.slice(0, 3).map((h) => h.l).join(' | ')}`));
}
if (err.length) { console.error(err.join('\n')); process.exit(1); }
console.log('Contrôle réussi.');
