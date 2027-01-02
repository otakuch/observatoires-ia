/* Trajectoires·ia · démonstrations animées en pop-up, ouvertes au clic sur un élément [data-demo].
   Le GIF (environ 6 Mo) n'est chargé qu'à l'ouverture. Images produites par tools/demos_tableaux.mjs. */
(function(){
  var DEMOS={
    personnel:{ t:'Tableau de bord personnel', b:'Ouvrir mon tableau', x:'infirmiere', s:['Situez-vous dans votre parcours','Comparez votre niveau actuel et le niveau visé','Décidez de l’usage du temps libéré','Avancez avec des actions concrètes'] },
    equipe:{ t:'Tableau de bord Équipe', b:'Ouvrir le tableau Équipe', x:'soins', s:['Voyez où en est l’équipe','Repérez les compétences à renforcer','Partagez le temps libéré','Suivez les actions de chacun'] },
    organisation:{ t:'Tableau de bord Organisation', b:'Ouvrir le tableau Organisation', x:'industrie', s:['Situez l’organisation et ses métiers','Mesurez les compétences à développer','Réaffectez le temps libéré','Pilotez la feuille de route'] }
  };
  var dlg, id, img, btn, msg, blobs={}, url, essai=0;
  function construire(){
    dlg=document.createElement('dialog'); dlg.className='dm tb-dm'; dlg.setAttribute('aria-labelledby','dm-t');
    dlg.innerHTML='<div class="dm-h"><h2 id="dm-t"></h2><button type="button" class="dm-x" data-dm="close" aria-label="Fermer la démonstration">×</button></div>'+
      '<div class="dm-f"><img alt="" width="1920" height="1080"><span class="dm-m" role="status"></span></div>'+
      '<ol class="dm-s"></ol><div class="dm-a"><a class="tb-btn p" data-dm="ex">Voir cet exemple</a><a class="tb-btn" data-dm="tb"></a><button type="button" class="tb-btn" data-dm="play"></button><a class="dm-g" target="_blank" rel="noopener">Voir le GIF en plein écran</a><span>Données fictives</span></div>';
    document.body.appendChild(dlg); img=dlg.querySelector('img'); btn=dlg.querySelector('[data-dm=play]'); msg=dlg.querySelector('.dm-m');
    dlg.addEventListener('click',function(e){ if(e.target===dlg||e.target.closest('[data-dm=close]')) dlg.close(); else if(e.target.closest('[data-dm=play]')){ if(btn.getAttribute('data-on')) arreter(); else lire(); } });
    dlg.addEventListener('close',arreter);
  }
  function fixe(){ img.src='demos/'+id+'.webp'; if(url){ URL.revokeObjectURL(url); url=null; } }
  function arreter(){ essai++; fixe(); msg.textContent=''; btn.textContent='Lancer l’animation'; btn.removeAttribute('data-on'); }
  function lire(){
    var n=++essai, d=id, src='demos/'+d+'.gif'; fixe(); msg.textContent='Chargement de l’animation…'; btn.textContent='Arrêter l’animation'; btn.setAttribute('data-on','1');
    function montrer(u){ if(n!==essai) return; img.onload=function(){ img.onload=null; if(n===essai) msg.textContent=''; }; img.onerror=function(){ img.onerror=null; if(n===essai){ arreter(); msg.textContent='L’animation n’a pas pu être chargée.'; } }; img.src=u; }
    /* une adresse neuve à chaque lecture fait repartir le GIF du début, sans nouveau téléchargement */
    (blobs[d]?Promise.resolve(blobs[d]):fetch(src).then(function(r){ if(!r.ok) throw 0; return r.blob(); })).then(function(b){ blobs[d]=b; if(n===essai) montrer(url=URL.createObjectURL(b)); },function(){ montrer(src); });
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-demo]'), d=t&&DEMOS[t.getAttribute('data-demo')]; if(!d) return;
    if(!dlg) construire(); id=t.getAttribute('data-demo');
    document.getElementById('dm-t').textContent=d.t; img.alt='Démonstration animée : '+d.s.join(', ').toLowerCase()+'.';
    dlg.querySelector('ol').innerHTML=d.s.map(function(x){ return '<li>'+x+'</li>'; }).join('');
    var a=dlg.querySelector('[data-dm=tb]'), ici=location.pathname.indexOf('tableau-'+id)>=0; a.textContent=d.b; a.href='tableau-'+id+'.html'; a.hidden=ici; dlg.querySelector('[data-dm=ex]').href='exemples-tableaux.html#'+d.x; dlg.querySelector('.dm-g').href='demos/'+id+'.gif';
    dlg.showModal(); if(matchMedia('(prefers-reduced-motion: reduce)').matches) arreter(); else lire();
  });
})();
