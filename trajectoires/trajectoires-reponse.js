/* Trajectoires·ia · réponse courte, situation, plan daté, relais et dossier à imprimer
   Tout est calculé dans le navigateur : rien n'est envoyé. Textes rédigés avec une IA pour l'observatoire. */
(function(){
  var LIENS={
    FR:{ t:'En parler à un conseiller, gratuitement', p:'Le conseil en évolution professionnelle (CEP) est gratuit et confidentiel, et ne demande pas l’accord de votre employeur. C’est la bonne porte pour discuter d’une piste, d’une formation ou d’un financement.',
      l:[['Trouver mon conseiller CEP','https://mon-cep.org/'],['Voir mes droits à la formation','https://www.moncompteformation.gouv.fr/']], c:'un conseiller en évolution professionnelle', u:'https://mon-cep.org/' },
    CH:{ t:'En parler à un conseiller', p:'L’office d’orientation de votre canton renseigne sur les métiers, les formations et leur coût. Dès 40 ans, viamia propose un bilan professionnel gratuit ; les conditions varient selon le canton, à vérifier sur le site.',
      l:[['Trouver mon office d’orientation','https://www.orientation.ch/'],['Bilan gratuit dès 40 ans : viamia','https://www.viamia.ch/']], c:'l’office d’orientation de votre canton', u:'https://www.orientation.ch/' } };
  var BUTS=[['comprendre','Comprendre ce qui change'],['entretien','Préparer un entretien'],['competences','Monter en compétences'],['changer','Changer de métier']];
  function lire(){ try{ return JSON.parse(localStorage.getItem('oia-situation')||'null'); }catch(e){ return null; } }
  function sit(pays,metier){ var z=lire(); return z&&z.pays===pays&&z.metier===metier&&Array.isArray(z.taches)?z:null; }
  function but(pays,metier,b){ var z=sit(pays,metier); if(z){ z.objectif=b; try{ localStorage.setItem('oia-situation',JSON.stringify(z)); }catch(e){} } }
  function dans(n){ var d=new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+n); return d; }
  function fdate(d){ return d.toLocaleDateString('fr-CH',{ day:'numeric', month:'long', year:'numeric' }); }
  function bas(s){ return /^(IA|RH|[A-ZÉ]{2})/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1); }
  function plan(o){
    var t=o.taches, L=LIENS[o.pays], deux=t.length>1?'« '+t[0]+' » et « '+t[1]+' »':t.length?'« '+t[0]+' »':'deux tâches que vous répétez souvent', une=t.length?'« '+t[0]+' »':'une tâche répétitive', role=o.role?'« '+o.role+' »':'le rôle visé';
    var rdv='Prendre rendez-vous avec '+L.c;
    var j7={ comprendre:['Noter pendant une semaine le temps passé sur '+deux+'.','Le temps noté pour chaque tâche'],
      entretien:['Demander une date d’entretien, et noter d’ici là le temps passé sur '+deux+'.','La date de l’entretien'],
      competences:['Noter ce que vous savez déjà faire pour '+role+', et ce qui vous manque.','Une liste de trois compétences à acquérir'],
      changer:[rdv+' et préparer trois questions.','Un rendez-vous fixé'] }[o.but];
    var physique=o.trend==='R';
    var j30=physique?['Repérer une tâche administrative autour du métier et essayer un outil d’IA dessus, avec des données fictives.','Ce que l’outil fait bien, ce qu’il fait mal']
      :['Essayer un outil d’IA sur '+une+', avec des données fictives et jamais celles d’un client, et relever les erreurs.','Une page : ce qui marche, ce qui ne marche pas'];
    if(o.but==='changer') j30=['Parler avec deux personnes qui exercent '+role+' ou un métier voisin.','Deux échanges, avec leurs avantages et leurs contraintes'];
    var j60=['Comparer trois formations pour '+role+' : contenu, durée, coût et financement.','Une formation choisie, ou écartée avec une raison'];
    var j90={ comprendre:['Décider : garder votre poste tel quel, le faire évoluer ou préparer un changement.','Une décision écrite et la prochaine date'],
      entretien:['Présenter à votre employeur une proposition de rôle, avec vos résultats et la formation nécessaire.','L’entretien réalisé et sa réponse'],
      competences:['Commencer la formation choisie, ou une mission interne qui fait pratiquer ce rôle.','Une inscription ou une mission confirmée'],
      changer:['Tester le nouveau métier avant de quitter le vôtre : stage, mission courte ou journée d’observation.','Un essai réalisé ou daté'] }[o.but];
    return [[7,j7],[30,j30],[60,j60],[90,j90]].map(function(x){ var d=dans(x[0]); return { n:x[0]===7?'7 jours':x[0]+' jours', d:fdate(d), date:d, t:x[1][0], p:x[1][1] }; });
  }
  function ics(steps,metier){
    function z(d){ return d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2); }
    function e(s){ return String(s).replace(/\\/g,'\\\\').replace(/([,;])/g,'\\$1').replace(/\n/g,'\\n'); }
    /* lignes de 75 octets au plus, comme le demande la norme */
    function pli(l){ var out='', n=0; Array.from(l).forEach(function(c){ var b=new Blob([c]).size; if(n+b>73){ out+='\r\n '; n=1; } out+=c; n+=b; }); return out; }
    var st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
    var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//observatoires-ia//Trajectoires//FR','CALSCALE:GREGORIAN'];
    steps.forEach(function(s,i){ var f=new Date(s.date); f.setDate(f.getDate()+1);
      L.push('BEGIN:VEVENT','UID:tj-'+Date.now()+'-'+i+'@trajectoires-ia','DTSTAMP:'+st,'DTSTART;VALUE=DATE:'+z(s.date),'DTEND;VALUE=DATE:'+z(f),'SUMMARY:'+e('Mon plan · étape '+(i+1)+' sur 4'),'DESCRIPTION:'+e(s.t+'\nPreuve de progrès : '+s.p+'\nMétier : '+metier),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+e(s.t),'TRIGGER:-PT15H','END:VALARM','END:VEVENT'); });
    L.push('END:VCALENDAR'); return L.map(pli).join('\r\n')+'\r\n';
  }
  function telecharger(steps,metier){ var a=document.createElement('a'), u=URL.createObjectURL(new Blob([ics(steps,metier)],{ type:'text/calendar;charset=utf-8' })); a.href=u; a.download='mon-plan-trajectoires-ia.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); },2000); }
  /* r : sortie de la fiche ; mj : données du métier ; occ : tâches O*NET ou null */
  function vue(me,r,st,mj,pays,occ){
    var z=sit(pays,r.m.label), b=st.goal||(z&&z.objectif)||'comprendre'; if(!BUTS.some(function(x){ return x[0]===b; })) b='comprendre';
    var tr=(mj.v||['',[],'T'])[2], ia=r.av.cats.length?r.av.cats[0]:null, t=z?z.taches:[];
    var steps=plan({ pays:pays, but:b, taches:t, role:r.hasSel?r.sel.role:'', trend:tr });
    var chg={ T:'Une partie de vos tâches change de mains, mais le métier reste.', R:'Peu de choses au cœur du métier : l’IA arrive surtout comme outil d’appui.', C:'Les tâches les plus standardisées sont directement concurrencées, d’abord dans les postes d’entrée.', M:'Vous produirez moins seul, et vous contrôlerez davantage ce que l’IA produit.' }[tr];
    r.rep={ change:chg, changeEx:occ&&occ.a.length?'Par exemple : '+bas(occ.a[0][1])+'.':ia?'IA la plus directe : '+ia.name+', qui '+ia.what+'.':'',
      reste:occ&&occ.h.length?occ.h[0][1]+'.':r.av.fgroups.length?r.av.fgroups[r.av.fgroups.length-1].items[0]:'n.d. pour ce métier.', resteEx:occ&&occ.h.length>1?'Et aussi : '+bas(occ.h[1][1])+'.':'',
      pas:steps[0].t, date:'Avant le '+steps[0].d, us:!!occ,
      src:occ?'Exemples de tâches : étude américaine (Fan & Restrepo, 2026), métier équivalent ou proche, non transposée. Lecture qualitative de l’observatoire.':'Lecture qualitative de l’observatoire.' };
    r.sit={ has:!!z, no:!z, lieu:z?[z.region,z.secteur].filter(Boolean).join(' · '):'', hasLieu:!!(z&&(z.region||z.secteur)), taches:t.map(function(x){ return { t:x }; }), nt:t.length, hasT:t.length>0,
      ret:z?(z.retirees||[]).map(function(x){ return x.t; }).join(' ; '):'', hasRet:!!(z&&(z.retirees||[]).length) };
    r.buts=BUTS.map(function(x){ return { id:'but-'+x[0], label:x[1], on:String(x[0]===b), pick:function(){ but(pays,r.m.label,x[0]); me.setState({ goal:x[0] }); } }; });
    r.etapes=steps; r.icsDl=function(){ telecharger(steps,r.m.label); };
    var L=LIENS[pays]; r.relais={ t:L.t, p:L.p, l1:L.l[0][0], u1:L.l[0][1], l2:L.l[1][0], u2:L.l[1][1] };
    r.butLabel=BUTS.find(function(x){ return x[0]===b; })[1];
    r.imprimer=function(){ dossier(r,pays); };
  }
  function esc(v){ return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function dossier(r,pays){
    var h=document.getElementById('dossier'); if(!h){ h=document.createElement('div'); h.id='dossier'; h.lang='fr'; document.body.appendChild(h); }
    function ul(a){ return '<ul>'+a.map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ul>'; }
    var vois=[]; r.evo.forEach(function(e){ e.pass.forEach(function(p){ if(vois.indexOf(p.label)<0) vois.push(p.label); }); });
    var Q=['Laquelle de mes tâches a le plus de valeur sur le marché de ma région ?','Quelles compétences me manquent pour la piste « '+(r.hasSel?r.sel.role:'choisie')+' » ?','Quelle formation, quelle durée, quel coût, et qui peut la financer ?','Y a-t-il un titre, un diplôme ou une autorisation obligatoire ?','Quel est le premier essai possible sans quitter mon poste ?'];
    h.innerHTML='<header><p>Trajectoires·ia · dossier à remettre à un conseiller</p><h1>'+esc(r.m.label)+'</h1><p>'+(pays==='CH'?'Suisse':'France')+(r.sit.hasLieu?' · '+esc(r.sit.lieu):'')+' · '+esc(r.xp.title.split(' : ')[0])+' · préparé le '+fdate(new Date())+'</p></header>'+
      '<section><h2>1 · Ma situation</h2><p><b>Ce que je cherche :</b> '+esc(r.butLabel.toLowerCase())+'.</p>'+(r.sit.hasT?'<p><b>Mes tâches :</b></p>'+ul(r.sit.taches.map(function(x){ return esc(x.t); })):'<p><b>Mes tâches principales :</b></p><p class="lg"></p><p class="lg"></p><p class="lg"></p>')+(r.sit.hasRet?'<p><b>Tâches types que je ne fais pas :</b> '+esc(r.sit.ret)+'.</p>':'')+'</section>'+
      '<section><h2>2 · Ce que disent les études</h2><p><b>Exposition à l’IA :</b> '+esc((r.expo0||r.expo).range)+' ('+esc((r.expo0||r.expo).n)+'). '+esc(r.expo.fam)+'</p><p><b>Ce qui change :</b> '+esc(r.rep.change)+' '+esc(r.rep.changeEx)+'</p><p><b>Ce qui reste humain :</b> '+esc(r.rep.reste)+' '+esc(r.rep.resteEx)+'</p><p class="s">'+esc(r.rep.src)+'</p></section>'+
      '<section><h2>3 · Mes pistes</h2>'+(r.pistes.length?ul(r.pistes.map(function(p){ return '<b>'+esc(p.role)+'</b>'+(p.active?' (piste retenue)':'')+' : '+esc(p.why); })):'<p>n.d.</p>')+(vois.length?'<p><b>Métiers voisins à explorer :</b> '+esc(vois.join(' ; '))+'.</p>':'')+'</section>'+
      '<section><h2>4 · Mon plan sur 90 jours</h2><table><thead><tr><th>Avant le</th><th>Étape</th><th>Preuve de progrès</th><th>Fait</th></tr></thead><tbody>'+r.etapes.map(function(s){ return '<tr><td>'+esc(s.d)+'</td><td>'+esc(s.t)+'</td><td>'+esc(s.p)+'</td><td>☐</td></tr>'; }).join('')+'</tbody></table></section>'+
      '<section><h2>5 · Mes questions pour le conseiller</h2>'+ul(Q.map(esc))+'<p><b>Notes :</b></p><p class="lg"></p><p class="lg"></p><p class="lg"></p></section>'+
      '<footer>Lecture indicative de l’observatoire, à confronter à votre situation. Une exposition n’est pas une prévision pour une personne. Sources détaillées : observatoire.naullynicolas.ch/trajectoires</footer>';
    var d=document.documentElement, t=document.title; d.classList.add('tj-dossier'); document.title='Dossier-conseiller_'+r.m.label.replace(/[\/\s]+/g,'-');
    var fin=function(){ d.classList.remove('tj-dossier'); document.title=t; window.removeEventListener('afterprint',fin); };
    window.addEventListener('afterprint',fin); window.print();
  }
  window.TJRep={ vue:vue, lire:lire, sit:sit, ics:ics, plan:plan };
})();
