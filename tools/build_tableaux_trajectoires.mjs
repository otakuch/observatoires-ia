/* Construit trajectoires/metiers-tableaux.js à partir des données de la fiche
   métier (trajectoires/trajectoire.html : M, PA_JOB, PA_OCC).
   À relancer après chaque mise à jour des données de la fiche :
   node tools/build_tableaux_trajectoires.mjs */
import fs from 'node:fs';
const root = new URL('../trajectoires/', import.meta.url);
const src = fs.readFileSync(new URL('trajectoire.html', root), 'utf8');
const read = (name) => {
  const m = src.match(new RegExp('^const ' + name + ' ?= ?(.*?);?$', 'm'));
  if (!m) throw new Error('Bloc introuvable : ' + name);
  return JSON.parse(m[1]);
};
const M = read('M'), JOB = read('PA_JOB'), OCC = read('PA_OCC');
/* seules les notes sur 10 sont comparables : voir trajectoires-mesures.js */
const out = { CH: [], FR: [], occ: {} };
for (const pays of ['CH', 'FR']) {
  for (const x of M[pays]) {
    const sc = x.s.filter((s) => s[1] <= 10), t1 = sc.filter((s) => s[0] === 1), base = (t1.length ? t1 : sc).map((s) => s[1]);
    const v = x.v || ['', [], 'T'], j = JOB[x.l], code = j && OCC[j[0]] ? j[0] : null;
    out[pays].push({ l: x.l, d: x.d, c: v[0], f: v[1], t: v[2],
      e: base.length ? [Math.min(...base), Math.max(...base)] : null, t1: t1.length, r: x.r.map((p) => p[0]), o: code });
    if (code) { const o = OCC[code];
      out.occ[code] = { w: [o.k[0][1], o.k[1][1]], a: o.a.slice(0, 3).map((t) => t[1]), h: o.h.slice(0, 3).map((t) => t[1]) }; }
  }
}
fs.writeFileSync(new URL('metiers-tableaux.js', root), '/* Généré par tools/build_tableaux_trajectoires.mjs, ne pas modifier à la main */\nwindow.TJ_METIERS=' + JSON.stringify(out) + ';\n');
console.log(out.CH.length + ' métiers CH, ' + out.FR.length + ' métiers FR, ' + Object.keys(out.occ).length + ' métiers O*NET');
