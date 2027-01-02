/* Trajectoires·ia · tableaux de bord personnel, équipe et organisation
   Données : metiers-tableaux.js (généré), trajectoires-responsabilites.js.
   Les saisies restent dans le navigateur : localStorage pour le tableau personnel,
   sessionStorage (effacé à la fermeture de l'onglet) pour l'équipe et l'organisation. */
(function(){
  var host=document.getElementById('tb'), vue=host.getAttribute('data-vue'), D=window.TJ_METIERS, T=window.TJResp, S, err={}, msg='';
  var PROFILS=[['debut','Moins de 5 ans','b1'],['confirme','5 à 20 ans','b3'],['senior','Plus de 20 ans','b5']];
  var HYP=[['prudent','Prudente · 3 %',3],['usage','Usage régulier · 5,4 %',5.4],['perso','La mienne',null]];
  var USE=[['r','Responsabilités nouvelles','prendre un rôle que l’on n’avait pas le temps de tenir'],['c','Cœur du métier','mieux faire ce qui demande du savoir-faire'],['f','Formation','apprendre pendant le temps de travail'],['s','Souffler','alléger une charge devenue trop lourde']];
  var OUT={T:'Transformation',R:'Résilience',C:'Contraction possible',M:'Recomposition'};
  var HOR={ now:['Agir maintenant','now'], prep:['Préparer','prep'], suivre:['Suivre',''], nd:['n.d.',''] };

  /* outils */
  function esc(v){ return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function nrm(s){ return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,"'").toLowerCase().trim(); }
  function fr(n,d){ return n.toLocaleString('fr-CH',{maximumFractionDigits:d==null?1:d}).replace('.',','); }
  function pl(n,s,p){ return n+' '+(n>1?(p||s+'s'):s); }
  function dur(h){ var m=Math.round(h*60/5)*5; if(!m) return h>0?'moins de 5 min':'0 min'; var a=Math.floor(m/60), b=m%60; return (a?a+' h'+(b?' '+(b<10?'0':'')+b:''):b+' min'); }
  function job(l,p){ return D[p||S.pays].find(function(x){ return x.l===l; }); }
  function occ(j){ return j&&j.o?D.occ[j.o]:null; }
  function rate(){ var h=HYP.find(function(x){ return x[0]===S.hyp; }); return h[2]==null?S.perso:h[2]; }
  function share(j){ var o=occ(j); return o?Math.min(rate(),o.w[0]):null; }
  function expo(j){ return !j.e?'n.d.':(j.e[0]===j.e[1]?fr(j.e[0]):fr(j.e[0])+' à '+fr(j.e[1]))+' / 10'; }
  function horizon(j){ var o=occ(j); return !o?'nd':o.w[0]>=20?'now':o.w[1]>=50?'prep':'suivre'; }
  function chip(h){ return '<span class="tb-chip '+HOR[h][1]+'">'+HOR[h][0]+'</span>'; }
  function fiche(l,p,pr){ var b=PROFILS.find(function(x){ return x[0]===pr; }); return 'trajectoire.html?'+new URLSearchParams({pays:p,metier:l,xp:b?b[2]:'b3'}); }
  function find(txt){ var q=nrm(txt), L=D[S.pays]; if(q.length<2) return null;
    if(window.TJRech){ var h=TJRech.chercher(L,S.pays,txt,function(x){ return x.l; },1); return L.find(function(x){ return nrm(x.l)===q; })||(h.mode==='proche'?null:h.hits[0])||null; }
    return L.find(function(x){ return nrm(x.l)===q; })||L.find(function(x){ return nrm(x.l).indexOf(q)===0; })||L.find(function(x){ return nrm(x.l).indexOf(q)>=0; })||null; }
  function clamp(v,a,b){ v=parseFloat(String(v).replace(',','.')); return isNaN(v)?a:Math.min(b,Math.max(a,v)); }
  function free(){ return 100-USE.reduce(function(t,u){ return t+S.al[u[0]]; },0); }

  /* rendu : on compare au lieu de remplacer, pour garder le focus et le glissement des curseurs */
  function sync(a,b){
    var i, x=a.childNodes, y=b.childNodes;
    for(i=0;i<y.length;i++){
      if(!x[i]){ a.appendChild(y[i].cloneNode(true)); continue; }
      if(x[i].nodeType!==y[i].nodeType||x[i].nodeName!==y[i].nodeName){ a.replaceChild(y[i].cloneNode(true),x[i]); continue; }
      if(x[i].nodeType===3){ if(x[i].data!==y[i].data) x[i].data=y[i].data; continue; }
      if(x[i].nodeType!==1) continue;
      [].slice.call(x[i].attributes).forEach(function(t){ if(!y[i].hasAttribute(t.name)&&!(t.name==='open'&&x[i].nodeName==='DETAILS')) x[i].removeAttribute(t.name); });
      [].slice.call(y[i].attributes).forEach(function(t){ if(x[i].getAttribute(t.name)!==t.value) x[i].setAttribute(t.name,t.value); });
      sync(x[i],y[i]);
    }
    while(a.childNodes.length>y.length) a.removeChild(a.lastChild);
  }
  function draw(){
    var t=document.createElement('template'); t.innerHTML=VUES[vue].html().replace(/>\s+</g,'><'); sync(host,t.content);
    host.querySelectorAll('input').forEach(function(e){ if(e.type==='checkbox') e.checked=e.hasAttribute('checked'); else if(e.value!==e.getAttribute('value')) e.value=e.getAttribute('value')||''; });
    host.querySelectorAll('select').forEach(function(e){ e.value=e.getAttribute('data-v'); });
    list(); save(); scene();
  }
  /* métiers affichés, illustrés en tête de page par trajectoires-charte.js */
  function scene(){ var L=(vue==='personnel'?[{ l:S.metier }]:vue==='equipe'?S.m:S.j.slice().sort(function(a,b){ return (b.e||0)-(a.e||0); })).map(function(x){ var j=job(x.l), o=occ(j); return { l:j.l, d:j.d, ia:o?o.w[0]:null, plus:o?o.w[1]:null }; });
    if(window.TJCharte) TJCharte.scene(L); else window.TJ_SCENE=L; }
  var listed='';
  function list(){ if(listed===S.pays) return; listed=S.pays; var d=document.getElementById('tb-metiers')||document.body.appendChild(Object.assign(document.createElement('datalist'),{id:'tb-metiers'}));
    d.innerHTML=D[S.pays].map(function(x){ return '<option value="'+esc(x.l)+'">'; }).join(''); }
  var KEY='oia-tb-'+vue, store=vue==='personnel'?'localStorage':'sessionStorage';
  function save(){ try{ window[store].setItem(KEY,JSON.stringify(S)); }catch(e){} }

  /* morceaux communs */
  function sel(id,act,v,opts,label){ return '<select id="'+id+'" data-c="'+act+'" data-v="'+esc(v)+'" aria-label="'+esc(label)+'">'+opts.map(function(o){ return '<option value="'+esc(o[0])+'">'+esc(o[1])+'</option>'; }).join('')+'</select><span class="print-only">'+esc((opts.find(function(o){ return String(o[0])===String(v); })||['',''])[1])+'</span>'; }
  function txt(id,act,v,label,extra){ return '<input type="text" id="'+id+'" data-c="'+act+'" value="'+esc(v)+'" aria-label="'+esc(label)+'" '+(extra||'')+(err[id]?' aria-invalid="true" aria-describedby="'+id+'-e"':'')+'><span class="print-only">'+esc(v)+'</span>'+(err[id]?'<span class="tb-err" id="'+id+'-e">'+esc(err[id])+'</span>':''); }
  function nb(id,act,v,min,max,label){ return '<input type="number" inputmode="decimal" id="'+id+'" data-c="'+act+'" value="'+v+'" min="'+min+'" max="'+max+'" aria-label="'+esc(label)+'"><span class="print-only">'+v+'</span>'; }
  function seg(name,act,opts,cur){ return '<div class="tb-seg no-print" role="group" aria-label="'+esc(name)+'">'+opts.map(function(o){ return '<button type="button" data-a="'+act+':'+o[0]+'" aria-pressed="'+(o[0]===cur)+'">'+esc(o[1])+'</button>'; }).join('')+'</div>'; }
  function respOpts(j,pr){ return [['','À décider']].concat(T.rank(j,pr).map(function(r){ return [r.id,r.n]; })); }
  function kpis(a){ return '<div class="tb-kpis">'+a.map(function(k){ return '<div class="tb-kpi"><span>'+k[0]+'</span><b>'+k[1]+'</b><span>'+k[2]+'</span></div>'; }).join('')+'</div>'; }
  function meter(o,l){ return '<div class="tb-m'+(o?'':' nd')+'" role="img" aria-label="'+esc(l+' : '+(o?o.w[0]+' % du travail réalisable par l’IA actuelle, '+o.w[1]+' % avec une IA plus fiable':'non disponible'))+'">'+(o?'<i class="x" style="width:'+o.w[1]+'%"></i><i class="n" style="width:'+o.w[0]+'%"></i>':'')+'</div>'; }
  var LEG='<div class="tb-leg"><span><i style="--ac:var(--ch-ia)"></i>IA actuelle</span><span><i style="--ac:var(--ch-plus)"></i>IA plus fiable</span><span><i style="--ac:var(--ch-humain)"></i>Reste humain</span></div>';
  function head(tag,h1,lead){ tag='<button type="button" class="tb-btn" data-demo="'+vue+'" aria-haspopup="dialog">Voir la démo</button>'+tag; return '<div class="tb-head"><div><h1>'+h1+'</h1><p class="tb-lead">'+lead+'</p><p class="print-only tb-note">Exporté le '+new Date().toLocaleDateString('fr-CH',{day:'numeric',month:'long',year:'numeric'})+' · observatoire.naullynicolas.ch/trajectoires</p></div><div class="tb-acts no-print">'+tag+'</div></div>'; }
  function hypo(){ return '<div class="tb-ctl no-print"><div class="tb-f"><span>Hypothèse de temps gagné, en part du temps de travail</span>'+seg('Hypothèse de temps gagné','hyp',HYP,S.hyp)+'</div>'+(S.hyp==='perso'?'<label class="tb-f">Ma valeur, en %'+nb('perso','perso',S.perso,0,50,'Part du temps gagnée, en pour cent')+'</label>':'')+'</div>'+
    '<p class="tb-note">'+(S.hyp==='prudent'?'3 % : gain de temps moyen relevé par enquête au Danemark (Humlum et Vestergaard, NBER, 2025).':S.hyp==='usage'?'5,4 % : gain moyen déclaré par les utilisateurs d’IA générative aux États-Unis (Bick, Blandin et Deming, Fed de Saint-Louis, enquête de novembre 2024).':'Votre hypothèse. Mesurez-la sur deux ou trois tâches réelles avant de vous y fier.')+' Le gain est plafonné par la part du travail réalisable par l’IA actuelle dans chaque métier.</p>'; }
  /* total : quantité à répartir, u : mise en forme d'une quantité */
  function split(total,u){ var f=free();
    var parts=USE.map(function(x,i){ return [x,S.al[x[0]],'var(--tb-c'+(i+1)+')']; });
    return '<div class="tb-split" role="img" aria-label="'+esc(parts.map(function(p){ return p[0][1]+' '+p[1]+' %'; }).join(', ')+', non décidé '+f+' %')+'">'+
      parts.filter(function(p){ return p[1]>0; }).map(function(p){ return '<i style="--ac:'+p[2]+';flex:'+p[1]+' 1 0" title="'+esc(p[0][1])+'">'+(p[1]>=10?p[1]+' %':'')+'</i>'; }).join('')+(f?'<i class="nd" style="flex:'+f+' 1 0" title="Non décidé">'+(f>=10?f+' %':'')+'</i>':'')+'</div>'+
      '<div class="tb-rows">'+parts.map(function(p){ var k=p[0][0]; return '<div class="tb-al"><div><span class="tb-key" style="--ac:'+p[2]+'"></span><span><b>'+p[0][1]+'</b><br><span class="tb-note">'+p[0][2]+'</span></span></div>'+
        '<input type="range" id="al-'+k+'" data-i="al:'+k+'" min="0" max="100" step="5" value="'+p[1]+'" style="--ac:'+p[2]+'" aria-label="'+esc(p[0][1])+', part du temps libéré" aria-valuetext="'+p[1]+' %, '+esc(total==null?'':u(total*p[1]/100))+'"><output>'+p[1]+' %'+(total==null?'':'<br>'+u(total*p[1]/100))+'</output></div>'; }).join('')+
      '<div class="tb-al"><div><span class="tb-key" style="--ac:var(--tb-c0)"></span><span><b>Non décidé</b><br><span class="tb-note">sans choix explicite, ce temps se remplit de tâches courantes</span></span></div><span class="g"></span><span class="v">'+f+' %'+(total==null?'':'<br>'+u(total*f/100))+'</span></div></div>'; }
  function sources(extra){ return '<details class="tb-card"><summary>D’où viennent ces chiffres, et ce qu’ils ne disent pas</summary><ul class="tb-list">'+
    '<li>Exposition : fourchette des études recensées par l’observatoire, sur 10, sources de niveau T1 quand il y en a.</li>'+
    '<li>Part du travail réalisable : <a href="https://partialautomation.org/index.html" rel="noopener">Fan et Restrepo, NBER WP 36136, décembre 2026</a>. Étude américaine, tâches notées par une IA, rattachement aux métiers suisses et français fait par l’observatoire.</li>'+
    '<li>Temps gagné : 3 % en moyenne au Danemark, sans effet significatif sur les salaires ni sur les heures (<a href="https://ideas.repec.org/p/nbr/nberwo/33777.html" rel="noopener">Humlum et Vestergaard, 2025</a>) ; 5,4 % chez les utilisateurs aux États-Unis (<a href="https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity" rel="noopener">Fed de Saint-Louis, 2025</a>). Aucun de ces chiffres ne porte sur votre métier.</li>'+
    '<li>Une tâche réalisable par l’IA n’est pas une heure gagnée : il faut relire, corriger et intégrer. C’est pourquoi le tableau de bord part du temps gagné observé, pas du potentiel technique.</li>'+
    '<li>Responsabilités proposées : lecture qualitative de l’observatoire, selon la tendance du métier, ses frictions et l’expérience. À discuter, pas à appliquer telle quelle.</li>'+(extra||'')+'</ul></details>'; }
  function contact(t,p){ return '<div class="tb-card no-print" style="flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:space-between"><div class="tb-hd"><h2>'+t+'</h2><p>'+p+'</p></div><div class="tb-acts"><a class="tb-btn p" href="presentation.html#formules">Voir la formule</a><a class="tb-btn" href="../contact.html">Nous contacter</a></div></div>'; }
  var PRINT='<button type="button" class="tb-btn" data-a="print">Imprimer / PDF</button>', RESET='<button type="button" class="tb-x" data-a="reset">Réinitialiser</button>';

  /* actions communes */
  var ACT={
    pays:function(v){ if(v===S.pays) return; S.pays=v; err={}; VUES[vue].pays(); },
    hyp:function(v){ S.hyp=v; }, perso:function(_,v){ S.perso=clamp(v,0,50); },
    al:function(k,v){ v=clamp(v,0,100); S.al[k]=Math.min(v,free()+S.al[k]); },
    print:function(){ setTimeout(function(){ var d=[].slice.call(host.querySelectorAll('details')), w=d.map(function(x){ return x.open; }), t=document.title; d.forEach(function(x){ x.open=true; }); document.title='Trajectoires-ia_tableau-'+vue; window.print(); setTimeout(function(){ document.title=t; d.forEach(function(x,i){ x.open=w[i]; }); },400); },0); },
    reset:function(){ S=VUES[vue].init(); err={}; msg=''; }
  };
  function setJob(id,v,ok){ var j=find(v); if(j){ delete err[id]; ok(j); } else { var w=window.TJRech?TJRech.chercher(D[S.pays],S.pays,v,function(x){ return x.l; },3).hits:[]; err[id]=w.length?'Pas encore de fiche pour ce métier. Les plus proches : '+w.map(function(x){ return x.l; }).join(' ; ')+'.':'Métier introuvable dans cette liste. Essayez un mot plus courant.'; }; }

  var VUES={};
  /* ───────── Personnel ───────── */
  /* compétences : valeur saisie, sinon point de départ tiré de l'expérience et des responsabilités choisies */
  var NIV=['aucun','débutant','notions','autonome','confirmé','expert'];
  function niveau(id){ if(S.comp&&S.comp[id]) return S.comp[id]; var a=S.pr==='debut'?1:S.pr==='senior'?3:2; return [a,Math.min(5,a+((S.picks||[]).indexOf(id)>=0?2:1))]; }
  function competences(L){
    var W=L.map(function(r){ var c=niveau(r.id); return { n:TJRoue.noms[r.id], full:r.s, a:c[0], b:c[1] }; }), O=NIV.map(function(n,i){ return [i,i+' · '+n]; });
    return '<section class="tb-card" id="competences"><div class="tb-hd"><h2>Mes compétences</h2><p>Votre niveau aujourd’hui et celui que vous visez, pour les responsabilités qui conviennent à votre métier.</p></div><div class="tb-2 tb-comp"><div>'+
      TJRoue.dessin({ wt:'Mes compétences', max:5, fixe:true, fmt:function(v){ return NIV[v]; }, ax:function(i){ return i; } },W)+
      '<div class="tb-leg" style="justify-content:center"><span><i style="--ac:var(--tb-now)"></i>Niveau actuel</span><span><i style="--ac:var(--tb-next)"></i>Niveau visé</span></div></div>'+
      '<div><div class="tb-cg h" aria-hidden="true"><span>Compétence</span><span>Aujourd’hui</span><span>Visé</span></div>'+L.map(function(r,i){ return '<div class="tb-cg"><span><b>'+esc(W[i].n)+'</b><br><span class="tb-note">'+esc(r.s)+'</span></span>'+sel('ca-'+r.id,'ca:'+r.id,W[i].a,O,W[i].n+', niveau actuel')+sel('cb-'+r.id,'cb:'+r.id,W[i].b,O,W[i].n+', niveau visé')+'</div>'; }).join('')+
      '<p class="tb-note" style="margin-top:12px">Auto-évaluation. Les niveaux de départ viennent de votre expérience et de vos choix, pas d’une mesure : remplacez-les par les vôtres. '+(S.comp&&Object.keys(S.comp).length?'<button type="button" class="tb-x no-print" data-a="comp0">Revenir aux niveaux de départ</button>':'')+'</p></div></div></section>'; }
  VUES.personnel={
    init:function(){ var s={ pays:'CH', metier:'Comptable', pr:'confirme', h:42, hyp:'prudent', perso:5, al:{r:40,c:20,f:20,s:10}, picks:null, piste:0, done:{} };
      try{ var p=localStorage.getItem('oia-pays'); if(p==='CH'||p==='FR') s.pays=p; var m=JSON.parse(localStorage.getItem('oia-metier')||'null'); if(m&&D[s.pays].some(function(x){ return x.l===m[0]; })) s.metier=m[0];
        var x=localStorage.getItem('oia-xp'); if(x) s.pr=x==='b5'?'senior':(x==='b1'||x==='b2')?'debut':'confirme'; }catch(e){}
      s.h=s.pays==='FR'?35:42; return s; },
    query:function(){ var q=new URLSearchParams(location.search), p=(q.get('pays')||'').toUpperCase(), m=q.get('metier'), x=q.get('xp'), n=false;
      if((p==='CH'||p==='FR')&&p!==S.pays){ S.pays=p; S.h=p==='FR'?35:42; n=true; if(!job(S.metier)) S.metier='Comptable'; }
      if(m&&job(m)&&m!==S.metier){ S.metier=m; n=true; } if(x){ var pr=x==='b5'?'senior':(x==='b1'||x==='b2')?'debut':'confirme'; if(pr!==S.pr){ S.pr=pr; n=true; } }
      if(n){ S.comp=null; S.picks=null; S.piste=0; S.done={}; } if(m||p) history.replaceState(null,'',location.pathname); },
    pays:function(){ S.h=S.pays==='FR'?35:42; if(!job(S.metier)) S.metier='Comptable'; this.fresh(); },
    fresh:function(){ S.comp=null; S.picks=null; S.piste=0; S.done={}; msg=''; },
    act:{
      metier:function(_,v){ setJob('metier',v,function(j){ if(j.l!==S.metier){ S.metier=j.l; VUES.personnel.fresh(); } }); },
      pr:function(v){ if(v!==S.pr){ S.pr=v; S.picks=null; S.done={}; } }, h:function(_,v){ S.h=clamp(v,1,60); }, comp0:function(){ S.comp=null; },
      pick:function(id){ var i=S.picks.indexOf(id); if(i>=0) S.picks.splice(i,1); else { S.picks.push(id); if(S.picks.length>3) S.picks.shift(); } msg=''; },
      ca:function(id,v){ S.comp=S.comp||{}; var c=niveau(id); S.comp[id]=[+v,Math.max(+v,c[1])]; }, cb:function(id,v){ S.comp=S.comp||{}; var c=niveau(id); S.comp[id]=[Math.min(+v,c[0]),+v]; },
      piste:function(_,v){ S.piste=+v; }, done:function(k){ if(S.done[k]) delete S.done[k]; else S.done[k]=1; },
      copy:function(){ var t=document.getElementById('entretien').textContent; (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){ msg='Texte copié.'; draw(); },function(){ msg='Copie impossible : sélectionnez le texte à la main.'; draw(); }); }
    },
    html:function(){
      var j=job(S.metier), o=occ(j), rk=T.rank(j,S.pr), sh=share(j), fh=sh==null?null:S.h*sh/100;
      if(!S.picks) S.picks=[rk[0].id];
      var picks=S.picks.map(function(id){ return rk.find(function(r){ return r.id===id; }); });
      var shown=rk.slice(0,6); picks.forEach(function(p){ if(shown.indexOf(p)<0) shown.push(p); });
      var plan=[['30 jours',function(r){ return r.p; }],['60 jours',function(r){ return 'Se former : '+r.s.charAt(0).toLowerCase()+r.s.slice(1)+'.'; }],['90 jours',function(r){ return 'Négocier : '+r.o.charAt(0).toLowerCase()+r.o.slice(1); }]];
      var nb1=picks.length*3, dn=picks.reduce(function(t,p){ return t+[0,1,2].filter(function(i){ return S.done[p.id+i]; }).length; },0);
      var piste=j.r[S.piste];
      var z=window.TJRep?TJRep.sit(S.pays,j.l):null;
      var e='Objet : préparer l’évolution de mon poste\n\nMon métier : '+j.l+(z&&z.secteur&&z.secteur!=='Autre secteur'?' (secteur : '+z.secteur+')':'')+'.\n'+(z&&z.taches.length?'Mes tâches principales :\n'+z.taches.map(function(t){ return '· '+t; }).join('\n')+'\n\n':'')+(fh==null?'':'Avec une hypothèse de '+fr(sh)+' % de temps gagné, l’IA pourrait me libérer environ '+dur(fh)+' par semaine.\n')+
        (picks.length?'\nJe propose d’en consacrer une partie à :\n'+picks.map(function(p){ return '· '+p.n+'. Premier pas : '+p.p.charAt(0).toLowerCase()+p.p.slice(1); }).join('\n')+
        '\n\nPour y arriver, j’aurais besoin de :\n'+picks.map(function(p){ return '· '+p.o.replace(/\.$/,'')+' ; formation : '+p.s.charAt(0).toLowerCase()+p.s.slice(1)+'.'; }).join('\n'):'')+
        '\n\nCe rôle devrait figurer dans mon descriptif de poste et être pris en compte dans mon évaluation. Je propose un point dans trois mois pour mesurer ce qui a changé.';
      return head(PRINT+RESET,'Mon tableau de bord','L’IA peut vous rendre du temps. La vraie question est ce que vous en ferez : ce tableau de bord part de votre métier et vous aide à choisir de nouvelles responsabilités.')+
      '<section class="tb-card ch-reg"><div class="tb-ctl"><div class="tb-f"><span>Pays</span>'+seg('Pays','pays',[['CH','Suisse'],['FR','France']],S.pays)+'<span class="print-only">'+(S.pays==='CH'?'Suisse':'France')+'</span></div><div class="tb-f grow"><label for="metier">Métier</label>'+txt('metier','metier',S.metier,'Métier','list="tb-metiers" autocomplete="off"')+'</div><div class="tb-f"><span>Expérience</span>'+seg('Expérience','pr',PROFILS,S.pr)+'<span class="print-only">'+PROFILS.find(function(p){ return p[0]===S.pr; })[1]+'</span></div><label class="tb-f">Heures par semaine'+nb('h','h',S.h,1,60,'Heures de travail par semaine')+'</label></div></section>'+
      kpis([['Exposition selon les études',expo(j),'tendance : '+OUT[j.t].toLowerCase()],['Réalisable par l’IA actuelle',o?o.w[0]+' %':'n.d.','du travail de ce métier'],['Avec une IA plus fiable',o?o.w[1]+' %':'n.d.','du travail de ce métier'],['Temps que je peux récupérer',fh==null?'n.d.':dur(fh),fh==null?'métier sans équivalent dans l’étude':'par semaine, soit '+fr(46*5*sh/100,0)+' jours par an']])+
      competences(rk.slice(0,8).concat(picks.filter(function(p){ return rk.indexOf(p)>7; })))+
      '<div class="tb-2"><section class="tb-card"><div class="tb-hd"><h2>À quoi servira le temps libéré ?</h2><p>Répartissez-le vous-même. Ce que vous ne décidez pas, quelqu’un d’autre le décidera.</p></div>'+hypo()+split(fh,dur)+'</section>'+
      '<section class="tb-card"><div class="tb-hd"><h2>Ce que je délègue, ce que je garde</h2></div>'+(o?
        '<h3>À confier en partie à l’IA</h3>'+(o.a.length?'<ul class="tb-list" style="--ac:var(--tb-now)">'+o.a.map(function(t){ return '<li>'+esc(t)+'</li>'; }).join('')+'</ul>':'<p>Aucune tâche de ce métier n’est classée réalisable par l’IA actuelle.</p>')+
        '<h3>À garder et à approfondir</h3>'+(o.h.length?'<ul class="tb-list" style="--ac:var(--tb-c4)">'+o.h.map(function(t){ return '<li>'+esc(t)+'</li>'; }).join('')+'</ul>':'<p>Aucune tâche centrale n’échappe à une IA plus fiable : votre valeur se joue sur le contrôle et la responsabilité.</p>')+
        '<p class="tb-note">Tâches O*NET (États-Unis), traduites par une IA et non relues.</p>':'<p>Le détail par tâche n’est pas disponible pour ce métier, faute d’équivalent dans l’étude. Les responsabilités ci-dessous restent valables.</p>')+
        '<p class="no-print"><a href="'+esc(fiche(j.l,S.pays,S.pr))+'">Voir la fiche métier complète</a></p></section></div>'+
      '<section class="tb-card"><div class="tb-hd"><h2>Les responsabilités que je pourrais prendre</h2><p>Classées selon votre métier et votre expérience. Choisissez-en jusqu’à trois : votre plan et votre texte d’entretien s’adaptent.</p></div><div class="tb-3 l">'+
        shown.map(function(r){ var on=S.picks.indexOf(r.id)>=0; return '<article class="tb-r'+(on?' on':'')+'"><h3>'+r.n+'</h3><p>'+r.q+'</p><p class="w">'+r.why+'</p><dl><div><dt>Compétence à développer</dt><dd>'+r.s+'</dd></div></dl><button type="button" class="tb-btn s'+(on?' p':'')+'" data-a="pick:'+r.id+'" aria-pressed="'+on+'" aria-label="'+(on?'Retirer':'Choisir')+' : '+esc(r.n)+'">'+(on?'✓ Choisie':'Choisir')+'</button></article>'; }).join('')+'</div></section>'+
      '<div class="tb-2"><section class="tb-card ch-plan"><div class="tb-hd"><h2>Mon plan à 90 jours</h2><p>'+(picks.length?dn+' sur '+nb1+' étapes faites':'Choisissez au moins une responsabilité pour construire votre plan.')+'</p></div>'+
        (picks.length?plan.map(function(d,i){ return '<h3>'+d[0]+'</h3>'+picks.map(function(p){ var k=p.id+i; return '<label class="tb-chk"><input type="checkbox" id="k-'+k+'" data-c="done:'+k+'"'+(S.done[k]?' checked':'')+'><span><strong>'+p.n+'</strong>'+d[1](p)+'<span class="print-only tb-note">'+(S.done[k]?'Fait':'À faire')+'</span></span></label>'; }).join(''); }).join(''):'')+
        (j.r.length?'<h3>Et si le rôle devient un métier</h3><div class="tb-f"><label for="piste">Piste de réinvention de l’observatoire</label>'+sel('piste','piste',S.piste,j.r.map(function(r,i){ return [i,r]; }),'Piste de réinvention')+'</div>':'')+'</section>'+
      '<section class="tb-card"><div class="tb-hd"><h2>Préparer l’entretien avec mon employeur</h2><p>Un texte à adapter avec vos mots.</p></div><div class="tb-txt" id="entretien">'+esc(e+(piste?'\n\nÀ plus long terme, je vise un rôle de type « '+piste+' ».':''))+'</div><div class="tb-acts no-print"><button type="button" class="tb-btn" data-a="copy">Copier le texte</button><span role="status" class="tb-note">'+esc(msg)+'</span></div></section></div>'+
      '<p class="tb-note">Vos choix sont enregistrés dans ce navigateur uniquement. Rien n’est envoyé à l’observatoire ni à votre employeur.</p>'+sources();
    }
  };
  /* ───────── Équipe ───────── */
  var TEAM={ CH:[['A. B.','Chef de projet communication','confirme','referent',2,1],['C. D.','Rédacteur web','debut','qualite',0,1],['E. F.','Graphiste','confirme','projet',1,0],['G. H.','Community manager','debut','qualite',2,1],['I. J.','Attaché de presse','confirme','relation',2,0],['K. L.','Responsable marketing digital','confirme','donnees',2,0],['M. N.','Traducteur','senior','tutorat',0,1],['O. P.','Monteur·euse vidéo / motion designer','debut','',0,0]],
    FR:[['A. B.','Comptable','confirme','qualite',2,1],['C. D.','Comptable','debut','referent',1,0],['E. F.','Contrôleur de gestion','confirme','donnees',2,0],['G. H.','Gestionnaire paie & administration RH','confirme','processus',1,1],['I. J.','Juriste droit social','senior','tutorat',2,0],['K. L.','Comptable','senior','',0,0]] };
  function team(p){ return TEAM[p].map(function(m){ return { n:m[0], l:m[1], pr:m[2], r:m[3], p:m[4], o:!!m[5] }; }); }
  VUES.equipe={
    init:function(){ return { pays:'CH', h:42, hyp:'prudent', perso:5, al:{r:40,c:20,f:20,s:0}, m:team('CH') }; },
    pays:function(){ S.h=S.pays==='FR'?35:42; S.m=team(S.pays); },
    act:{
      mn:function(i,v){ S.m[i].n=v.slice(0,24)||'Membre '+(+i+1); }, ml:function(i,v){ setJob('ml'+i,v,function(j){ if(S.m[i].l!==j.l){ S.m[i].l=j.l; S.m[i].r=''; S.m[i].p=0; S.m[i].o=false; } }); },
      mp:function(i,v){ S.m[i].pr=v; }, mr:function(i,v){ S.m[i].r=v; }, mv:function(i,v){ S.m[i].p=+v; }, mo:function(i){ S.m[i].o=!S.m[i].o; },
      del:function(i){ S.m.splice(i,1); err={}; }, add:function(){ S.m.push({ n:'Membre '+(S.m.length+1), l:D[S.pays].some(function(x){ return x.l==='Comptable'; })?'Comptable':D[S.pays][0].l, pr:'confirme', r:'', p:0, o:false }); },
      h:function(_,v){ S.h=clamp(v,1,60); }
    },
    html:function(){
      var M=S.m.map(function(m){ var j=job(m.l), s=share(j); return { m:m, j:j, o:occ(j), h:s==null?null:S.h*s/100, rk:T.rank(j,m.pr) }; });
      var tot=M.reduce(function(t,x){ return t+(x.h||0); },0), nr=M.filter(function(x){ return x.m.r; }).length, now=M.filter(function(x){ return horizon(x.j)==='now'; }).length;
      var cov=T.order.map(function(id){ return { r:T.all[id], who:M.filter(function(x){ return x.m.r===id; }), adv:M.filter(function(x){ return x.rk.slice(0,4).some(function(r){ return r.id===id; }); }) }; })
        .filter(function(c){ return c.who.length||c.adv.length; }).sort(function(a,b){ return (b.adv.length+b.who.length)-(a.adv.length+a.who.length); });
      var gap=cov.filter(function(c){ return !c.who.length&&c.adv.length*2>=M.length; });
      var ouv=M.filter(function(x){ return x.m.o&&x.j.r[x.m.p]; });
      return head(PRINT+RESET,'Tableau de bord Équipe','Qui fait quoi quand l’IA prend une partie des tâches ? Répartissez les nouvelles responsabilités, repérez celles que personne ne porte et préparez la formation.')+
      '<p class="tb-ban"><strong>Démonstration.</strong> L’équipe affichée est fictive et modifiable. Utilisez des initiales : ce tableau sert à préparer une discussion avec chaque personne, pas à la noter. Vos saisies restent dans cet onglet et s’effacent à sa fermeture.</p>'+
      '<section class="tb-card ch-reg no-print"><div class="tb-ctl"><div class="tb-f"><span>Pays</span>'+seg('Pays','pays',[['CH','Suisse'],['FR','France']],S.pays)+'</div><label class="tb-f">Heures par semaine'+nb('h','h',S.h,1,60,'Heures de travail par semaine')+'</label></div></section>'+
      kpis([['Membres',M.length,pl(now,'métier')+' où agir maintenant'],['Temps libéré par semaine',dur(tot),'pour toute l’équipe, sous hypothèse'],['Responsabilité choisie',nr+' sur '+M.length,nr<M.length?'à compléter en entretien':'chaque membre a un rôle'],['Rôles sans titulaire',gap.length,gap.length?gap.map(function(g){ return g.r.n; })[0]:'aucun manque repéré']])+
      '<section class="tb-card"><div class="tb-hd"><h2>La trajectoire de chaque membre</h2><p>La liste des responsabilités commence par celles qui conviennent le mieux au métier et à l’expérience.</p></div>'+LEG+'<div class="tb-tw"><table class="tb-stack"><thead><tr><th scope="col">Membre</th><th scope="col">Métier</th><th scope="col">Expérience</th><th scope="col">Travail réalisable par l’IA</th><th scope="col">Temps libéré</th><th scope="col">Nouvelle responsabilité</th><th scope="col"><span class="no-print">Retirer</span></th></tr></thead><tbody>'+
        M.map(function(x,i){ return '<tr><td style="width:100px" data-l="Membre">'+txt('mn'+i,'mn:'+i,x.m.n,'Initiales du membre '+(i+1))+'</td><td data-l="Métier" class="full" style="min-width:190px">'+txt('ml'+i,'ml:'+i,x.m.l,'Métier de '+x.m.n,'list="tb-metiers" autocomplete="off"')+'<span class="tb-note">exposition '+expo(x.j)+'</span></td><td data-l="Expérience" style="min-width:140px">'+sel('mp'+i,'mp:'+i,x.m.pr,PROFILS,'Expérience de '+x.m.n)+'</td><td data-l="Travail réalisable par l’IA">'+meter(x.o,x.m.n)+'<span class="num">'+(x.o?x.o.w[0]+' %, puis '+x.o.w[1]+' %':'n.d.')+'</span></td><td class="num" data-l="Temps libéré">'+(x.h==null?'n.d.':dur(x.h))+'</td><td data-l="Nouvelle responsabilité" class="full" style="min-width:220px">'+sel('mr'+i,'mr:'+i,x.m.r,respOpts(x.j,x.m.pr),'Nouvelle responsabilité de '+x.m.n)+'</td><td>'+(M.length>1?'<button type="button" class="tb-x" data-a="del:'+i+'" aria-label="Retirer '+esc(x.m.n)+'">Retirer</button>':'')+'</td></tr>'; }).join('')+'</tbody></table></div>'+(M.length<20?'<div class="no-print"><button type="button" class="tb-btn s" data-a="add">Ajouter un membre</button></div>':'')+'</section>'+
      '<div class="tb-2"><section class="tb-card"><div class="tb-hd"><h2>Les responsabilités à couvrir</h2><p>'+(gap.length?pl(gap.length,'rôle')+' '+(gap.length>1?'conviennent':'convient')+' à au moins la moitié de l’équipe, sans titulaire.':'Les rôles les plus attendus ont un titulaire.')+'</p></div><div>'+
        cov.map(function(c){ var g=gap.indexOf(c)>=0; return '<div class="tb-cov"><span><strong style="color:var(--tb-ink)">'+c.r.n+'</strong><br><span class="tb-note">'+(c.adv.length?'conseillé pour '+pl(c.adv.length,'membre'):'choix de l’équipe')+'</span></span><span>'+(c.who.length?c.who.map(function(x){ return '<span class="tb-chip ok">'+esc(x.m.n)+'</span>'; }).join(''):'<span class="tb-chip'+(g?' now':'')+'">'+(g?'Sans titulaire':'Personne pour l’instant')+'</span>')+'</span></div>'; }).join('')+'</div></section>'+
      '<section class="tb-card"><div class="tb-hd"><h2>L’usage du temps libéré</h2><p>À décider avec l’équipe, avant l’arrivée des outils.</p></div>'+hypo()+split(tot,dur)+'</section></div>'+
      '<div class="tb-2"><section class="tb-card"><div class="tb-hd"><h2>Les formations à prévoir</h2><p>Déduites des responsabilités choisies.</p></div>'+(nr?'<div>'+cov.filter(function(c){ return c.who.length; }).sort(function(a,b){ return b.who.length-a.who.length; }).map(function(c){ return '<div class="tb-cov"><span><strong style="color:var(--tb-ink)">'+c.r.s+'</strong><br><span class="tb-note">Premier pas : '+c.r.p.charAt(0).toLowerCase()+c.r.p.slice(1)+'</span></span><span>'+c.who.map(function(x){ return '<span class="tb-chip">'+esc(x.m.n)+'</span>'; }).join('')+'</span></div>'; }).join('')+'</div>':'<p>Choisissez au moins une responsabilité pour voir les formations.</p>')+'</section>'+
      '<section class="tb-card"><div class="tb-hd"><h2>Les passerelles vers d’autres postes</h2><p>'+(ouv.length?pl(ouv.length,'membre')+' avec un poste ouvert en interne sur sa piste.':'Aucun poste ouvert signalé en interne.')+'</p></div><div>'+
        M.map(function(x,i){ return x.j.r.length?'<div class="tb-cov"><span><span class="tb-note">'+esc(x.m.n)+'</span>'+sel('mv'+i,'mv:'+i,x.m.p,x.j.r.map(function(r,k){ return [k,r]; }),'Piste de '+x.m.n)+'</span><label class="tb-chk" style="font-size:14px;padding-top:28px"><input type="checkbox" id="mo'+i+'" data-c="mo:'+i+'"'+(x.m.o?' checked':'')+'><span><span class="no-print">Poste ouvert en interne</span><span class="print-only">'+(x.m.o?'Poste ouvert en interne':'Pas de poste ouvert signalé')+'</span></span></label></div>':''; }).join('')+'</div></section></div>'+
      '<section class="tb-card ch-plan"><div class="tb-hd"><h2>Animer la discussion en une heure</h2></div><ol class="tb-steps"><li><b>Ce que l’IA fait déjà ici</b>Chacun cite une tâche allégée et une erreur constatée.</li><li><b>Ce que l’on veut garder</b>Les tâches où le savoir-faire compte, y compris pour former les débutants.</li><li><b>Ce que l’on pourrait enfin faire</b>Un rôle, un service ou un projet remis faute de temps.</li><li><b>Qui prend quoi</b>Un titulaire par rôle, du temps prévu au planning, un point dans trois mois.</li></ol></section>'+
      sources()+contact('Un projet pour votre équipe ?','La formule Équipe ouvre bientôt : un espace par membre, des rôles suivis dans le temps, à partir de 79 CHF ou EUR par mois pour 10 personnes.');
    }
  };
  /* ───────── Organisation ───────── */
  var ORG={ FR:[['Relation client','Chargé de clientèle / téléconseiller',260,'complexe','relation',1,12],['Achats et logistique','Logisticien',140,'securite','processus',0,0],['Commercial','Commercial B2B',120,'relation','projet',2,0],['Systèmes d’information','Développeur logiciel',45,'qualite','regles',0,0],['Finance','Comptable',38,'qualite','complexe',2,3],['Achats et logistique','Responsable achats / acheteur',18,'donnees','relation',2,0],['Ressources humaines','Gestionnaire paie & administration RH',16,'processus','regles',1,2],['Finance','Contrôleur de gestion',14,'donnees','qualite',2,0],['Systèmes d’information','Data engineer / ingénieur données',12,'regles','qualite',0,0],['Communication','Chargé de communication / responsable com interne',11,'relation','qualite',1,1],['Commercial','Directeur commercial / responsable des ventes',9,'donnees','relation',0,0],['Ressources humaines','Juriste droit social',4,'regles','complexe',2,0]],
    CH:[['Communication','Chef de projet communication',12,'referent','relation',2,1],['Communication','Rédacteur web',8,'qualite','complexe',0,2],['Communication','Traducteur',14,'qualite','tutorat',0,2],['Finance','Comptable',30,'qualite','regles',2,3],['Marketing','Responsable marketing digital',6,'donnees','projet',2,0],['Logistique','Logisticien',60,'processus','securite',0,0]] };
  function org(p){ return ORG[p].filter(function(x){ return job(x[1],p); }).map(function(x){ return { d:x[0], l:x[1], e:x[2], r:x[3], r2:x[4], p:x[5], v:x[6] }; }); }
  VUES.organisation={
    init:function(){ return { pays:'FR', hyp:'prudent', perso:5, al:{r:35,c:20,f:25,s:0}, j:org('FR') }; },
    pays:function(){ S.j=org(S.pays); },
    calc:function(){
      var J=S.j.map(function(x,i){ var j=job(x.l), s=share(j); return { i:i, x:x, j:j, o:occ(j), hz:horizon(j), etp:s==null?null:x.e*s/100 }; }), dirs=[];
      J.forEach(function(a){ var d=dirs.find(function(z){ return z.n===a.x.d; }); if(!d){ d={ n:a.x.d, jobs:[] }; dirs.push(d); } d.jobs.push(a); });
      function w(L,f){ var n=0,t=0; L.forEach(function(a){ var v=f(a); if(v!=null){ n+=a.x.e; t+=v*a.x.e; } }); return n?t/n:null; }
      function stats(L){ var n=w(L,function(a){ return a.o?a.o.w[0]:null; }), x=w(L,function(a){ return a.o?a.o.w[1]:null; }); return { e:L.reduce(function(t,a){ return t+a.x.e; },0), ex:w(L,function(a){ return a.j.e?(a.j.e[0]+a.j.e[1])/2:null; }), o:n==null?null:{ w:[Math.round(n),Math.round(x)] }, etp:L.reduce(function(t,a){ return t+(a.etp||0); },0), now:L.filter(function(a){ return a.hz==='now'; }).reduce(function(t,a){ return t+a.x.e; },0) }; }
      dirs.forEach(function(d){ d.s=stats(d.jobs); }); dirs.sort(function(a,b){ return b.s.now-a.s.now||b.s.e-a.s.e; });
      var sk=T.order.map(function(id){ var L=J.filter(function(a){ return a.x.r===id||a.x.r2===id; }), n=function(h){ return L.filter(function(a){ return a.hz===h; }).reduce(function(t,a){ return t+a.x.e; },0); }; return { r:T.all[id], L:L, now:n('now'), prep:n('prep'), rest:n('suivre')+n('nd') }; }).filter(function(k){ return k.L.length; }).sort(function(a,b){ return b.now-a.now||b.prep-a.prep||b.rest-a.rest; });
      return { J:J, dirs:dirs, all:stats(J), sk:sk };
    },
    act:{
      jd:function(i,v){ S.j[i].d=v.slice(0,40)||'Direction'; }, jl:function(i,v){ setJob('jl'+i,v,function(j){ if(S.j[i].l!==j.l){ var k=T.rank(j,'confirme'); S.j[i].l=j.l; S.j[i].r=k[0].id; S.j[i].r2=k[1].id; S.j[i].p=0; S.j[i].v=0; } }); },
      je:function(i,v){ S.j[i].e=Math.round(clamp(v,1,99999)); }, jr:function(i,v){ S.j[i].r=v; }, js:function(i,v){ S.j[i].r2=v; }, jp:function(i,v){ S.j[i].p=+v; }, jv:function(i,v){ S.j[i].v=Math.round(clamp(v,0,999)); },
      del:function(i){ S.j.splice(i,1); err={}; }, add:function(){ var j=job('Comptable')||D[S.pays][0], k=T.rank(j,'confirme'); S.j.push({ d:S.j.length?S.j[S.j.length-1].d:'Direction', l:j.l, e:10, r:k[0].id, r2:k[1].id, p:0, v:0 }); },
      csv:function(){ var c=VUES.organisation.calc(), q=function(v){ v=String(v==null?'':v); if(/^[=+\-@]/.test(v)) v="'"+v; return '"'+v.replace(/"/g,'""')+'"'; };
        var L=[['Direction','Métier','Effectif','Exposition','IA actuelle, % du travail','IA plus fiable, % du travail','Horizon','ETP libérés (hypothèse '+fr(rate())+' %)','Responsabilité principale','Compétence à développer','Responsabilité complémentaire','Compétence à développer','Mobilité interne','Postes ouverts']];
        c.J.forEach(function(a){ var r=T.all[a.x.r], s=T.all[a.x.r2]; L.push([a.x.d,a.x.l,a.x.e,expo(a.j),a.o?a.o.w[0]:'n.d.',a.o?a.o.w[1]:'n.d.',HOR[a.hz][0],a.etp==null?'n.d.':fr(a.etp,2),r?r.n:'',r?r.s:'',s?s.n:'',s?s.s:'',a.j.r[a.x.p]||'',a.x.v]); });
        var u=URL.createObjectURL(new Blob(['\ufeff'+L.map(function(r){ return r.map(q).join(';'); }).join('\r\n')],{type:'text/csv;charset=utf-8'})), k=document.createElement('a'); k.href=u; k.download='Trajectoires-ia_organisation.csv'; k.click(); setTimeout(function(){ URL.revokeObjectURL(u); },1000); }
    },
    html:function(){
      var c=this.calc(), A=c.all, etp=function(v){ return fr(v)+' ETP'; }, mx=Math.max.apply(null,c.sk.map(function(k){ return k.now+k.prep+k.rest; }).concat([1])), mob=c.J.filter(function(a){ return a.j.r.length&&(a.hz==='now'||a.j.t==='C'); });
      var tt=c.J.reduce(function(t,a){ return t+a.x.v; },0), CH=S.pays==='CH';
      return head('<button type="button" class="tb-btn" data-a="csv">Exporter en CSV</button>'+PRINT+RESET,'Tableau de bord Organisation','Pour les RH : voir quels métiers bougent en premier, former avant que l’évolution ne s’impose et décider à quoi servira le temps libéré par l’IA.')+
      '<p class="tb-ban"><strong>Démonstration.</strong> L’entreprise, ses effectifs et ses postes ouverts sont fictifs et modifiables. Vos saisies restent dans cet onglet et s’effacent à sa fermeture.</p>'+
      '<section class="tb-card ch-reg no-print"><div class="tb-ctl"><div class="tb-f"><span>Pays</span>'+seg('Pays','pays',[['CH','Suisse'],['FR','France']],S.pays)+'</div></div><details><summary>Modifier les directions, les métiers et les effectifs</summary><div class="tb-tw"><table class="tb-stack"><thead><tr><th scope="col">Direction</th><th scope="col">Métier</th><th scope="col">Effectif</th><th scope="col">Retirer</th></tr></thead><tbody>'+
        S.j.map(function(x,i){ return '<tr><td data-l="Direction">'+txt('jd'+i,'jd:'+i,x.d,'Direction, ligne '+(i+1))+'</td><td data-l="Métier" style="min-width:220px">'+txt('jl'+i,'jl:'+i,x.l,'Métier, ligne '+(i+1),'list="tb-metiers" autocomplete="off"')+'</td><td data-l="Effectif">'+nb('je'+i,'je:'+i,x.e,1,99999,'Effectif, '+x.l)+'</td><td>'+(S.j.length>1?'<button type="button" class="tb-x" data-a="del:'+i+'" aria-label="Retirer '+esc(x.l)+'">Retirer</button>':'')+'</td></tr>'; }).join('')+'</tbody></table></div>'+(S.j.length<40?'<button type="button" class="tb-btn s" data-a="add">Ajouter un métier</button>':'')+'</details></section>'+
      kpis([['Effectif analysé',fr(A.e,0),pl(c.dirs.length,'direction')+', '+pl(S.j.length,'métier')],['Exposition pondérée',A.ex==null?'n.d.':fr(A.ex)+' / 10','milieu de fourchette, par effectif'],['Personnes où agir maintenant',fr(A.now,0),fr(A.now*100/A.e,0)+' % de l’effectif'],['Temps libéré',etp(A.etp),'sous hypothèse, à réaffecter']])+
      '<section class="tb-card"><div class="tb-hd"><h2>Anticiper : où le travail bouge en premier</h2><p>Part du travail réalisable par l’IA, pondérée par les effectifs. L’écart entre l’orange et le jaune montre ce qui pourrait suivre : c’est là que former tôt compte le plus.</p></div>'+LEG+'<div class="tb-rows">'+
        c.dirs.map(function(d){ return '<div class="tb-row"><div><strong>'+esc(d.n)+'</strong><br><span class="tb-note">'+pl(d.s.e,'personne')+(d.s.now?', dont '+fr(d.s.now,0)+' où agir maintenant':'')+'</span></div>'+meter(d.s.o,d.n)+'<span class="num">'+(d.s.o?d.s.o.w[0]+' %, puis '+d.s.o.w[1]+' %':'n.d.')+'</span></div>'; }).join('')+'</div>'+
        '<div class="tb-tw"><table class="tb-stack"><thead><tr><th scope="col">Métier</th><th scope="col">Horizon</th><th scope="col">IA actuelle, puis plus fiable</th><th scope="col">Responsabilité principale à confier</th><th scope="col">Responsabilité complémentaire</th></tr></thead><tbody>'+
        c.J.slice().sort(function(a,b){ var k=['now','prep','suivre','nd']; return k.indexOf(a.hz)-k.indexOf(b.hz)||b.x.e-a.x.e; }).map(function(a){ var i=a.i, opt=respOpts(a.j,'confirme'); return '<tr><td class="full"><strong>'+esc(a.x.l)+'</strong><br><span class="tb-note">'+esc(a.x.d)+', '+pl(a.x.e,'personne')+'</span></td><td data-l="Horizon">'+chip(a.hz)+'</td><td class="num" data-l="IA actuelle, puis plus fiable">'+(a.o?a.o.w[0]+' %, puis '+a.o.w[1]+' %':'n.d.')+'</td><td data-l="Responsabilité principale" class="full" style="min-width:220px">'+sel('jr'+i,'jr:'+i,a.x.r,opt,'Responsabilité principale, '+a.x.l)+'</td><td data-l="Responsabilité complémentaire" class="full" style="min-width:220px">'+sel('js'+i,'js:'+i,a.x.r2,opt,'Responsabilité complémentaire, '+a.x.l)+'</td></tr>'; }).join('')+'</tbody></table></div>'+
        '<p class="tb-note">Agir maintenant : au moins 20 % du travail réalisable par l’IA actuelle. Préparer : au moins 50 % avec une IA plus fiable. Suivre : en dessous de ces seuils. Seuils fixés par l’observatoire pour ordonner les priorités, sans date prévue.</p></section>'+
      '<div class="tb-2 wide"><section class="tb-card"><div class="tb-hd"><h2>Les compétences à développer</h2><p>Effectif des métiers concernés, selon les responsabilités choisies ci-dessus. Une personne peut relever de deux lignes.</p></div><div class="tb-leg"><span><i style="--ac:var(--tb-now)"></i>Métiers où agir maintenant</span><span><i style="--ac:var(--tb-next)"></i>Métiers à préparer</span><span><i style="--ac:var(--tb-c0)"></i>Métiers à suivre</span></div><div class="tb-rows">'+
        (c.sk.length?c.sk.map(function(k){ var t=k.now+k.prep+k.rest, seg3=[[k.now,'--tb-now'],[k.prep,'--tb-next'],[k.rest,'--tb-c0']]; return '<div class="tb-row"><div><strong>'+k.r.s+'</strong></div><div class="tb-split" style="height:16px;width:'+Math.max(2,t*100/mx)+'%" role="img" aria-label="'+esc(k.r.s+' : '+k.now+' personnes où agir maintenant, '+k.prep+' à préparer, '+k.rest+' à suivre')+'">'+seg3.filter(function(z){ return z[0]; }).map(function(z){ return '<i style="--ac:var('+z[1]+');flex:'+z[0]+' 1 0"></i>'; }).join('')+'</div><span class="num">'+pl(t,'personne')+'</span></div>'; }).join(''):'<p>Choisissez au moins une responsabilité ci-dessus.</p>')+'</div></section>'+
      '<section class="tb-card"><div class="tb-hd"><h2>À quoi servira le temps libéré ?</h2><p>Un choix de direction, à discuter avec les équipes.</p></div>'+hypo()+split(A.etp,etp)+'</section></div>'+
      '<section class="tb-card"><div class="tb-hd"><h2>Les mobilités internes à ouvrir avant de recruter</h2><p>Métiers où agir maintenant ou en contraction possible. '+(tt?fr(tt,0)+' postes ouverts signalés.':'Aucun poste ouvert signalé.')+'</p></div><div class="tb-tw"><table class="tb-stack"><thead><tr><th scope="col">Métier de départ</th><th scope="col">Effectif</th><th scope="col">Piste de l’observatoire</th><th scope="col">Postes ouverts</th></tr></thead><tbody>'+
        mob.map(function(a){ return '<tr><td class="full"><strong>'+esc(a.x.l)+'</strong><br><span class="tb-note">'+esc(a.x.d)+', '+OUT[a.j.t].toLowerCase()+'</span></td><td class="num" data-l="Effectif">'+fr(a.x.e,0)+'</td><td data-l="Piste de l’observatoire" class="full" style="min-width:260px">'+sel('jp'+a.i,'jp:'+a.i,a.x.p,a.j.r.map(function(r,k){ return [k,r]; }),'Piste pour '+a.x.l)+'</td><td data-l="Postes ouverts">'+nb('jv'+a.i,'jv:'+a.i,a.x.v,0,999,'Postes ouverts pour '+a.x.l)+'</td></tr>'; }).join('')+'</tbody></table></div></section>'+
      '<div class="tb-2"><section class="tb-card"><div class="tb-hd"><h2>Reconnaître les nouvelles responsabilités</h2><p>Sans ces quatre points, une responsabilité devient une charge de plus.</p></div><ul class="tb-list" style="--ac:var(--tb-c1)"><li><strong style="color:var(--tb-ink)">Du temps</strong> prévu au planning, retiré d’ailleurs.</li><li><strong style="color:var(--tb-ink)">Un mandat</strong> écrit dans le descriptif de poste.</li><li><strong style="color:var(--tb-ink)">Une formation</strong> avant la prise de rôle, pas après.</li><li><strong style="color:var(--tb-ink)">Une reconnaissance</strong> dans l’évaluation et, si le rôle s’installe, dans la classification et le salaire.</li></ul></section>'+
      '<section class="tb-card"><div class="tb-hd"><h2>Obligations et dialogue social</h2></div><ul class="tb-list">'+(CH?
        '<li><strong style="color:var(--tb-ink)">Loi sur la participation.</strong> Informer et associer les travailleurs quand l’organisation du travail touche à leur santé ou à leur sécurité, et selon la convention collective.</li><li><strong style="color:var(--tb-ink)">Protection des données.</strong> CO 328b et nLPD : ne traiter que les données utiles au contrat de travail.</li><li><strong style="color:var(--tb-ink)">AI Act.</strong> Pas d’application directe en Suisse, mais il concerne les entreprises dont les systèmes ou leurs résultats sont utilisés dans l’Union européenne.</li>'
        :'<li><strong style="color:var(--tb-ink)">Emplois et parcours professionnels (GEPP).</strong> Négociation obligatoire dans les entreprises d’au moins 300 salariés : ce tableau peut l’alimenter.</li><li><strong style="color:var(--tb-ink)">CSE.</strong> Consultation avant l’introduction de nouvelles technologies ou un changement important des conditions de travail.</li><li><strong style="color:var(--tb-ink)">AI Act.</strong> Les IA de recrutement et de gestion du personnel sont à haut risque. Obligations applicables à partir du 2 décembre 2027 (<a href="https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=fr" rel="noopener">règlement UE 2026/1744</a>).</li><li><strong style="color:var(--tb-ink)">RGPD.</strong> Analyse d’impact quand le traitement des données de salariés présente un risque élevé.</li>')+'</ul><p class="tb-note">Repères généraux, à vérifier avec un juriste.</p></section></div>'+
      '<section class="tb-card ch-plan"><div class="tb-hd"><h2>Feuille de route sur 12 mois</h2></div><ol class="tb-steps"><li><b>Mois 1 à 3</b>Vérifier la carte avec les managers. Mesurer le temps réellement gagné sur deux ou trois tâches. Ouvrir le dialogue social.</li><li><b>Mois 4 à 6</b>Lancer les premières formations'+(c.sk.length?', à commencer par : '+c.sk[0].r.s.charAt(0).toLowerCase()+c.sk[0].r.s.slice(1):'')+'. Tester de nouveaux rôles avec des volontaires.</li><li><b>Mois 7 à 9</b>Inscrire les rôles retenus dans les descriptifs de poste. Ouvrir les mobilités internes.</li><li><b>Mois 10 à 12</b>Comparer l’usage du temps prévu et réel. Étendre, corriger ou arrêter.</li></ol></section>'+
      sources('<li>Usage du temps : selon une enquête de 2026, 66 % des répondants reçoivent peu ou pas de consignes sur l’usage du temps gagné (<a href="https://www.bcg.com/publications/2026/ai-at-work-why-strategy-matters-more-than-tools" rel="noopener">BCG, AI at Work, 2026</a>). Enquête d’un cabinet de conseil, à lire avec prudence.</li>')+contact('Un diagnostic pour votre organisation ?','La formule Organisation ouvre bientôt : vos effectifs, votre plan de formation et un point trimestriel, dès 390 CHF ou EUR par mois.');
    }
  };

  /* démarrage */
  try{ S=JSON.parse(window[store].getItem(KEY)||'null'); }catch(e){}
  var V=VUES[vue];
  function valid(){ if(!S||!D[S.pays]||!S.al) return false; var L=vue==='personnel'?[S.metier]:(S.m||S.j||[]).map(function(x){ return x.l; }); return L.length&&L.every(function(l){ return job(l); }); }
  if(!valid()) S=V.init();
  if(V.query) V.query();
  function run(spec,val){ var k=spec.split(':'), f=V.act[k[0]]||ACT[k[0]]; if(f){ f(k[1],val); if(k[0]!=='csv'&&k[0]!=='print') draw(); } }
  host.addEventListener('click',function(e){ var t=e.target.closest('[data-a]'); if(t) run(t.getAttribute('data-a')); });
  host.addEventListener('change',function(e){ var t=e.target.closest('[data-c]'); if(t) run(t.getAttribute('data-c'),t.value); });
  host.addEventListener('input',function(e){ var t=e.target.closest('[data-i]'); if(t) run(t.getAttribute('data-i'),t.value); });
  draw();
})();
