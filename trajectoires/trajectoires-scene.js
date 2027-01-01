/* Trajectoires·ia · scène isométrique dessinée en canvas, sans bibliothèque ni image
   Personnages et postes de travail sont faits de pavés [x,y,z,largeur,profondeur,hauteur,couleur].
   TJScene.accueil : foule de métiers en fond. TJScene.metier : un poste et le mur de 25 cubes,
   chaque cube vaut 4 % du travail (orange : IA actuelle, jaune : IA plus fiable, bleu : humain). */
(function(){
  var C=Math.cos(Math.PI/6), cache={};
  function rgb(h){ var n=parseInt(h.slice(1),16); return [n>>16,n>>8&255,n&255]; }
  function ton(h,k){ var k2=h+k; if(cache[k2]) return cache[k2]; var c=rgb(h).map(function(v){ return Math.round(k>0?v+(255-v)*k:v*(1+k)); }); return cache[k2]='rgb('+c+')'; }
  function px(x,y){ return (x-y)*C; } function py(x,y,z){ return (x+y)*0.5-z; }
  function poly(g,u,ox,oy,p,f){ g.fillStyle=f; g.strokeStyle=f; g.lineWidth=0.6; g.beginPath(); p.forEach(function(q,i){ var X=ox+px(q[0],q[1])*u, Y=oy+py(q[0],q[1],q[2])*u; if(i) g.lineTo(X,Y); else g.moveTo(X,Y); }); g.closePath(); g.fill(); g.stroke(); }
  function pave(g,u,ox,oy,b){ var x=b[0],y=b[1],z=b[2],X=x+b[3],Y=y+b[4],Z=z+b[5],c=b[6];
    poly(g,u,ox,oy,[[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]],ton(c,-0.16));
    poly(g,u,ox,oy,[[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]],ton(c,-0.32));
    poly(g,u,ox,oy,[[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],ton(c,0.1)); }
  /* ordre du fond vers l'avant : a passe avant b s'il est entièrement derrière, à gauche ou dessous */
  function trier(B){ var n=B.length, av=B.map(function(){ return []; }), E=1e-6, vu=[], out=[];
    function ecran(a){ return [px(a[0],a[1]+a[4]),px(a[0]+a[3],a[1]),py(a[0],a[1],a[2]+a[5]),py(a[0]+a[3],a[1]+a[4],a[2])]; }
    var S=B.map(ecran);
    function der(a,b){ return a[0]+a[3]<=b[0]+E||a[1]+a[4]<=b[1]+E||a[2]+a[5]<=b[2]+E; }
    for(var i=0;i<n;i++) for(var j=0;j<n;j++) if(i!==j&&S[i][0]<S[j][1]&&S[j][0]<S[i][1]&&S[i][2]<S[j][3]&&S[j][2]<S[i][3]&&der(B[i],B[j])&&!der(B[j],B[i])) av[j].push(i);
    function v(i){ if(vu[i]) return; vu[i]=1; av[i].forEach(v); out.push(B[i]); }
    for(i=0;i<n;i++) v(i); return out; }

  var PEAU=['#F2C9A5','#D9A273','#A86F47','#70462C','#E8B88F'], CHEV=['#2B2320','#5A3A24','#B9803F','#8D949C','#1B1B22','#A4492A'],
      HAUT=['#1C77BA','#103454','#43A5E4','#1F9134','#D97706','#6B7FA3','#B4463C'];
  var BOIS='#D9AE7C', NUIT='#22384F', BLANC='#F4F7FA', GRIS='#AEBBC8', VERT='#3E9A4B';
  /* personne tournée vers +x ; assise ou debout ; tenue : casque, toque, paille, casquette, blouse, gilet */
  function personne(v,t){ var s=v.assis, z=s?4.2:6, b=[], p=v.bas||NUIT, h=v.haut, k=v.peau;
    if(s){ b.push([-1.6,1,0,0.7,0.7,2.6,GRIS],[-1.6,4.3,0,0.7,0.7,2.6,GRIS],[1.6,1,0,0.7,0.7,2.6,GRIS],[1.6,4.3,0,0.7,0.7,2.6,GRIS],[-2,0.6,2.6,4.4,4.8,0.6,'#3C5570'],[-2.6,0.6,3.2,0.6,4.8,5,'#3C5570'],
      [-1,1,3.2,5,1.7,1.4,p],[-1,3.3,3.2,5,1.7,1.4,p],[2.9,1,0.6,1.1,1.7,2.6,p],[2.9,3.3,0.6,1.1,1.7,2.6,p],[2.9,1,0,1.8,1.7,0.6,'#2A2A31'],[2.9,3.3,0,1.8,1.7,0.6,'#2A2A31'],[-1,1,4.6,2.6,4,4.6,h]); z=9.2; }
    else { b.push([-0.6,1,0,2.4,1.7,0.7,'#2A2A31'],[-0.6,3.3,0,2.4,1.7,0.7,'#2A2A31'],[-0.6,1,0.7,1.8,1.7,5.1,p],[-0.6,3.3,0.7,1.8,1.7,5.1,p],[-1,1,5.8,2.6,4,5,h]); z=10.8; }
    if(t==='blouse'&&!s) b.push([-1.05,0.95,3.4,2.7,4.1,2.4,BLANC]);
    if(t==='gilet'||t==='casque') b.push([1.6,1,z-3.2,0.12,4,0.7,'#FFD24A']);
    if(t==='toque'||t==='blouse') b.push([1.6,2.7,z-4,0.12,0.6,3.6,GRIS]);
    /* bras tendus vers le plan de travail */
    b.push([-0.4,-0.3,z-2.1,1.6,1.25,1.7,h],[-0.4,5.05,z-2.1,1.6,1.25,1.7,h],[1.2,-0.3,z-2.1,2.6,1.25,1.15,h],[1.2,5.05,z-2.1,2.6,1.25,1.15,h],[3.8,-0.3,z-2.1,0.9,1.25,1.15,k],[3.8,5.05,z-2.1,0.9,1.25,1.15,k]);
    /* tête */
    b.push([-0.9,1.2,z,3.2,3.6,3.1,k],[2.3,1.9,z+1.5,0.1,0.55,0.75,'#22222A'],[2.3,3.5,z+1.5,0.1,0.55,0.75,'#22222A'],[2.3,2.5,z+0.6,0.1,1,0.25,'#9C5B45']);
    var H=z+3.1, c=v.chev;
    if(t==='casque') b.push([-1.2,0.9,H,3.9,4.2,1.1,'#F2A71B'],[2.7,1.4,H,0.9,3.2,0.35,'#F2A71B'],[-0.5,2.4,H+1.1,2.6,1.2,0.5,'#F2A71B']);
    else if(t==='toque') b.push([-0.9,1.2,H,3.2,3.6,1,BLANC],[-1.3,0.8,H+1,4,4.4,1.8,BLANC]);
    else if(t==='paille') b.push([-2.1,0,H,5.6,6,0.45,'#E6C36A'],[-0.8,1.3,H+0.45,3,3.4,1.2,'#E6C36A'],[2.2,1.3,H+0.45,0.1,3.4,0.4,'#A4492A']);
    else if(t==='casquette') b.push([-1,1.1,H,3.4,3.8,1,'#1C77BA'],[2.4,1.5,H,1.3,3,0.35,'#103454']);
    else { b.push([-1,1.1,H,3.5,3.8,0.9,c],[-1.5,1.1,H-2.2,0.6,3.8,3.1,c]); if(v.long) b.push([-1.6,1,H-4.4,0.6,4,2.2,c],[-0.9,0.8,H-2.4,1.6,0.4,2.4,c],[-0.9,4.8,H-2.4,1.6,0.4,2.4,c]); }
    return b; }
  function table(x,y,l,p,h,c){ return [[x+0.3,y+0.3,0,0.6,0.6,h,NUIT],[x+l-0.9,y+0.3,0,0.6,0.6,h,NUIT],[x+0.3,y+p-0.9,0,0.6,0.6,h,NUIT],[x+l-0.9,y+p-0.9,0,0.6,0.6,h,NUIT],[x,y,h,l,p,0.6,c||BOIS]]; }
  var POSTE={
    bureau:function(){ return { a:1, b:table(5,-2.5,5.6,11,6).concat([[7,1.6,6.6,2.6,3.6,0.2,GRIS],[9.6,1.6,6.6,0.25,3.6,2.6,'#8FA2B5'],[6,6,6.6,2,1.7,0.35,BLANC],[8.4,6.7,6.6,0.9,0.9,1.1,'#D97706'],[7.4,-1.6,6.6,1,1,0.9,'#8D5B3A'],[7.2,-1.8,7.5,1.4,1.4,1.5,VERT]]) }; },
    chantier:function(){ var b=[], i,j; for(j=0;j<5;j++) for(i=0;i<4;i++) if(j<4||i<2) b.push([6.5,-2+i*2.7+(j%2)*0.5,j*1.6,2.4,2.5,1.45,j%2?'#C9694A':'#B9573B']); b.push([6.5,7,8,1.8,1,0.3,GRIS]); return { t:'casque', h:'#D97706', b:b }; },
    soin:function(){ return { t:'blouse', h:BLANC, b:[[6,-2,0,4,10,5.6,'#DCE7F0'],[6,-2,5.6,4,10,0.5,'#8CC8EE'],[10,1.7,2,0.1,2.6,0.9,'#1C77BA'],[10,2.55,1.15,0.1,0.9,2.6,'#1C77BA'],[7,-1,6.1,1.6,1.6,1.6,'#43A5E4'],[7,4.5,6.1,2,2.6,0.9,BLANC]] }; },
    cuisine:function(){ return { t:'toque', h:BLANC, b:[[6,-2,0,4.4,10,6.4,'#8795A3'],[6,-2,6.4,4.4,10,0.3,'#3A4754'],[10.4,-0.6,1.4,0.1,3.4,3,'#22303D'],[10.4,4,1.4,0.1,3,3,'#22303D'],[6.9,-0.8,6.7,2.8,2.8,1.8,GRIS],[7.3,-0.4,8.5,2,2,0.25,'#D97706'],[6.9,4,6.7,2.8,3,0.7,'#2D3A47'],[7.5,4.6,7.4,1.5,1.7,0.5,'#E2B04A']] }; },
    champ:function(){ var b=[[5,-4,0,8,13,0.9,'#8A6242']], i,j; for(i=0;i<3;i++) for(j=0;j<5;j++) b.push([5.6+i*2.5,-3.4+j*2.5,0.9,1.3,1.3,1.2+((i*3+j)%3)*0.7,VERT],[5.9+i*2.5,-3.1+j*2.5,2.1+((i*3+j)%3)*0.7,0.7,0.7,0.7,(i+j)%2?'#E2B04A':'#D0533C']); return { t:'paille', h:'#6B7FA3', b:b }; },
    atelier:function(){ return { t:'casquette', h:'#43A5E4', b:table(5.5,-2.5,5.2,11,5.8,'#7E8EA0').concat([[7,-1.6,6.4,2.8,3,3,'#1C77BA'],[7.9,-0.6,9.4,1,1,1.6,GRIS],[9.8,-1,7.3,0.1,1.6,1.3,'#FFD24A'],[6.6,4,6.4,3,0.7,0.5,'#D97706'],[7,5.8,6.4,1.6,1.6,1,'#4B5D70']]) }; },
    transport:function(){ return { t:'casquette', h:'#D97706', b:[[6.5,-2.6,0,4,4.4,4,'#C99A62'],[8.2,-2.6,4,0.7,4.4,0.06,'#E9D3B0'],[6.5,2.4,0,4,5,4.8,'#D9AE7C'],[8.2,2.4,4.8,0.7,5,0.06,'#F0DEC2'],[6.9,-1.9,4.06,3,3.2,2.8,'#D9AE7C'],[7,3.4,4.86,2.8,3,2.2,'#C99A62']] }; },
    classe:function(){ return { h:'#1F9134', b:table(5.5,-2,4.4,10,5.6).concat([[6.4,-1,6.2,2,2.8,0.8,'#B4463C'],[6.6,-0.8,7,1.7,2.3,0.7,'#1C77BA'],[6.4,2.8,6.2,2.4,3,0.2,BLANC],[7,6.2,6.2,1.1,1.1,1.1,'#D0533C']]) }; },
    scene:function(){ return { h:'#6B3FA0', b:[[7.6,1,0,0.5,0.5,7,NUIT],[6.2,3,0,0.5,0.5,7,NUIT],[8.4,4.6,0,0.5,0.5,7,NUIT],[6.4,1.3,7,2.8,3.6,2.6,'#2B3A49'],[9.2,2.2,7.4,1.3,1.8,1.8,'#101A24'],[10.5,2.5,7.7,0.1,1.2,1.2,'#43A5E4'],[6.8,1.8,9.6,1.6,1,0.9,'#D0533C']] }; },
    commerce:function(){ return { h:'#1C77BA', b:[[6,-3,0,4.2,12,6,'#F4F7FA'],[10.2,-3,4.4,0.1,12,0.9,'#1C77BA'],[5.8,-3.2,6,4.8,12.4,0.5,BOIS],[6.8,1.4,6.5,2.4,2.8,1,'#2B3A49'],[8.4,1.5,7.5,0.3,2.6,1.9,'#8FA2B5'],[7,5.4,6.5,1.8,2,2.4,'#D97706'],[7,-2,6.5,1.6,1.8,1.5,VERT]] }; },
    garde:function(){ return { t:'gilet', h:'#103454', b:[[6.4,-1.5,0,2,2,0.5,'#22222A'],[6.9,-1,0.5,1,1,4.6,'#E8642C'],[6.85,-1.05,2.4,1.1,1.1,0.9,BLANC],[6.4,5.5,0,2,2,0.5,'#22222A'],[6.9,6,0.5,1,1,4.6,'#E8642C'],[6.85,5.95,2.4,1.1,1.1,0.9,BLANC],[7.1,0.1,3.6,0.5,5.8,0.9,'#FFD24A']] }; }
  };
  function monde(type,n){ var P=(POSTE[type]||POSTE.bureau)(), r=function(a,m){ return a[(n*m+(n>>2))%a.length]; };
    var v={ assis:!!P.a, haut:P.h||r(HAUT,3), peau:r(PEAU,2), chev:r(CHEV,5), long:n%2===1 };
    return trier(personne(v,P.t).concat(P.b)); }
  function ombre(g,u,ox,oy,a,sombre){ poly(g,u,ox,oy,a,sombre?'rgba(0,0,0,.28)':'rgba(16,52,84,.10)'); }
  /* vignette d'un poste, mise en cache */
  function vignette(type,n,u,sombre){ var k=[type,n,u,sombre].join(), c=vignette[k]; if(c) return c;
    c=document.createElement('canvas'); c.width=Math.ceil(26*u); c.height=Math.ceil(30*u); var g=c.getContext('2d'), ox=9.5*u, oy=18*u;
    ombre(g,u,ox,oy,[[-2,-3,0],[13,-3,0],[13,9,0],[-2,9,0]],sombre);
    monde(type,n).forEach(function(b){ pave(g,u,ox,oy,b); }); c.ox=ox; c.oy=oy; return vignette[k]=c; }

  var TYPES=Object.keys(POSTE), ORD=['bureau','soin','chantier','bureau','classe','cuisine','bureau','atelier','scene','commerce','champ','transport','bureau','garde'];
  function calme(){ return window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches; }
  function sombre(){ return document.documentElement.getAttribute('data-theme')==='dark'; }
  var fin=0, raf=0;
  function prep(cv){ var d=Math.min(window.devicePixelRatio||1,2), w=cv.clientWidth, h=cv.clientHeight; cv.width=Math.round(w*d); cv.height=Math.round(h*d); return { d:d, w:w, h:h, g:cv.getContext('2d') }; }
  function boucle(f,duree){ cancelAnimationFrame(raf); var id=++fin, t0=performance.now(); if(calme()){ f(1e6); return; }
    (function tour(t){ if(id!==fin) return; var e=Math.max(0,t-t0); f(duree&&e>duree?1e6:e); if(!duree||e<=duree) raf=requestAnimationFrame(tour); })(t0); }
  function accueil(cv){ var P=prep(cv), d=P.d, u=(P.w<700?3.3:5)*d, nuit=sombre(), fond=document.createElement('canvas'); fond.width=cv.width; fond.height=cv.height;
    var g=fond.getContext('2d'), dx=29*u*0.98, dy=15.5*u, n=0, pts=[];
    for(var j=-1;j*dy<cv.height+20*u;j++) for(var i=-1;i*dx<cv.width+20*u;i++){ var x=i*dx+(j&1?dx/2:0), y=j*dy, k=((i+50)*5+(j+50)*3)%ORD.length, s=vignette(ORD[k],((i+50)*7+(j+50)*11)%24,u,nuit); g.drawImage(s,Math.round(x),Math.round(y)); pts.push([x+s.ox,y+s.oy]); n++; }
    var G=P.g, V=pts.filter(function(p,i){ return i%3===0; });
    /* de quelques postes, un cube de travail s'élève et s'efface */
    boucle(function(t){ G.clearRect(0,0,cv.width,cv.height); G.drawImage(fond,0,0); if(t>=1e6) return;
      V.forEach(function(p,i){ var c=((t/5200)+i*0.37)%4; if(c>1) return; G.globalAlpha=Math.sin(c*Math.PI); pave(G,u,p[0],p[1],[7,2,10+c*7,1.6,1.6,1.6,'#F29A2E']); }); G.globalAlpha=1; }); }
  /* o : { type, n, ia, plus } parts du travail en %, null si non mesuré ; zone : rectangle libre en px */
  function cubes(p,q){ if(p==null) return null; var a=p>0?Math.max(1,Math.round(p/4)):0, b=Math.max(a,q>0?Math.max(1,Math.round(q/4)):0); return { a:a, b:b }; }
  function dessiner(g,o,zone,d,t,nuit){ var N=cubes(o.ia,o.plus), larg=50, haut=56, u=Math.min(zone.w*d/larg,zone.h*d/haut), cx=(zone.x+zone.w/2)*d, oy=(zone.y+zone.h/2)*d+10*u, ox=cx-9.5*u, L=4, e=0.45;
    /* sol */
    pave(g,u,ox,oy,[-5,-20,-1.2,24,32,1.2,nuit?'#16385A':'#DCEAF5']);
    poly(g,u,ox,oy,[[-3,-3,0],[13,-3,0],[13,10,0],[-3,10,0]],nuit?'rgba(0,0,0,.2)':'rgba(16,52,84,.08)');
    /* mur de 25 cubes, au fond, derrière le poste */
    var ext=[]; for(var j=0;j<5;j++) for(var i=0;i<5;i++){ var r=(4-j)*5+i, gr=!N?'x':r<N.a?'a':r<N.b?'b':'h', col={ a:'#F08A24', b:'#F6CF7E', h:nuit?'#43A5E4':'#1C77BA', x:'#A9B8C6' }[gr];
      var de=Math.min(1,Math.max(0,(t-(j*5+i)*28)/320)), z=j*(L+e)+(1-de)*6, vol=gr==='a'?Math.min(1,Math.max(0,(t-1100-r*70)/700)):0; vol=vol*vol*(3-2*vol);
      if(de<=0) continue; var fl=t<1e6&&vol===1?Math.sin(t/900+r)*0.25:0;
      ext.push([gr,de,[-3+i*(L+e),-16+(vol*-0.6),z+vol*(3.2+(j-2)*0.9)+fl,L,L,L,col]]); }
    ext.forEach(function(x){ g.globalAlpha=x[1]; pave(g,u,ox,oy,x[2]); }); g.globalAlpha=1;
    var res=Math.min(1,t/350), saut=(1-res)*3; g.globalAlpha=res; monde(o.type,o.n).forEach(function(b){ var c=b.slice(); c[2]+=saut; pave(g,u,ox,oy+4*u,c); }); g.globalAlpha=1; }
  function metier(cv,o,zone){ var P=prep(cv), nuit=sombre(); boucle(function(t){ P.g.clearRect(0,0,cv.width,cv.height); dessiner(P.g,o,zone,P.d,t,nuit); }); }
  function image(g,o,zone,nuit){ dessiner(g,o,zone,1,1e6,nuit); }
  function stop(){ fin++; cancelAnimationFrame(raf); }
  /* poste illustré selon l'intitulé, sinon le domaine */
  var REGLES=[[/enseign|professeur|formateur|instituteur|pédagog|maître·sse d'app|moniteur|orientation/i,'classe'],[/cuisin|pâtiss|boulang|barman|serveur|sommelier/i,'cuisine'],[/policier|gendarme|sécurité cfc|pompier|douanier|militaire/i,'garde'],[/infirm|médecin|soin|pharmac|dentist|sage-femme|kiné|physio|ergo|vétérin|radiolog|chirurg|psychiatre|laboratoire/i,'soin'],[/architecte|dessinateur|ingénieur|directeur|économiste|urbaniste|bim|responsable|consultant|chef de projet/i,'bureau'],[/chauffeur|conducteur (bus|de train)|entrepôt|cariste|quai|fret|logistic|transit/i,'transport'],[/vendeur|rayon|merchand|réception|coiff|esthétic|concierge/i,'commerce'],[/photograph|vidéa|réalisat|musicien|comédien|son\b|lumière|régisseur|danseur|présentateur|animateur radio|technicien vidéo|opérateur \//i,'scene'],
    [/agricult|maraîch|éleveur|viticult|vigneron|arboricult|horticult|paysag|jardin|forest|ouvrier agricole/i,'champ'],[/maçon|couvreur|charpent|carrel|peintre|plomb|électricien|travaux/i,'chantier'],[/technicien|mécanic|soud|opérateur|horlog|automatic|menuis|joaill|bijout|céram|frigor|carross|électron/i,'atelier']];
  function type(l,dom){ for(var i=0;i<REGLES.length;i++) if(REGLES[i][0].test(l)) return REGLES[i][1]; return /agric/i.test(dom)?'champ':/santé/i.test(dom)?'soin':/industrie|maintenance|artisanat|façonnage/i.test(dom)?'atelier':/spectacle|audiovis/i.test(dom)?'scene':/transport/i.test(dom)?'transport':'bureau'; }
  window.TJScene={ accueil:accueil, metier:metier, image:image, stop:stop, type:type, cubes:cubes, types:TYPES };
})();
