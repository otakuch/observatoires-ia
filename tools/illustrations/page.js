/* Rendu d'un groupe en image, projection isométrique identique à trajectoires-scene.js. */
import * as T from 'three';
import { poste, cube, sol, POSTES } from './modeles.js';
const S = 3, cv = document.createElement('canvas'), r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.setClearColor(0, 0);
/* w, h : taille en unités ; ox, oy : position de l'origine ; u : pixels par unité */
function rendre(g, w, h, ox, oy, u, o = {}) { const s = new T.Scene(), k = Math.sqrt(2 / 3), W = Math.round(w * u), H = Math.round(h * u); s.add(g);
  s.add(new T.HemisphereLight('#EAF4FF', '#B9A893', o.hemi ?? 1.75)); const d = new T.DirectionalLight('#FFF3E0', o.cle ?? 2.5); d.position.set(13, 7, 26); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 70 }); d.shadow.radius = 5; d.shadow.bias = -.0006; d.shadow.normalBias = .03; s.add(d, d.target); const f = new T.DirectionalLight('#BFDDFF', .55); f.position.set(-8, 16, 6); s.add(f);
  if (o.ombre) { const m = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: .2, color: '#0B2238' })); m.receiveShadow = true; m.position.z = .01; s.add(m); }
  const c = new T.OrthographicCamera(-ox * k, (w - ox) * k, oy * k, -(h - oy) * k, 1, 200); c.up.set(0, 0, 1); c.position.set(60, 60, 60); c.lookAt(0, 0, 0); r.setSize(W * S, H * S, false); r.render(s, c);
  const q = document.createElement('canvas'); q.width = W; q.height = H; const x = q.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, W, H); return q; }
window.TYPES = Object.keys(POSTES);
window.rendrePoste = (t, n, u) => rendre(poste(t, n), 30, 34, 13, 20, u, { ombre: 1 });
window.rendreCube = (c, n, u) => rendre(cube(c, n), 8, 9, 4, 4.6, u);
window.rendreSol = (a, b, u) => rendre(sol(a, b), 50, 31, 15, 13.5, u, { cle: 2.2 });
window.webp = (c, q) => c.toDataURL('image/webp', q);
window.pret = true;
