/* Trajectoires·ia · sept exemples de tableaux de bord (personnes, équipes et organisations fictives).
   Scores, tâches, pistes et responsabilités : calculés à partir des données de l'observatoire.
   Niveaux de compétence, avancements, retours et activité : fictifs, écrits ci-dessous. */
(function(){
  var body, emb=document.getElementById('xp-embed'), host=emb||document.getElementById('tb'), D=window.TJ_METIERS, T=window.TJResp;
  var SH={ qualite:'Contrôle de l’IA', regles:'Règles d’usage', complexe:'Cas complexes', relation:'Relation, conseil', tutorat:'Tutorat', referent:'Référent IA', processus:'Processus', donnees:'Données', projet:'Projet', securite:'Équipements' };
  var XP={ debut:['moins de 5 ans d’expérience','b1'], confirme:['5 à 20 ans d’expérience','b3'], senior:['plus de 20 ans d’expérience','b5'] };
  var NIV=['aucun','débutant','notions','autonome','confirmé','expert'], ADM='Employé·e de commerce CFC · assistant·e administratif·ve';
  var USE=[['r','Responsabilités nouvelles','--tb-c1'],['c','Cœur du métier','--tb-c2'],['f','Formation','--tb-c3'],['s','Souffler','--tb-c4'],['n','Non décidé','--tb-c0']];
  var EX=[
    { k:'personnel', id:'infirmiere', nom:'Infirmière, Suisse', n:'Élise R.', p:'CH', l:'Infirmier', x:'confirme', eq:'Médecine interne, hôpital régional', sup:'Infirmière cheffe d’unité', piste:0, al:[45,25,20,10], fait:4,
      core:[['Soins techniques',4,4],['Évaluation clinique',4,5],['Coordination',3,4],['Documentation',3,3]], nv:[[3,5],[2,4],[1,3],[2,3]],
      fb:[['ND','Collègue de l’unité','Tes explications aux familles changent l’ambiance du service.'],['SK','Étudiante en stage','J’aimerais plus de temps avec toi au lit du patient.'],['PM','Infirmière cheffe','D’accord pour deux heures de tutorat par mois.']] },
    { k:'personnel', id:'developpeur', nom:'Développeur junior, Suisse', n:'Karim D.', p:'CH', l:'Développeur·euse logiciels · informaticien·ne', x:'debut', eq:'Applications internes, assurance', sup:'Responsable technique', piste:0, al:[35,20,35,0], fait:3,
      core:[['Programmation',3,4],['Tests',2,4],['Architecture',1,3],['Besoins métier',2,3]], nv:[[2,4],[1,3],[3,4],[1,3]],
      fb:[['LT','Développeuse senior','Bons réflexes de relecture. Explique plus souvent pourquoi tu refuses une proposition de l’IA.'],['GB','Cheffe de produit','Ta démonstration des outils a aidé toute l’équipe.']] },
    { k:'personnel', id:'comptable', nom:'Comptable senior, France', n:'Martine L.', p:'FR', l:'Comptable', x:'senior', eq:'Comptabilité générale, PME', sup:'Directrice financière', piste:0, al:[50,20,10,10], fait:5,
      core:[['Clôture annuelle',5,5],['Fiscalité',4,4],['Analyse',3,4],['Logiciels',2,4]], nv:[[3,5],[3,5],[2,4],[4,5]],
      fb:[['JC','Comptable junior','Refaire une clôture à la main avec vous m’a fait comprendre le contrôle.'],['AV','Directrice financière','Le registre des erreurs est utile, on le garde.']] },
    { k:'equipe', id:'soins', nom:'Unité de soins, Suisse', n:'Unité de soins', av:'US', p:'CH', sup:'Infirmière cheffe d’unité', al:[45,25,20,10], fait:2, vers:'Un rôle reconnu pour chacun',
      m:[['A. B.','Infirmier','senior','tutorat'],['C. D.','Infirmier','confirme','relation'],['E. F.','Infirmier','debut','referent'],['G. H.','Assistant·e en soins (ASSC) CFC','confirme','relation'],['I. J.','Secrétaire médical·e · assistant·e médical·e CFC','confirme','processus']],
      nv:{ relation:[3,5], tutorat:[1,3], donnees:[0,2], referent:[1,2], regles:[1,3], qualite:[1,4], processus:[0,2], projet:[0,1], complexe:[2,3] },
      fb:[['A. B.','Tutorat et transmission','Je peux former, si ces heures sont au planning.'],['I. J.','Amélioration des façons de travailler','Les courriers prêts à relire me libèrent la fin de matinée.']] },
    { k:'equipe', id:'administration', nom:'Service administratif, Suisse', n:'Service administratif', av:'SA', p:'CH', sup:'Responsable administrative', al:[40,20,25,0], fait:3, vers:'Un rôle reconnu pour chacun',
      m:[['A. B.','Assistante de direction BF · executive assistant','senior','tutorat'],['C. D.',ADM,'confirme','processus'],['E. F.',ADM,'debut','referent'],['G. H.','Comptable','confirme','qualite'],['I. J.','Logisticien','confirme','donnees']],
      nv:{ qualite:[1,5], regles:[0,3], complexe:[2,4], processus:[1,3], referent:[1,2], tutorat:[1,2], donnees:[1,3], relation:[3,4], projet:[0,2], securite:[1,1] },
      fb:[['C. D.','Amélioration des façons de travailler','Deux formulaires sur cinq ne servent plus à rien.'],['G. H.','Contrôle qualité des résultats de l’IA','Il me faut le droit de bloquer une facture mal lue.']] },
    { k:'organisation', id:'industrie', nom:'PME industrielle, Suisse', n:'PME industrielle', av:'PI', p:'CH', sup:'Responsable RH', al:[35,20,30,5], fait:3, vers:'Tous les métiers prioritaires formés',
      j:[['Production','Opérateur de production',80,'securite','qualite'],['Production','Opérateur CNC',40,'securite','processus'],['Logistique','Logisticien',16,'processus','donnees'],['Maintenance','Technicien maintenance',15,'tutorat','securite'],['Administration',ADM,14,'qualite','processus'],['Méthodes','Ingénieur process',10,'donnees','projet']],
      nv:{ securite:[20,70], qualite:[10,60], processus:[15,45], donnees:[20,50], tutorat:[25,60], projet:[10,30] },
      fb:[['CP','Cheffe de production','Former par demi-journées, jamais toute une ligne à la fois.'],['RT','Représentant du personnel','La supervision des machines doit apparaître dans la classification.']] },
    { k:'organisation', id:'banque', nom:'Banque et assurance, France', n:'Réseau de banque et d’assurance', av:'BA', p:'FR', sup:'Direction des ressources humaines', al:[40,20,20,5], fait:4, vers:'Tous les métiers prioritaires formés',
      j:[['Réseau','Conseiller bancaire',320,'relation','regles'],['Assurance','Conseiller en assurance-vie / courtier',90,'relation','complexe'],['Systèmes d’information','Développeur logiciel',40,'qualite','regles'],['Finance','Contrôleur de gestion',20,'donnees','qualite'],['Juridique','Juriste d\'entreprise',12,'regles','complexe']],
      nv:{ relation:[40,80], regles:[15,75], complexe:[20,60], qualite:[10,55], donnees:[30,50] },
      fb:[['DL','Directrice d’agence','Les conseillers veulent du temps client, pas un nouvel indicateur de volume.'],['CS','Élu au CSE','Nous demandons un bilan de l’usage du temps dans six mois.']] }
  ];
  var AID={ CH:[['Subventions fédérales (SEFRI)','Cours préparatoires aux examens fédéraux','https://www.sbfi.admin.ch/fps-financement'],['Orientation.ch','Métiers, titres et formations','https://www.orientation.ch'],['viamia','Bilan professionnel gratuit dès 40 ans','https://www.viamia.ch']],
    FR:[['Mon compte formation','CPF, bilan de compétences, VAE','https://www.moncompteformation.gouv.fr'],['Conseil en évolution professionnelle','Accompagnement gratuit et confidentiel','https://mon-cep.org'],['France VAE','Faire reconnaître son expérience','https://vae.gouv.fr']] };
  var cur=0, st;
  function reset(){ st={ w:'tout', r:'f', t:'a', p:0, tip:null }; } reset();
  function esc(v){ return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function fr(n){ return n.toLocaleString('fr-CH',{maximumFractionDigits:1}).replace('.',','); }
  function low(s){ return s.charAt(0).toLowerCase()+s.slice(1); }
  function job(p,l){ var j=D[p].find(function(x){ return x.l===l; }); if(!j) throw new Error('Métier absent : '+l); return j; }
  function occ(j){ return D.occ[j.o]; }
  function share(j){ return Math.min(3,occ(j).w[0]); }
  function dur(h){ var m=Math.round(h*12)*5, a=Math.floor(m/60), b=m%60; return a?a+' h'+(b?' '+(b<10?'0':'')+b:''):b+' min'; }
  function ini(n){ return n.replace(/[^A-ZÀ-Ý]/g,'').slice(0,2); }
  function expo(j){ return (j.e[0]===j.e[1]?fr(j.e[0]):fr(j.e[0])+' à '+fr(j.e[1]))+' / 10'; }
  function hz(j){ var w=occ(j).w; return w[0]>=20?'Agir maintenant':w[1]>=50?'Préparer':'Suivre'; }

  /* chaque exemple est ramené à la même forme : profil, temps, parcours, roue, formations, tâches, activité */
  function model(e){
    var m={ e:e, fb:e.fb }, h=e.p==='FR'?35:42, tasks=[], phase=['Dans les 30 jours','Dans les 60 jours','Dans les 90 jours'];
    if(e.k==='personnel'){
      var j=job(e.p,e.l), o=occ(j), rk=T.rank(j,e.x).slice(0,4), three=rk.slice(0,3);
      m.av=ini(e.n); m.sub=e.nom.split(',')[0]; m.dl=[['Expérience',XP[e.x][0]],['Équipe',e.eq],['Responsable',e.sup],['Exposition selon les études',expo(j)],['Travail réalisable par l’IA',o.w[0]+' % aujourd’hui, '+o.w[1]+' % à terme']];
      m.chips=['À garder et à approfondir',o.h]; m.tot=h*share(j)/100; m.u=dur; m.ut='par semaine';
      m.from=['Aujourd’hui',m.sub]; m.to=['Piste visée',j.r[e.piste]];
      m.wt='Mes compétences'; m.wedges=e.core.map(function(c){ return { g:'metier', n:c[0], a:c[1], b:c[2], full:c[0] }; }).concat(rk.map(function(r,i){ return { g:'resp', n:SH[r.id], a:e.nv[i][0], b:e.nv[i][1], full:r.s }; }));
      m.tabs=[['tout','Tout'],['metier','Métier'],['resp','Responsabilités']]; m.max=5; m.fmt=function(v){ return NIV[v]; }; m.ax=function(i){ return i; }; m.leg=['Niveau actuel','Niveau visé']; m.wn='Échelle de 1 (débutant) à 5 (expert). Auto-évaluation fictive.';
      [function(r){ return r.p; },function(r){ return 'Se former : '+low(r.s)+'.'; },function(r){ return 'Négocier : '+low(r.o); }].forEach(function(f,i){ three.forEach(function(r){ tasks.push([phase[i],r.n,f(r)]); }); });
      m.tr=three.map(function(r){ return [r.s,'Pour : '+low(r.n)]; });
      m.goals=[['Prendre une nouvelle responsabilité',three[0].n+' : '+low(three[0].q)],['Protéger le temps retrouvé',dur(m.tot*e.al[0]/100)+' par semaine, inscrites au planning.'],['Faire reconnaître le rôle','L’ajouter au descriptif de poste et à l’évaluation annuelle.']];
      m.act=[['Aujourd’hui','Compétence « '+low(three[1].s)+' » ajoutée au plan'],['Hier','Point avec : '+low(e.sup)],['Lundi','Répartition du temps libéré modifiée'],['Semaine passée','Piste visée choisie : '+j.r[e.piste]]];
      m.open='tableau-personnel.html?'+new URLSearchParams({pays:e.p,metier:e.l,xp:XP[e.x][1]}); m.ot='Ouvrir ce métier dans mon tableau';
    } else if(e.k==='equipe'){
      var M=e.m.map(function(x){ return { i:x[0], j:job(e.p,x[1]), l:x[1], x:x[2], r:T.all[x[3]], id:x[3] }; }), cnt=function(id){ return M.filter(function(x){ return T.rank(x.j,x.x).slice(0,4).some(function(r){ return r.id===id; }); }).length; };
      m.av=e.av; m.sub=M.length+' personnes'; m.dl=[['Responsable',e.sup],['Métiers où agir maintenant',M.filter(function(x){ return hz(x.j)==='Agir maintenant'; }).length+' sur '+M.length]];
      m.people=M.map(function(x){ return [x.i,x.l.split(' · ')[0],x.r.n]; }); m.tot=M.reduce(function(t,x){ return t+h*share(x.j)/100; },0); m.u=dur; m.ut='par semaine, pour l’équipe';
      m.from=['Aujourd’hui','Des usages dispersés']; m.to=['Objectif',e.vers];
      var ids=T.order.filter(function(id){ return e.nv[id]; }).sort(function(a,b){ return cnt(b)-cnt(a); }).slice(0,8);
      m.wt='Les compétences de l’équipe'; m.wedges=ids.map(function(id){ return { g:M.some(function(x){ return x.id===id; })?'port':'lib', n:SH[id], a:e.nv[id][0], b:e.nv[id][1], full:T.all[id].s }; });
      m.tabs=[['tout','Tout'],['port','Avec titulaire'],['lib','Sans titulaire']]; m.max=5; m.fmt=function(v){ return v+' sur 5'; }; m.ax=function(i){ return i; }; m.leg=['Personnes à l’aise aujourd’hui','Personnes visées']; m.wn='Nombre de personnes sur 5. Situation fictive.';
      [function(x){ return x.r.p; },function(x){ return 'Se former : '+low(x.r.s)+'.'; },function(x){ return 'Négocier : '+low(x.r.o); }].forEach(function(f,i){ M.forEach(function(x){ tasks.push([phase[i],x.i+' · '+x.r.n,f(x)]); }); });
      m.tr=M.reduce(function(a,x){ var y=a.find(function(z){ return z[0]===x.r.s; }); if(y) y[1]+=', '+x.i; else a.push([x.r.s,'Pour : '+x.i]); return a; },[]);
      m.goals=[['Un titulaire par rôle','Aucun rôle attendu par la moitié de l’équipe ne reste sans personne.'],['Protéger le temps retrouvé',dur(m.tot*e.al[0]/100)+' par semaine réservées aux nouveaux rôles.'],['Garder l’apprentissage','Les débutants pratiquent aussi sans l’IA les tâches de cœur.']];
      m.act=[['Aujourd’hui',M[2].i+' accepte le rôle : '+low(M[2].r.n)],['Hier','Une heure d’échange sur les tâches à garder'],['Lundi',M[0].i+' commence : '+low(M[0].r.p)],['Semaine passée','Usage du temps libéré décidé en équipe']];
      m.open='tableau-equipe.html'; m.ot='Ouvrir et modifier cet exemple'; m.save=['oia-tb-equipe',{ pays:e.p, h:h, hyp:'prudent', perso:5, al:{r:e.al[0],c:e.al[1],f:e.al[2],s:e.al[3]}, m:e.m.map(function(x){ return { n:x[0], l:x[1], pr:x[2], r:x[3], p:0, o:false }; }) }];
    } else {
      var J=e.j.map(function(x){ return { d:x[0], l:x[1], j:job(e.p,x[1]), n:x[2], r:T.all[x[3]], r2:T.all[x[4]], ids:[x[3],x[4]] }; }), tot=J.reduce(function(t,x){ return t+x.n; },0), now=J.filter(function(x){ return hz(x.j)==='Agir maintenant'; });
      J.sort(function(a,b){ var k=['Agir maintenant','Préparer','Suivre']; return k.indexOf(hz(a.j))-k.indexOf(hz(b.j))||b.n-a.n; });
      var need=function(id){ return J.filter(function(x){ return x.ids.indexOf(id)>=0; }).reduce(function(t,x){ return t+x.n; },0); };
      m.av=e.av; m.sub=fr(tot)+' personnes'; m.dl=[['Pilotage',e.sup],['Personnes où agir maintenant',now.reduce(function(t,x){ return t+x.n; },0)+' sur '+tot]];
      m.people=J.map(function(x){ return [String(x.n),x.l.split(' · ')[0],x.d+', '+low(hz(x.j))]; }); m.tot=J.reduce(function(t,x){ return t+x.n*share(x.j)/100; },0); m.u=function(v){ return fr(v)+' ETP'; }; m.ut='à réaffecter';
      m.from=['Aujourd’hui','Des essais isolés']; m.to=['Objectif à 12 mois',e.vers];
      m.wt='Les compétences à développer'; m.wedges=Object.keys(e.nv).sort(function(a,b){ return need(b)-need(a); }).map(function(id){ return { g:J.some(function(x){ return x.ids[0]===id; })?'prin':'comp', n:SH[id], a:e.nv[id][0], b:e.nv[id][1], full:T.all[id].s }; });
      m.tabs=[['tout','Tout'],['prin','Principales'],['comp','Complémentaires']]; m.max=100; m.fmt=function(v){ return v+' %'; }; m.ax=function(i){ return i*20+' %'; }; m.leg=['Part formée aujourd’hui','Part visée à 12 mois']; m.wn='Part des personnes concernées. Situation fictive.';
      phase=['Mois 1 à 3','Mois 4 à 6','Mois 7 à 12'];
      [function(x){ return 'Mesurer le temps gagné sur deux tâches avec des volontaires.'; },function(x){ return 'Former : '+low(x.r.s)+'.'; },function(x){ return 'Inscrire au descriptif de poste : '+low(x.r.n)+'.'; }].forEach(function(f,i){ J.slice(0,3).forEach(function(x){ tasks.push([phase[i],x.l.split(' · ')[0],f(x)]); }); });
      m.tr=m.wedges.slice(0,4).map(function(w){ var id=Object.keys(SH).find(function(k){ return SH[k]===w.n; }); return [w.full,need(id)+' personnes dans les métiers concernés']; });
      m.goals=[['Former avant l’urgence','Commencer par : '+low(J[0].l.split(' · ')[0])+', '+J[0].n+' personnes.'],['Décider de l’usage du temps',fr(m.tot*e.al[0]/100)+' ETP pour les responsabilités nouvelles.'],['Ouvrir la mobilité interne','Piste pour ce métier : '+J[0].j.r[0]+'.']];
      m.act=[['Aujourd’hui','Plan de formation présenté aux managers'],['Hier','Carte des métiers vérifiée : '+J[0].d],['Lundi','Échange avec les représentants du personnel'],['Semaine passée','Usage du temps libéré arbitré en direction']];
      m.open='tableau-organisation.html'; m.ot='Ouvrir et modifier cet exemple'; m.save=['oia-tb-organisation',{ pays:e.p, hyp:'prudent', perso:5, al:{r:e.al[0],c:e.al[1],f:e.al[2],s:e.al[3]}, j:e.j.map(function(x){ return { d:x[0], l:x[1], e:x[2], r:x[3], r2:x[4], p:0, v:0 }; }) }];
    }
    m.tasks=tasks.map(function(t,i){ return { ph:t[0], n:t[1], d:t[2], s:i<e.fait?'d':i<e.fait+2?'p':'a' }; });
    return m;
  }
  function stt(s){ return '<span class="xp-st '+s+'">'+({a:'À faire',p:'En cours',d:'Fait'})[s]+'</span>'; }
  function tabs(k,L,c,label){ return '<div class="xp-tabs" role="group" aria-label="'+esc(label)+'">'+L.map(function(t){ return '<button type="button" id="b-'+k+t[0]+'" data-k="'+k+'" data-v="'+t[0]+'" aria-pressed="'+(c===t[0])+'">'+t[1]+'</button>'; }).join('')+'</div>'; }
  /* roue : le rayon porte la valeur, la part visée est dessinée derrière la part actuelle */
  function wheel(m){
    var L=m.wedges.filter(function(w){ return st.w==='tout'||w.g===st.w; }), n=L.length, R=150, cx=300, cy=196, s='';
    if(!n) return '<p>Aucune compétence dans cette catégorie.</p>';
    function pt(a,r){ return [(cx+r*Math.sin(a)).toFixed(1),(cy-r*Math.cos(a)).toFixed(1)]; }
    function arc(a,b,v){ var r=R*v/m.max; if(r<=0) return ''; if(b-a>6.28) return 'M'+cx+' '+(cy-r)+'A'+r+' '+r+' 0 1 1 '+cx+' '+(cy+r)+'A'+r+' '+r+' 0 1 1 '+cx+' '+(cy-r)+'Z'; var p=pt(a,r), q=pt(b,r); return 'M'+cx+' '+cy+'L'+p+'A'+r+' '+r+' 0 '+(b-a>Math.PI?1:0)+' 1 '+q+'Z'; }
    s+=[1,2,3,4,5].map(function(i){ return '<circle class="xp-ring'+(i===5?' o':'')+'" cx="'+cx+'" cy="'+cy+'" r="'+R*i/5+'"/>'; }).join('');
    s+=L.map(function(w,i){ var a=i*2*Math.PI/n, b=(i+1)*2*Math.PI/n, c=(a+b)/2, l=pt(c,R+16), sx=Math.sin(c), an=Math.abs(sx)<.2?'middle':sx>0?'start':'end', y=+l[1]-Math.cos(c)*6;
      var t=w.full+' : '+m.fmt(w.a)+' aujourd’hui, '+m.fmt(w.b)+' visé';
      return '<g class="xp-w" id="w'+i+'" tabindex="0" role="img" aria-label="'+esc(t)+'" data-tip="'+esc(t)+'"><path class="t" d="'+arc(a,b,w.b)+'"/><path class="n" d="'+arc(a,b,w.a)+'"/><path class="hit" d="'+arc(a,b,m.max)+'"/><text x="'+l[0]+'" y="'+y.toFixed(1)+'" text-anchor="'+an+'"><tspan x="'+l[0]+'">'+esc(w.n)+'</tspan><tspan class="v" x="'+l[0]+'" dy="16">'+w.a+' → '+w.b+(m.max===100?' %':'')+'</tspan></text><text class="num" x="'+pt(c,R+20)[0]+'" y="'+(+pt(c,R+20)[1]+8)+'" text-anchor="middle" aria-hidden="true">'+(i+1)+'</text></g>'; }).join('');
    s+=[1,2,3,4,5].map(function(i){ return '<text class="xp-ax" x="'+cx+'" y="'+(cy-R*i/5+12)+'" text-anchor="middle">'+m.ax(i)+'</text>'; }).join('');
    return '<div class="xp-wheel"><svg viewBox="0 0 600 396" role="group" aria-label="'+esc(m.wt)+'">'+s+'</svg></div><ol class="xp-wl">'+L.map(function(w){ return '<li><span>'+esc(w.n)+'</span><b>'+w.a+' → '+w.b+(m.max===100?' %':'')+'</b></li>'; }).join('')+'</ol>';
  }
  /* vignettes : images de chaque exemple, produites par tools/vignettes_tableaux.mjs */
  function shell(){
    var KN={ personnel:'Personnel', equipe:'Équipe', organisation:'Organisation' };
    host.innerHTML=(emb?'':'<div class="tb-head"><div><h1>Exemples de tableaux de bord</h1><p class="tb-lead">Sept situations pour voir ce que donne un tableau rempli : une personne, une équipe ou une organisation, avec ses compétences, son plan et l’usage du temps libéré par l’IA.</p></div></div>')+
      '<div class="no-print"><p class="tb-note" style="margin-bottom:8px">Sept exemples fictifs. Choisissez une vignette pour l’ouvrir.</p><div class="xp-th'+(emb?' strip':'')+'" role="group" aria-label="Choisir un exemple">'+EX.map(function(x,i){ return '<button type="button" id="x-'+x.id+'" data-k="ex" data-v="'+i+'"><span class="im"><img class="l" src="vignettes/'+x.id+'.webp" width="640" height="480" alt="" loading="lazy"><img class="k" src="vignettes/'+x.id+'-sombre.webp" width="640" height="480" alt="" loading="lazy"></span><span class="tb-note">'+KN[x.k]+'</span><strong>'+x.nom+'</strong></button>'; }).join('')+'</div></div><div id="xp-body"></div>';
    body=document.getElementById('xp-body');
  }
  function show(){ var r=matchMedia('(prefers-reduced-motion: reduce)').matches; body.querySelector('.xp-app').scrollIntoView({ behavior:r?'auto':'smooth', block:'start' }); }
  /* illustrations low poly du ou des métiers de l'exemple */
  function gens(e){ return (e.k==='personnel'?[e.l]:(e.m||e.j).map(function(x){ return x[1]; })).map(function(l){ var j=D[e.p].find(function(x){ return x.l===l; }), o=j&&j.o?D.occ[j.o]:null; return { l:l, d:j?j.d:'', ia:o?o.w[0]:null, plus:o?o.w[1]:null }; }); }
  function portrait(e){ return window.TJCharte?gens(e).slice(0,e.k==='personnel'?1:3).map(function(x,i){ return '<img src="'+TJCharte.portrait(x,e.k==='personnel'?null:i)+'" alt="" width="600" height="680">'; }).join(''):''; }
  function draw(){
    var a=document.activeElement&&document.activeElement.id, e=EX[cur], m=model(e), al=e.al.concat([100-e.al.reduce(function(x,y){ return x+y; },0)]);
    var L=st.t==='a'?m.tasks:m.goals.map(function(g){ return { ph:'Objectifs', n:g[0], d:g[1] }; }), P=Math.ceil(L.length/3), pg=L.slice(st.p*3,st.p*3+3), dn=m.tasks.filter(function(t){ return t.s==='d'; }).length, ph='';
    body.innerHTML='<div class="xp-app"><div class="xp-col"><section class="xp-s"><div class="xp-who"><span class="xp-pt" aria-hidden="true">'+portrait(e)+'</span><div><h2>'+esc(e.n)+'</h2><span class="tb-note">'+esc(m.sub)+'</span></div></div><dl class="xp-dl">'+m.dl.map(function(d){ return '<div><dt>'+d[0]+'</dt><dd>'+esc(d[1])+'</dd></div>'; }).join('')+(m.chips&&m.chips[1].length?'<div><dt>'+m.chips[0]+'</dt><dd style="font-weight:400">'+m.chips[1].map(function(c){ return '<span class="tb-chip">'+esc(c)+'</span>'; }).join('')+'</dd></div>':'')+'</dl></section>'+
      (m.people?'<section class="xp-s ppl"><div class="xp-h"><h2>'+(e.k==='equipe'?'Les membres':'Les métiers')+'</h2></div>'+m.people.map(function(p){ return '<div class="xp-fb"><span class="xp-av">'+esc(p[0].replace(/[. ]/g,''))+'</span><div><strong>'+esc(p[1])+'</strong><br><span class="tb-note">'+esc(p[2])+'</span></div></div>'; }).join('')+'</section>':'')+
      '<section class="xp-s"><div class="xp-h"><h2>Usage du temps libéré</h2></div><p style="font-size:14px"><strong style="color:var(--tb-ink)">'+m.u(m.tot)+'</strong> '+m.ut+'</p><div class="tb-split" style="height:14px" role="img" aria-label="Répartition détaillée ci-dessous">'+USE.map(function(u,i){ return al[i]?'<i style="--ac:var('+u[2]+');flex:'+al[i]+' 1 0"></i>':''; }).join('')+'</div><div class="xp-leg4">'+USE.map(function(u,i){ return al[i]?'<div><span class="tb-key" style="--ac:var('+u[2]+')"></span>'+u[1]+'<b>'+al[i]+' %</b></div>':''; }).join('')+'</div></section>'+
      '<section class="xp-s grow"><div class="xp-h"><h2>Retours reçus</h2></div>'+m.fb.map(function(f){ return '<div class="xp-fb"><span class="xp-av" aria-hidden="true">'+esc(f[0].replace(/[. ]/g,''))+'</span><div><strong>'+esc(f[1])+'</strong><br>'+esc(f[2])+'</div></div>'; }).join('')+'</section></div>'+
    '<div class="xp-col"><section class="xp-s"><div class="xp-h"><h2>Parcours</h2><span class="tb-note">'+dn+' étapes faites sur '+m.tasks.length+'</span></div><div class="xp-ends"><span><small>'+m.from[0]+'</small>'+esc(m.from[1])+'</span><span><small>'+m.to[0]+'</small>'+esc(m.to[1])+'</span></div><div class="xp-path" role="img" aria-label="'+dn+' étapes faites sur '+m.tasks.length+'">'+m.tasks.map(function(t){ return '<i class="'+(t.s==='d'?'d':t.s==='p'?'e':'')+'"></i>'; }).join('')+'</div></section>'+
      '<section class="xp-s"><div class="xp-h"><h2>'+m.wt+'</h2>'+tabs('w',m.tabs,st.w,'Compétences affichées')+'</div>'+wheel(m)+'<div class="tb-leg" style="justify-content:center"><span><i style="--ac:var(--tb-now)"></i>'+m.leg[0]+'</span><span><i style="--ac:var(--tb-next)"></i>'+m.leg[1]+'</span></div><p class="xp-tip" id="xp-tip" aria-live="polite">'+m.wn+' Touchez une part pour lire le détail.</p></section>'+
      '<section class="xp-s grow"><div class="xp-h"><h2>Formation</h2>'+tabs('r',[['f','Compétences ('+m.tr.length+')'],['a','Financer et s’orienter (3)']],st.r,'Ressources')+'</div><div class="xp-cards">'+
        (st.r==='f'?m.tr.map(function(t,i){ return '<div class="xp-c"><div class="top"><strong>'+esc(t[0])+'</strong>'+stt(i===0?'p':'a')+'</div><span class="tb-note">'+esc(t[1])+'</span></div>'; }).join(''):AID[e.p].map(function(t){ return '<div class="xp-c"><strong><a href="'+t[2]+'" rel="noopener">'+t[0]+'</a></strong><span class="tb-note">'+t[1]+'</span></div>'; }).join(''))+'</div></section></div>'+
    '<div class="xp-col"><section class="xp-s"><div class="xp-h">'+tabs('t',[['a','Actions'],['g','Objectifs']],st.t,'Actions ou objectifs')+'</div>'+pg.map(function(t){ var h=t.ph!==ph&&t.s?'<span class="tb-note">'+t.ph+'</span>':''; ph=t.ph; return h+'<div class="xp-c"><div class="top"><strong>'+esc(t.n)+'</strong>'+(t.s?stt(t.s):'')+'</div><span>'+esc(t.d)+'</span></div>'; }).join('')+(P>1?'<div class="xp-pg"><span>'+(st.p+1)+' sur '+P+'</span><span><button type="button" id="pg-p" data-k="p" data-v="'+(st.p-1)+'" aria-label="Actions précédentes"'+(st.p?'':' disabled')+'>‹</button><button type="button" id="pg-n" data-k="p" data-v="'+(st.p+1)+'" aria-label="Actions suivantes"'+(st.p<P-1?'':' disabled')+'>›</button></span></div>':'')+'</section>'+
      '<section class="xp-s grow"><div class="xp-h"><h2>Activité récente</h2></div><ul class="xp-act">'+m.act.map(function(x){ return '<li><span>'+x[0]+'</span><div>'+esc(x[1]).replace(/« /g,'«\u00a0').replace(/ ([»:])/g,'\u00a0$1')+'</div></li>'; }).join('')+'</ul></section></div></div>'+
    '<div class="tb-acts no-print"><a class="tb-btn p" href="'+esc(m.open)+'" data-open="1">'+m.ot+'</a>'+(emb?'<a class="tb-btn" href="exemples-tableaux.html#'+e.id+'">Voir cet exemple sur sa page</a>':'<button type="button" class="tb-btn" data-k="print">Imprimer / PDF</button>')+'</div>'+
    '<p class="tb-note" style="max-width:900px"><strong>Exemples fictifs.</strong> Personnes, effectifs, niveaux de compétence, avancements, retours et activité sont inventés. L’exposition, la part du travail réalisable par l’IA, les pistes et les responsabilités viennent des données de l’observatoire. Temps libéré : hypothèse de 3 %, plafonnée par ce que l’IA actuelle sait faire dans chaque métier.</p>';
    if(a){ var f=document.getElementById(a); if(f&&!f.disabled) f.focus(); else if(a==='pg-n'||a==='pg-p'){ f=document.getElementById(a==='pg-n'?'pg-p':'pg-n'); if(f) f.focus(); } }
    host.querySelectorAll('.xp-th button').forEach(function(b,i){ b.setAttribute('aria-pressed',i===cur); });
    host.save=m.save; if(!emb&&window.TJCharte) TJCharte.scene(gens(e));
  }
  function go(i){ cur=i; reset(); if(!emb) try{ history.replaceState(null,'','#'+EX[i].id); }catch(e){} draw(); }
  host.addEventListener('click',function(ev){ var o=ev.target.closest('[data-open]'); if(o){ if(host.save) try{ sessionStorage.setItem(host.save[0],JSON.stringify(host.save[1])); }catch(e){} return; }
    var b=ev.target.closest('[data-k]'); if(!b) return; var k=b.getAttribute('data-k'), v=b.getAttribute('data-v');
    if(k==='ex'){ go(+v); if(!emb) show(); return; } if(k==='print') return window.print();
    if(k==='p') st.p=+v; else { st[k]=v; if(k==='t') st.p=0; } draw(); });
  function tip(ev){ var g=ev.target.closest&&ev.target.closest('[data-tip]'); if(g) document.getElementById('xp-tip').textContent=g.getAttribute('data-tip')+'.'; }
  ['pointerover','focusin','click'].forEach(function(t){ host.addEventListener(t,tip); });
  function hash(){ var i=EX.findIndex(function(x){ return '#'+x.id===location.hash; }); return i<0?0:i; }
  if(!emb) window.addEventListener('hashchange',function(){ go(hash()); show(); });
  cur=hash(); shell(); draw(); if(!emb&&location.hash==='#'+EX[cur].id) show();
})();
