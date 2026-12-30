/* Trajectoires·ia · barre du site commune aux 6 pages (libellés et liens de
   assets/components.js) et bouton de thème. Thème clair par défaut : le sombre
   ne s'active que si la personne l'a choisi. */
(function(){
  var old=document.querySelector('.obs-bar'); if(!old) return;
  var PAYS=[['observatoires/suisse.html','Suisse'],['ch/index.html','Métiers en Suisse'],['observatoires/france.html','France'],['fr/index.html','Métiers en France'],['observatoires/europe.html','Europe']];
  var MAIN=[['observatoires/comparer.html','Comparatifs'],['trajectoires/index.html','Trajectoires'],['briefings.html','Le Dispatch·iA'],['veille.html','Veille'],['donnees.html','Données'],['methodologie.html','Méthodologie',['singularite-analogique.html','Singularité analogique']],['a-propos.html','À propos'],['partenariats.html','Partenariats'],['contact.html','Contact']];
  function a(p,m){ var c=[m===true?'cms-msub':'',/^Métiers /.test(p[1])?'cms-sub':'',p[1]==='Trajectoires'?'current':''].filter(Boolean).join(' '); return '<a href="../'+p[0]+'"'+(c?' class="'+c+'"':'')+'>'+p[1]+'</a>'; }
  var nav=document.createElement('nav'); nav.className='cms-nav no-print'; nav.setAttribute('aria-label','observatoire[s]·ia');
  nav.innerHTML='<div class="cms-inner"><a class="cms-logo" href="../index.html" title="Retour à l\'accueil">observatoire<span>[s]·</span>ia</a>'
    +'<div class="cms-links">'+a(['index.html','Accueil'])+'<div class="cms-dd"><button type="button" class="cms-dd-btn" aria-expanded="false" aria-controls="cmsPays">Pays ▾</button><div class="cms-dd-menu" id="cmsPays" hidden>'+PAYS.map(a).join('')+'</div></div>'+MAIN.map(function(p){ return p[2]?'<div class="cms-dd"><button type="button" class="cms-dd-btn" aria-expanded="false" aria-controls="cmsMethode">'+p[1]+' ▾</button><div class="cms-dd-menu" id="cmsMethode" hidden>'+a(p)+a(p[2])+'</div></div>':a(p); }).join('')+'</div>'
    +'<div class="cms-end"><button type="button" class="obs-theme" id="themeToggle"></button><button type="button" class="cms-menu-btn" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="cmsMenu">☰</button></div></div>'
    +'<div class="cms-mobile" id="cmsMenu" hidden>'+a(['index.html','Accueil'])+'<div class="cms-mlabel">Pays</div>'+PAYS.map(function(p){ return a(p,true); }).join('')+MAIN.map(function(p){ return a(p)+(p[2]?a(p[2],true):''); }).join('')+'</div>';
  old.parentNode.replaceChild(nav,old);
  var root=document.documentElement, tb=nav.querySelector('.obs-theme'), dds=[].slice.call(nav.querySelectorAll('.cms-dd')), mb=nav.querySelector('.cms-menu-btn'), mm=nav.querySelector('.cms-mobile');
  function dark(){ return root.getAttribute('data-theme')==='dark'; }
  function lab(){ tb.textContent=dark()?'Clair':'Sombre'; tb.setAttribute('aria-label',dark()?'Passer au thème clair':'Passer au thème sombre'); }
  tb.addEventListener('click',function(){ var d=dark(); if(d) root.removeAttribute('data-theme'); else root.setAttribute('data-theme','dark'); try{ localStorage.setItem('obs-theme',d?'light':'dark'); }catch(e){} lab(); });
  function tog(b,m,o){ m.hidden=!o; b.setAttribute('aria-expanded',String(o)); }
  function ferme(sauf){ dds.forEach(function(d){ if(d!==sauf) tog(d.querySelector('.cms-dd-btn'),d.querySelector('.cms-dd-menu'),false); }); }
  dds.forEach(function(d){ var b=d.querySelector('.cms-dd-btn'), m=d.querySelector('.cms-dd-menu'); b.addEventListener('click',function(){ ferme(d); tog(b,m,m.hidden); }); });
  mb.addEventListener('click',function(){ tog(mb,mm,mm.hidden); });
  document.addEventListener('click',function(e){ ferme(dds.filter(function(d){ return d.contains(e.target); })[0]); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ ferme(); tog(mb,mm,false); } });
  lab();
})();
/* lien « Aller au contenu », visible au clavier */
(function(){ var m; function pose(){ m=document.querySelector('main'); if(!m||document.querySelector('.tj-saut')) return; if(!m.id) m.id='contenu'; if(!m.hasAttribute('tabindex')) m.setAttribute('tabindex','-1'); var a=document.createElement('a'); a.className='tj-saut'; a.href='#'+m.id; a.textContent='Aller au contenu'; document.body.insertBefore(a,document.body.firstChild); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',pose); else pose(); })();
