/* Trajectoires·ia · scène isométrique en canvas, à partir d'illustrations low poly (illustrations/*.webp)
   TJScene.accueil : foule de métiers en fond. TJScene.metier : un poste et le mur de 25 cubes,
   chaque cube vaut 4 % du travail (orange : IA actuelle, jaune : IA plus fiable, bleu : humain). */
(function(){
  var C=Math.cos(Math.PI/6);
  function px(x,y){ return (x-y)*C; } function py(x,y,z){ return (x+y)*0.5-z; }
  /* images rendues depuis les modèles 3D par tools/illustrations_low_poly.mjs ;
     pour chacune : taille et position de l'origine, en unités de la scène */
  var VER='?v=20270101', TYPES=['bureau','soin','chantier','cuisine','champ','atelier','transport','classe','scene','commerce','garde'], NV=3,
      F={ poste:[30,34,13,20], cube:[8,9,4,4.6], sol:[50,31,15,13.5] }, TEINTE={ a:0, b:1, h:2, n:3, x:4 }, I={};
  function img(nom){ var c=I[nom]; if(c) return c.p; c=I[nom]={ i:new Image(), ok:false }; c.p=new Promise(function(ok,non){ c.i.onload=function(){ c.ok=true; ok(c.i); }; c.i.onerror=function(){ delete I[nom]; non(new Error(nom)); }; }); c.i.src=window.TJ_ILLUS?window.TJ_ILLUS[nom]:'illustrations/'+nom+'.webp'+VER; return c.p; }
  function nomPoste(o){ return o.type+'-'+o.n%NV; }
  function solde(nuit){ return nuit?'sol-sombre':'sol-clair'; }
  function pret(o,nuit){ return Promise.all(o?[img(nomPoste(o)),img('cubes'),img(solde(nuit))]:[img('foule'),img('cubes')]); }
  /* colonne et ligne : case dans une planche de cols x ligs images */
  function pose(g,nom,f,col,lig,cols,ligs,u,X,Y){ var c=I[nom]; if(!c||!c.ok) return; var w=c.i.width/cols, h=c.i.height/ligs; g.drawImage(c.i,col*w,lig*h,w,h,X-f[2]*u,Y-f[3]*u,f[0]*u,f[1]*u); }
  function bloc(g,u,ox,oy,x,y,z,t,n){ pose(g,'cubes',F.cube,TEINTE[t],n%3,5,3,u,ox+px(x,y)*u,oy+py(x,y,z)*u); }

  var ORD=['bureau','soin','chantier','bureau','classe','cuisine','atelier','bureau','scene','commerce','champ','transport','bureau','garde'];
  function calme(){ return window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches; }
  function sombre(){ return document.documentElement.getAttribute('data-theme')==='dark'; }
  var fin=0, raf=0;
  function prep(cv){ var d=Math.min(window.devicePixelRatio||1,2), w=cv.clientWidth, h=cv.clientHeight; cv.width=Math.round(w*d); cv.height=Math.round(h*d); return { d:d, w:w, h:h, g:cv.getContext('2d') }; }
  function boucle(f,duree){ cancelAnimationFrame(raf); var id=++fin, t0=performance.now(); if(calme()){ f(1e6); return; }
    (function tour(t){ if(id!==fin) return; var e=Math.max(0,t-t0); f(duree&&e>duree?1e6:e); if(!duree||e<=duree) raf=requestAnimationFrame(tour); })(t0); }
  function accueil(cv){ stop(); var moi=fin; pret().then(function(){ if(moi===fin) foule(cv); }).catch(function(){}); }
  function foule(cv){ var P=prep(cv), d=P.d, u=(P.w<700?3.5:5.2)*d, fond=document.createElement('canvas'); fond.width=cv.width; fond.height=cv.height;
    var g=fond.getContext('2d'), dx=27*u, dy=14.5*u, pts=[]; g.imageSmoothingQuality='high';
    for(var j=-1;j*dy<cv.height+20*u;j++) for(var i=-1;i*dx<cv.width+20*u;i++){ var x=Math.round(i*dx+(j&1?dx/2:0)+13*u), y=Math.round(j*dy+20*u), k=((i+50)*5+(j+50)*3)%ORD.length; pose(g,'foule',F.poste,TYPES.indexOf(ORD[k]),((i+50)*2+(j+50)*((i&1)+1))%NV,TYPES.length,NV,u,x,y); pts.push([x,y]); }
    var G=P.g, V=pts.filter(function(p,i){ return i%3===0; });
    /* de quelques postes, un cube de travail s'élève et s'efface */
    boucle(function(t){ G.clearRect(0,0,cv.width,cv.height); G.drawImage(fond,0,0); if(t>=1e6) return;
      V.forEach(function(p,i){ var c=((t/5200)+i*0.37)%4; if(c>1) return; G.globalAlpha=Math.sin(c*Math.PI); bloc(G,u*0.5,p[0],p[1],12,0,22+c*16,'a',i); }); G.globalAlpha=1; }); }
  /* o : { type, n, ia, plus } parts du travail en %, null si non mesuré ; zone : rectangle libre en px */
  function cubes(p,q){ if(p==null) return null; var a=p>0?Math.max(1,Math.round(p/4)):0, b=Math.max(a,q>0?Math.max(1,Math.round(q/4)):0); return { a:a, b:b }; }
  function dessiner(g,o,zone,d,t,nuit){ var N=cubes(o.ia,o.plus), larg=50, haut=56, u=Math.min(zone.w*d/larg,zone.h*d/haut), cx=(zone.x+zone.w/2)*d, oy=(zone.y+zone.h/2)*d+10*u, ox=cx-9.5*u, L=4, e=0.45;
    g.imageSmoothingQuality='high'; pose(g,solde(nuit),F.sol,0,0,1,1,u,ox,oy);
    /* mur de 25 cubes, au fond, derrière le poste */
    for(var j=0;j<5;j++) for(var i=0;i<5;i++){ var r=(4-j)*5+i, gr=!N?'x':r<N.a?'a':r<N.b?'b':nuit?'n':'h';
      var de=Math.min(1,Math.max(0,(t-(j*5+i)*28)/320)), z=j*(L+e)+(1-de)*6, vol=gr==='a'?Math.min(1,Math.max(0,(t-1100-r*70)/700)):0; vol=vol*vol*(3-2*vol);
      if(de<=0) continue; var fl=t<1e6&&vol===1?Math.sin(t/900+r)*0.25:0;
      g.globalAlpha=de; bloc(g,u,ox,oy,-3+i*(L+e),-16-vol*0.6,z+vol*(3.2+(j-2)*0.9)+fl,gr,i*2+j); }
    /* le poste de travail, devant le mur */
    var res=Math.min(1,t/350); g.globalAlpha=res; pose(g,nomPoste(o),F.poste,0,0,1,1,u,ox+px(0.5,4)*u,oy+(py(0.5,4,0)-(1-res)*3)*u); g.globalAlpha=1; }
  /* L : postes { type, n } d'une équipe ou d'une organisation, disposés en quinconce ; plein : répète la liste jusqu'aux bords */
  function groupe(cv,L,plein){ stop(); var moi=fin; pret().then(function(){ if(moi!==fin||!L.length) return; var P=prep(cv), g=P.g, W=cv.width, H=cv.height, pts=[], i, j, u; g.imageSmoothingQuality='high';
      if(plein){ u=(P.w<700?3.4:plein)*P.d; for(j=-1;j*14.5*u<H+20*u;j++) for(i=-1;i*27*u<W+20*u;i++) pts.push([i*27*u+(j&1?13.5*u:0)+13*u,j*14.5*u+20*u]); }
      else { var n=L.length, best=null; for(var c=1;c<=n;c++){ var l=Math.ceil(n/c), lu=Math.min(W/(27*c+(l>1?13.5:0)+3),H/(14.5*(l-1)+35)); if(!best||lu>best.u) best={ u:lu, c:c, l:l }; }
        u=Math.min(best.u,(n>1?7.5:10.5)*P.d); var w=(27*best.c+(best.l>1?13.5:0))*u, h=(14.5*(best.l-1)+34)*u, x0=(W-w)/2, y0=(H-h)/2;
        for(i=0;i<n;i++){ var li=Math.floor(i/best.c); pts.push([x0+(13+27*(i%best.c)+(li&1?13.5:0))*u,y0+(20+14.5*li)*u]); } }
      pts.forEach(function(p,k){ var o=plein?L[(k*5+Math.floor(k/3))%L.length]:L[k]; pose(g,'foule',F.poste,TYPES.indexOf(o.type),(plein?k:o.n)%NV,TYPES.length,NV,u,p[0],p[1]); }); }).catch(function(){}); }
  function metier(cv,o,zone,duree){ stop(); var moi=fin, nuit=sombre(); cv.getContext('2d').clearRect(0,0,cv.width,cv.height); pret(o,nuit).then(function(){ if(moi!==fin) return; var P=prep(cv); boucle(function(t){ P.g.clearRect(0,0,cv.width,cv.height); dessiner(P.g,o,zone,P.d,t,nuit); },duree); }).catch(function(){}); }
  function image(g,o,zone,nuit){ dessiner(g,o,zone,1,1e6,nuit); }
  function stop(){ fin++; cancelAnimationFrame(raf); }
  /* poste illustré selon l'intitulé, sinon le domaine */
  var REGLES=[[/enseign|professeur|formateur|instituteur|pédagog|maître·sse d'app|moniteur|orientation/i,'classe'],[/cuisin|pâtiss|boulang|barman|serveur|sommelier/i,'cuisine'],[/policier|gendarme|sécurité cfc|pompier|douanier|militaire/i,'garde'],[/infirm|médecin|soin|pharmac|dentist|sage-femme|kiné|physio|ergo|vétérin|radiolog|chirurg|psychiatre|laboratoire/i,'soin'],[/architecte|dessinateur|ingénieur|directeur|économiste|urbaniste|bim|responsable|consultant|chef de projet/i,'bureau'],[/chauffeur|conducteur (bus|de train)|entrepôt|cariste|quai|fret|logistic|transit/i,'transport'],[/vendeur|rayon|merchand|réception|coiff|esthétic|concierge/i,'commerce'],[/photograph|vidéa|réalisat|musicien|comédien|son\b|lumière|régisseur|danseur|présentateur|animateur radio|technicien vidéo|opérateur \//i,'scene'],
    [/agricult|maraîch|éleveur|viticult|vigneron|arboricult|horticult|paysag|jardin|forest|ouvrier agricole/i,'champ'],[/maçon|couvreur|charpent|carrel|peintre|plomb|électricien|travaux/i,'chantier'],[/technicien|mécanic|soud|opérateur|horlog|automatic|menuis|joaill|bijout|céram|frigor|carross|électron/i,'atelier']];
  function type(l,dom){ for(var i=0;i<REGLES.length;i++) if(REGLES[i][0].test(l)) return REGLES[i][1]; return /agric/i.test(dom)?'champ':/santé/i.test(dom)?'soin':/industrie|maintenance|artisanat|façonnage/i.test(dom)?'atelier':/spectacle|audiovis/i.test(dom)?'scene':/transport/i.test(dom)?'transport':'bureau'; }
  window.TJScene={ pret:pret, accueil:accueil, metier:metier, groupe:groupe, image:image, stop:stop, type:type, cubes:cubes, types:TYPES };
})();
