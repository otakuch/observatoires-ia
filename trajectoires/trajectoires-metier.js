/* Trajectoires·ia · accueil : recherche, résultat illustré, rapport, listes et image à partager.
   Données : metiers-tableaux.js et metiers-rapport.json (générés depuis la fiche métier),
   passerelles et recherche communes. Rien n'est envoyé : tout est calculé dans le navigateur. */
(function(){
  var T=window.TJ_METIERS, S=window.TJScene, $=function(i){ return document.getElementById(i); }, B=document.body;
  var pays='CH', cur=null, R=null, attente=null, q=$('q');
  var EX={ CH:['Comptable','Infirmier','Graphiste','Chauffeur routier','Cuisinier','Maçon','Journaliste',"Juriste d'entreprise"], FR:['Comptable','Infirmier','Graphiste','Chauffeur routier','Cuisinier','Maçon','Journaliste','Professeur des écoles'] };
  var ACC={ CH:['Comptable','Comptables'], FR:['Comptable','Comptables'] };
  try{ var p0=localStorage.getItem('oia-pays'); if(p0==='CH'||p0==='FR') pays=p0; }catch(e){}
  function esc(v){ return String(v==null?'':v).replace(/ [—–] /g,' · ').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function fr(v){ return (Math.round(v*10)/10).toString().replace('.',','); }
  function mil(v){ return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f'); }
  function trouve(l,p){ return T[p||pays].filter(function(x){ return x.l===l; })[0]; }
  function occ(x){ return x&&x.o?T.occ[x.o]:null; }
  function det(x,p){ return R&&R[p||pays][x.l]; }
  /* « moins de 1 % » quand une tâche est réalisable mais pèse peu */
  function part(x,i){ var o=occ(x); if(!o) return null; return o.w[i]<1&&R&&R.occ[x.o].k[i]>0?'moins de 1 %':o.w[i]+'\u00a0%'; }
  function moy(x,p){ var d=det(x,p), n=d?d.s:[]; return n.length?n.reduce(function(a,s){ return a+s[1]; },0)/n.length:null; }
  function four(x){ return x.e?(x.e[0]===x.e[1]?fr(x.e[0]):fr(x.e[0])+' à '+fr(x.e[1]))+' sur 10':'n.d.'; }
  function num(l){ var n=0; for(var i=0;i<l.length;i++) n=(n*31+l.charCodeAt(i))%997; return n; }
  function pousse(u){ try{ history.pushState(null,'',u); }catch(e){} }
  function mes(ev,o){ if(typeof gtag==='function') gtag('event',ev,o); }
  function charge(){ if(R) return Promise.resolve(R); return attente=attente||fetch('metiers-rapport.json?v=20270110').then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(function(d){ return R=d; }).catch(function(e){ attente=null; throw e; }); }
  /* métiers voisins moins exposés : même règle que la fiche, au moins un point d'écart, et pas plus de travail réalisable par l'IA actuelle */
  function voisins(x){ var m=moy(x); if(m==null) return []; return TJPass.voisins(pays,x.l).map(function(l){ return trouve(l); }).filter(function(v){ var a=occ(x), b=v&&occ(v); return v&&moy(v)!=null&&moy(v)<=m-1&&!(a&&b&&b.w[0]>a.w[0]); }).sort(function(a,b){ return moy(a)-moy(b); }).slice(0,5); }

  /* ---- recherche avec liste, pour le badge et la comparaison ---- */
  function combo(inp,box,choisir){ var H=[], act=-1;
    function ferme(){ box.hidden=true; inp.setAttribute('aria-expanded','false'); inp.removeAttribute('aria-activedescendant'); act=-1; }
    function marque(){ [].forEach.call(box.querySelectorAll('[role=option]'),function(o,i){ o.setAttribute('aria-selected',String(i===act)); if(i===act) o.scrollIntoView({ block:'nearest' }); }); if(act>=0) inp.setAttribute('aria-activedescendant',box.id+'-'+act); else inp.removeAttribute('aria-activedescendant'); }
    function cherche(){ var f=TJRech.chercher(T[pays],pays,inp.value,function(x){ return x.l; },7), note=TJRech.note(f.mode); H=f.hits; act=-1; if(f.mode==='court'){ ferme(); return f; }
      box.innerHTML=(note?'<p>'+esc(note)+'</p>':'')+H.map(function(x,i){ return '<div role="option" id="'+box.id+'-'+i+'" data-i="'+i+'" aria-selected="false">'+esc(x.l)+'<small>'+esc(x.d==='Inconnu'?(pays==='CH'?'Suisse':'France'):x.d)+'</small></div>'; }).join('');
      box.hidden=false; inp.setAttribute('aria-expanded','true'); inp.removeAttribute('aria-activedescendant'); return f; }
    function prendre(i){ var x=H[i]; if(!x) return; ferme(); choisir(x); }
    inp.addEventListener('input',cherche); inp.addEventListener('focus',function(){ inp.select(); });
    inp.addEventListener('keydown',function(e){ if(e.key==='Escape') ferme(); else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&H.length){ e.preventDefault(); if(box.hidden) cherche(); act=(act+(e.key==='ArrowDown'?1:-1)+H.length)%H.length; marque(); } else if(e.key==='Enter'){ e.preventDefault(); valide(); } });
    box.addEventListener('mousedown',function(e){ var o=e.target.closest('[role=option]'); e.preventDefault(); if(o) prendre(+o.dataset.i); });
    inp.addEventListener('blur',function(){ setTimeout(ferme,120); });
    function valide(){ if(act>=0){ prendre(act); return; } var f=cherche(); if(!f.hits.length){ inp.focus(); return; }
      /* un seul résultat sûr : on l'ouvre ; sinon la personne choisit */
      var exact=f.hits[0].l.toLowerCase()===inp.value.trim().toLowerCase(); if(exact||(f.hits.length===1&&f.mode!=='proche')) prendre(0); else { act=0; marque(); inp.focus(); } }
    return { valide:valide, ferme:ferme }; }
  var C1=combo(q,$('mt-sug'),function(x){ ouvrir(x.l); });
  $('badge').addEventListener('submit',function(e){ e.preventDefault(); C1.valide(); });

  /* ---- accueil ---- */
  function textes(){ [].forEach.call(document.querySelectorAll('[data-pays]'),function(b){ b.setAttribute('aria-pressed',String(b.dataset.pays===pays)); });
    var x=trouve(ACC[pays][0]), o=occ(x); $('accroche').innerHTML=ACC[pays][1]+' : l\'IA peut déjà réaliser '+o.w[0]+'&nbsp;% de leur travail.<br>Et du vôtre ?';
    $('puces').innerHTML=EX[pays].filter(function(l){ return trouve(l); }).map(function(l){ return '<button type="button" data-metier="'+esc(l)+'">'+esc(l)+'</button>'; }).join(''); }
  function zone(){ var s=$('scene').getBoundingClientRect(), cv=$('cv'); if(getComputedStyle(cv).position==='relative') return { x:0,y:0,w:cv.clientWidth,h:cv.clientHeight };
    var r=document.querySelector('.mt-res').getBoundingClientRect(); return { x:r.left-s.left, y:64, w:r.width, h:Math.max(160,r.top-s.top-64-6) }; }
  function scene(){ if(!cur){ S.accueil($('cv')); return; } var o=occ(cur); S.metier($('cv'),{ type:S.type(cur.l,cur.d), n:num(cur.l), ia:o?o.w[0]:null, plus:o?o.w[1]:null },zone()); }
  function accueil(push){ cur=null; B.classList.add('accueil'); $('rapport').hidden=true; q.value=''; q.classList.remove('long'); document.title='Trajectoires·ia · que va changer l\'IA à votre métier ?'; if(push) pousse('index.html'); textes(); scene(); }

  /* ---- résultat ---- */
  function phrase(x){ var o=occ(x); if(!o) return [x.e?'Exposition à l\'IA : '+four(x)+' selon les études.':'Exposition à l\'IA : n.d.',x.e?'Aucune mesure tâche par tâche n\'existe pour ce métier.':'Aucune étude ne publie de chiffre pour ce métier.'];
    var p=part(x,0), d=det(x), z=o.w[0]<1&&!(R.occ[x.o].k[0]>0);
    return [z?'L\'IA actuelle ne réalise encore aucune des tâches de ce métier.':'L\'IA peut déjà réaliser '+p+' du travail.',
      (o.w[1]>o.w[0]?'Et '+part(x,1)+' si elle devient plus fiable. ':'Ce chiffre ne monterait pas avec une IA plus fiable. ')+'Réalisable ne veut pas dire remplacé.'+(d.near?' Mesure du métier américain le plus proche.':'')]; }
  function liste(a,vide){ return '<ul>'+(a.length?a.map(function(t){ return '<li>'+esc(t)+'</li>'; }).join(''):'<li>'+vide+'</li>')+'</ul>'; }
  function lien(x,t){ return '<button type="button" class="mt-lien" data-metier="'+esc(x.l)+'">'+esc(x.l)+'<span>'+t+'</span></button>'; }
  function ouvrir(l,sansUrl){ var x=trouve(l); if(!x) return;
    charge().then(function(){ cur=x; q.value=x.l; q.classList.toggle('long',x.l.length>20); q.blur(); var o=occ(x), v=voisins(x), f=phrase(x);
      try{ localStorage.setItem('oia-pays',pays); localStorage.setItem('oia-metier',JSON.stringify([x.l,x.d,''])); }catch(e){}
      textes(); B.classList.remove('accueil'); document.title=x.l+' face à l\'IA · Trajectoires·ia';
      if(!sansUrl) pousse('?'+new URLSearchParams({ pays:pays, metier:x.l }));
      $('legende').innerHTML='<span class="tj-sr">'+esc(x.l)+'. </span>'+esc(f[0])+'<i>'+esc(f[1])+'</i>';
      $('cles').innerHTML=o?'<li>Un cube : environ 4 % du travail</li><li><i style="background:#F08A24"></i>IA actuelle</li><li><i style="background:#F6CF7E"></i>IA plus fiable</li><li><i style="background:var(--cube)"></i>Reste humain</li>':'<li>Cubes gris : part du travail non mesurée</li>';
      $('trois').innerHTML='<div class="ia"><h2>L\'IA sait déjà le faire</h2>'+(o?liste(o.a,'Aucune tâche réalisable par l\'IA actuelle.'):liste([],'n.d. pour ce métier'))+'</div><div class="ia hu"><h2>Ce qui reste humain</h2>'+(o?liste(o.h,'Aucune tâche au cœur du métier n\'échappe à une IA plus fiable.'):liste([],'n.d. pour ce métier'))+'</div><div><h2>'+(v.length?'Métiers voisins moins exposés':'Évoluer dans ce métier')+'</h2><ul>'+(v.length?v.slice(0,3).map(function(y){ return '<li>'+lien(y,fr(moy(y))+' sur 10')+'</li>'; }).join(''):x.r.slice(0,3).map(function(t){ return '<li>'+esc(t)+'</li>'; }).join(''))+'</ul></div>';
      rapport(x,v); scene(); if(window.scrollY>10) window.scrollTo(0,0); mes('resultat_metier',{ metier:x.l, pays:pays });
    }).catch(function(e){ if(window.console) console.error(e); document.documentElement.classList.remove('tj-attente'); $('accroche').textContent='Le résultat n\'a pas pu se charger. Vérifiez votre connexion puis réessayez.'; })
    .then(function(){ document.documentElement.classList.remove('tj-attente'); }); }

  /* ---- rapport ---- */
  function sal(x){ var d=det(x); return d.sal?mil(d.sal)+(pays==='CH'?' CHF':' €'):null; }
  function url(f,x){ return f+'?'+new URLSearchParams({ pays:pays, metier:x.l }); }
  function rapport(x,v){ var d=det(x), o=occ(x), k=x.o&&R.occ[x.o], nom=pays==='CH'?'Suisse':'France', out=R.out[x.t], ci=pays==='CH'?1:2, GR={ R:'Règles', S:'Organisation', T:'Technique' };
    var F=[[o?part(x,0):'n.d.','du travail réalisable par l\'IA actuelle'],[o?part(x,1):'n.d.','si l\'IA devient plus fiable'],[x.e?(x.e[0]===x.e[1]?fr(x.e[0]):fr(x.e[0])+' à '+fr(x.e[1])):'n.d.','sur 10, exposition selon les études'],[sal(x)||'n.d.','salaire médian par mois, '+nom],[d.emp?mil(d.emp):'n.d.','emplois, '+nom]];
    var h='<h2>'+esc(x.l)+', en détail</h2><dl class="mt-faits">'+F.map(function(f){ return '<div><dt>'+f[1]+'</dt><dd>'+f[0]+'</dd></div>'; }).join('')+'</dl>';
    var t0=o&&o.a[0], h0=o&&o.h[0];
    h+='<section class="mt-plan"><h3>Votre plan pour 2027</h3><ol><li><b>1. Essayez l\'IA sur une tâche</b>'+(t0?'Commencez par « '+esc(t0)+' ». ':'Prenez une tâche administrative que vous répétez souvent. ')+'Utilisez des données fictives et notez les erreurs.</li><li><b>2. Renforcez ce qui reste humain</b>'+(h0?'« '+esc(h0)+' » : demandez à le pratiquer davantage.':'Cas complexes, relation et contrôle des résultats : demandez à en prendre davantage.')+'</li><li><b>3. Préparez la suite</b>Piste à étudier : '+esc(d.r[0]?d.r[0][0]:'n.d.')+'. <a href="'+esc(url('trajectoire.html',x))+'#piste-detail">Voir le plan sur 90 jours</a></li></ol></section>';
    h+='<div class="mt-2"><section><h3>Ce que l\'IA sait faire, et fera peut-être</h3><ul class="mt-l">'+(o?o.a.map(function(t){ return '<li><span class="t pd">Dès aujourd\'hui</span><b>'+esc(t)+'</b></li>'; }).join('')+k.x.map(function(t){ return '<li><span class="t">Si elle devient plus fiable</span><b>'+esc(t)+'</b></li>'; }).join(''):'')+(!o||!(o.a.length+k.x.length)?'<li>'+(o?'Aucune tâche identifiée pour ce métier.':'n.d. : ce métier n\'a pas d\'équivalent dans l\'étude.')+'</li>':'')+'</ul>'+(k?'<p class="n">'+k.k[0]+(k.k[0]>1?' tâches':' tâche')+' sur '+k.n+' aujourd\'hui, '+k.k[1]+' à terme. Métier américain '+(d.near?'le plus proche':'équivalent')+' : '+esc(k.t)+'. Libellés traduits et condensés avec une IA.</p>':'')+'</section>';
    h+='<section><h3>Ce qui freine l\'IA dans ce métier</h3><ul class="mt-l">'+(x.f.length?x.f.map(function(c){ var f=R.fric[c]; return '<li><span class="t">'+GR[f[0]]+'</span><b>'+esc(f[ci])+'</b></li>'; }).join(''):'<li>n.d.</li>')+'</ul><p class="n">Tendance : '+esc(out[0].toLowerCase())+'. '+esc(out[1])+' Lecture qualitative de l\'observatoire, à valider.</p></section></div>';
    var ss=d.s.slice().sort(function(a,b){ return a[0]-b[0]||b[1]-a[1]; });
    h+='<div class="mt-2"><section><h3>Ce que disent les études</h3><ul class="mt-l">'+(ss.length?ss.slice(0,6).map(function(s){ return '<li class="mt-barre"><div><span>'+esc(s[2])+(s[3]&&s[2].indexOf(s[3])<0?', '+s[3]:'')+'</span><b>'+fr(s[1])+' / 10</b></div><i style="--w:'+s[1]*10+'%"></i></li>'; }).join(''):'<li>'+(d.u.length?'n.d. Pour ce métier, nos sources chiffrées ne mesurent que l\'usage de l\'IA déjà observé ('+d.u.map(fr).join(' et ')+' sur 10), pas ce qu\'elle pourrait y faire.':'n.d. Aucune étude ne publie de chiffre d\'exposition pour ce métier.')+'</li>')+'</ul><p class="n">'+(ss.length>6?'6 chiffres affichés sur '+ss.length+', tous dans la fiche détaillée. ':'')+(ss.length?'Seuls comptent les chiffres publiés pour ce métier. ':'')+(d.c?d.c+(d.c>1?' autres sources servent':' autre source sert')+' de contexte dans la fiche détaillée.':'')+'</p>'+(d.w?'<p class="n">'+esc(d.w)+'</p>':'')+'</section>';
    h+='<section><h3>Trois pistes pour évoluer</h3><ul class="mt-l">'+d.r.slice(0,3).map(function(p){ return '<li><b>'+esc(p[0])+'</b><small>'+esc(p[1])+'</small></li>'; }).join('')+'</ul></section></div>';
    h+='<div class="mt-2"><section><h3>Métiers voisins moins exposés</h3><ul class="mt-l">'+(v.length?v.map(function(y){ return '<li>'+lien(y,fr(moy(y))+' sur 10')+(sal(y)?'<small>Salaire médian : '+sal(y)+' par mois</small>':'')+'</li>'; }).join(''):'<li>'+(moy(x)==null?'Sans chiffre publié pour votre métier, la comparaison n\'est pas possible. Partez plutôt des pistes ci-dessus.':'Pas de métier voisin nettement moins exposé dans nos regroupements. Partez plutôt des pistes ci-dessus.')+'</li>')+'</ul><p class="n">Moyenne des chiffres publiés, contre '+(moy(x)==null?'n.d.':fr(moy(x))+' sur 10')+' pour votre métier. Vérifiez le diplôme, l\'autorisation et le salaire avant de décider.</p></section>';
    h+='<section><h3>Comparer avec un autre métier</h3><div class="mt-cmp"><input id="cq" type="text" role="combobox" aria-expanded="false" aria-controls="cq-sug" aria-autocomplete="list" aria-label="Métier à comparer" placeholder="Tapez un autre métier" autocomplete="off" spellcheck="false"><div class="mt-sug" id="cq-sug" role="listbox" aria-label="Métiers proposés" hidden></div></div><div id="ct" aria-live="polite"></div></section></div>';
    h+='<div class="mt-fin"><a class="mt-b" href="'+esc(url('trajectoire.html',x))+'">Ouvrir la fiche détaillée</a><a class="mt-b v" href="'+esc(url('tableau-personnel.html',x))+'">Construire mon tableau de compétences</a></div>';
    $('rapport').innerHTML=h; $('rapport').hidden=false; combo($('cq'),$('cq-sug'),function(y){ $('cq').value=y.l; comparer(x,y); });
    if(v[0]) comparer(x,v[0]); }
  function comparer(x,y){ function l(t,f){ return '<tr><th scope="row">'+t+'</th><td>'+f(x)+'</td><td>'+f(y)+'</td></tr>'; }
    $('ct').innerHTML='<table class="mt-tab"><thead><tr><td></td><th scope="col">'+esc(x.l)+'</th><th scope="col">'+esc(y.l)+'</th></tr></thead><tbody>'+l('IA actuelle',function(z){ return part(z,0)||'n.d.'; })+l('IA plus fiable',function(z){ return part(z,1)||'n.d.'; })+l('Selon les études',four)+l('Tendance',function(z){ return esc(R.out[z.t][0]); })+l('Salaire médian',function(z){ return sal(z)||'n.d.'; })+l('Emplois',function(z){ var n=det(z).emp; return n?mil(n):'n.d.'; })+'</tbody></table>'; }

  /* ---- listes ---- */
  var dlg=$('dlg');
  function unique(a){ var vu={}; return a.filter(function(x){ return vu[x.o]?false:vu[x.o]=1; }); }
  function classement(t){ charge().then(function(){ afficher(t); }).catch(function(){ $('accroche').textContent='La liste n\'a pas pu se charger. Vérifiez votre connexion puis réessayez.'; }); }
  /* seuls les métiers qui ont un équivalent américain direct sont classés */
  function afficher(t){ var L=T[pays].filter(function(x){ return occ(x)&&!det(x).near; }), w=function(x,i){ return occ(x).w[i]; }, nom=pays==='CH'?'en Suisse':'en France', ti, tx;
    if(t==='plus'){ L=unique(L.sort(function(a,b){ return w(b,0)-w(a,0)||w(b,1)-w(a,1); })); ti='Les métiers les plus exposés '+nom; tx='Part du travail que l\'IA actuelle peut déjà réaliser.'; }
    else if(t==='moins'){ L=unique(L.sort(function(a,b){ return w(a,0)-w(b,0)||w(a,1)-w(b,1); })); ti='Les métiers les moins exposés '+nom; tx='Part du travail que l\'IA actuelle peut déjà réaliser, puis avec une IA plus fiable.'; }
    else { L=unique(L.filter(function(x){ return x.f.indexOf('PEN')>=0&&w(x,0)<=15; }).sort(function(a,b){ return w(a,0)-w(b,0)||w(a,1)-w(b,1); })); ti='Où évoluer en 2027'; tx='Métiers '+nom+' où l\'observatoire relève une pénurie de main-d\'œuvre et où l\'IA réalise au plus 15 % du travail. Lecture qualitative, à confronter aux offres de votre région.'; }
    $('dlg-c').innerHTML='<h2 id="dlg-t">'+ti+'</h2><p>'+tx+'</p>'+L.slice(0,12).map(function(x){ return '<button type="button" class="mt-rang r-'+t+'" data-metier="'+esc(x.l)+'"><b>'+w(x,0)+'&nbsp;%</b><span>'+esc(x.l)+'<small>'+w(x,1)+' % avec une IA plus fiable</small></span></button>'; }).join('')+'<p style="margin-top:16px;font-size:15px">Étude américaine (Fan et Restrepo, 2026), non transposée. Seuls les métiers qui ont un équivalent américain direct sont classés, et ceux qui partagent le même n\'apparaissent qu\'une fois.</p>';
    dlg.showModal(); dlg.scrollTop=0; }

  /* ---- image à partager, dessinée sur l'appareil ---- */
  function lignes(g,t,l){ var out=[], li=''; t.split(' ').forEach(function(m){ var e=li?li+' '+m:m; if(li&&g.measureText(e).width>l){ out.push(li); li=m; } else li=e; }); out.push(li); return out; }
  function affiche(x){ var c=document.createElement('canvas'); c.width=1200; c.height=675; var g=c.getContext('2d'), o=occ(x), f=phrase(x), F="Figtree,Arial,sans-serif", y, gr=g.createLinearGradient(0,0,1200,675); gr.addColorStop(0,'#F8FBFE'); gr.addColorStop(1,'#DCEAF5'); g.fillStyle=gr; g.fillRect(0,0,1200,675);
    S.image(g,{ type:S.type(x.l,x.d), n:num(x.l), ia:o?o.w[0]:null, plus:o?o.w[1]:null },{ x:590,y:20,w:600,h:610 },false);
    g.textBaseline='alphabetic'; g.font='700 40px '+F; var N=lignes(g,x.l,440).slice(0,3), H=70+N.length*46; g.save(); g.translate(56,64); g.rotate(-0.022); g.fillStyle='#1C77BA'; if(g.roundRect){ g.beginPath(); g.roundRect(0,0,500,H+18,20); g.fill(); } else g.fillRect(0,0,500,H+18); g.fillStyle='#FFF'; g.font='700 22px '+F; g.fillText('Mon métier',26,40); g.font='700 40px '+F; N.forEach(function(t,i){ g.fillText(t,26,90+i*46); }); g.restore();
    y=64+H+92; g.fillStyle='#0F2C47'; g.font='700 46px '+F; lignes(g,f[0],510).forEach(function(t){ g.fillText(t,58,y); y+=51; }); y+=2; g.fillStyle='#3B4450'; g.font='500 23px '+F; lignes(g,f[1],500).forEach(function(t){ g.fillText(t,58,y); y+=31; });
    if(o){ g.font='600 18px '+F; var X=58; [['#F08A24','IA actuelle'],['#F6CF7E','IA plus fiable'],['#1C77BA','Reste humain']].forEach(function(k){ g.fillStyle=k[0]; g.fillRect(X,597,15,15); g.fillStyle='#3B4450'; g.fillText(k[1],X+23,611); X+=g.measureText(k[1]).width+50; }); }
    g.fillStyle='#566677'; g.font='500 17px '+F; g.fillText((o?'Fan et Restrepo, NBER, 2026, étude américaine non transposée':'Sources : voir la fiche du métier')+' · observatoire.naullynicolas.ch/trajectoires',58,645); return c; }
  function partage(){ if(!cur) return; var x=cur, u='https://observatoire.naullynicolas.ch/trajectoires/?'+new URLSearchParams({ pays:pays, metier:x.l });
    (document.fonts?Promise.all([document.fonts.load('700 40px Figtree'),document.fonts.load('600 18px Figtree'),document.fonts.load('500 20px Figtree')]):Promise.resolve()).catch(function(){}).then(function(){ return S.pret({ type:S.type(x.l,x.d), n:num(x.l) },false); }).catch(function(){}).then(function(){ affiche(x).toBlob(function(b){ var src=URL.createObjectURL(b), fic='mon-metier-trajectoires-ia.png';
      $('dlg-c').innerHTML='<h2 id="dlg-t">Votre image est prête</h2><img src="'+src+'" width="1200" height="675" alt="'+esc(x.l+'. '+phrase(x).join(' '))+'"><div class="mt-actes"><a class="mt-b" href="'+src+'" download="'+fic+'">Enregistrer l\'image</a><button type="button" class="mt-b v" id="cp">Copier le lien</button><a class="mt-b v" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(u)+'">Ouvrir LinkedIn</a></div><p class="st" id="st" role="status"></p><p style="font-size:15px;margin:0">L\'image est créée sur votre appareil. LinkedIn ne reprend que le lien : ajoutez l\'image vous-même.</p>';
      $('cp').onclick=function(){ var ok=function(){ $('st').textContent='Lien copié.'; }, non=function(){ $('st').textContent=u; }; if(navigator.clipboard) navigator.clipboard.writeText(u).then(ok,non); else non(); };
      dlg.addEventListener('close',function(){ URL.revokeObjectURL(src); },{ once:true }); dlg.showModal(); mes('partage_metier',{ metier:x.l, pays:pays }); },'image/png'); }); }

  /* ---- événements ---- */
  document.addEventListener('click',function(e){ var t=e.target.closest('button,a'); if(!t){ if(e.target===dlg) dlg.close(); return; }
    if(t.dataset.metier){ if(dlg.open) dlg.close(); ouvrir(t.dataset.metier); }
    else if(t.dataset.pays){ if(t.dataset.pays===pays) return; var l=cur&&cur.l; pays=t.dataset.pays; try{ localStorage.setItem('oia-pays',pays); }catch(x){} if(l&&trouve(l)) ouvrir(l); else if(l){ accueil(true); q.value=l; q.focus(); q.dispatchEvent(new Event('input')); } else textes(); }
    else if(t.dataset.liste) classement(t.dataset.liste);
    else if('fermer' in t.dataset) dlg.close();
    else if(t.id==='voir'){ $('rapport').scrollIntoView({ behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth' }); }
    else if(t.id==='partager') partage();
    else if(t.className==='mt-marque'){ e.preventDefault(); accueil(true); window.scrollTo(0,0); } });
  function route(){ var u=new URLSearchParams(location.search), p=(u.get('pays')||'').toUpperCase(), m=u.get('metier'); if(p==='CH'||p==='FR') pays=p; if(dlg.open) dlg.close(); if(m&&trouve(m)) ouvrir(m,true); else { document.documentElement.classList.remove('tj-attente'); accueil(); if(m){ q.value=m; q.focus(); q.dispatchEvent(new Event('input')); } } }
  window.addEventListener('popstate',route);
  var L=0, H=0, tm; function taille(){ var c=$('cv'); if(c.clientWidth===L&&Math.abs(c.clientHeight-H)<90) return; L=c.clientWidth; H=c.clientHeight; scene(); }
  window.addEventListener('resize',function(){ clearTimeout(tm); tm=setTimeout(taille,150); });
  new MutationObserver(scene).observe(document.documentElement,{ attributes:true, attributeFilter:['data-theme'] });
  route(); L=$('cv').clientWidth; H=$('cv').clientHeight; charge().catch(function(){});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(cur) scene(); });
  window.TJAccueil={ affiche:function(l){ return affiche(trouve(l)); } };
})();
