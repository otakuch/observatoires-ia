/* Trajectoires·ia · illustration low poly en tête des pages de détail.
   La page donne ses métiers par TJCharte.scene([{ l, d, ia, plus }]) : un métier, son poste et le mur
   de 25 cubes (seul:1 pour le poste sans le mur) ; plusieurs, l'équipe au travail ; aucun, une foule de métiers. */
(function(){
  var S=window.TJScene, cv=document.createElement('canvas'), L=window.TJ_SCENE||null, cle='';
  cv.className='ch-scene no-print'; cv.setAttribute('aria-hidden','true');
  document.currentScript.parentNode.insertBefore(cv,document.currentScript);
  function num(t){ var h=0; for(var i=0;i<t.length;i++) h=(h*31+t.charCodeAt(i))>>>0; return h; }
  function poste(x){ return { type:S.type(x.l,x.d||''), n:num(x.l)%3, ia:x.ia, plus:x.plus }; }
  function trace(anime){
    if(!cv.clientWidth) return;
    var P=(L||[]).map(poste); cv.classList.toggle('foule',!P.length);
    if(P.length===1&&!L[0].seul) S.metier(cv,P[0],{ x:0, y:0, w:cv.clientWidth, h:cv.clientHeight },anime?3800:1);
    else if(P.length) S.groupe(cv,P.slice(0,12).map(function(p,i){ if(P.length>1) p.n=i; return p; }));
    else S.groupe(cv,['bureau','soin','chantier','classe','cuisine','atelier','scene','commerce','champ','transport','garde'].map(function(t){ return { type:t, n:0 }; }),5.2);
  }
  function scene(l){ var k=JSON.stringify(l); if(k===cle) return; cle=k; L=l; trace(true); }
  window.TJCharte={ scene:scene, portrait:function(x,i){ var p=poste(x), n=p.type+'-'+(i==null?p.n:i%3); return window.TJ_ILLUS?TJ_ILLUS[n]:'illustrations/'+n+'.webp?v=20270101'; } };
  new MutationObserver(function(){ trace(false); }).observe(document.documentElement,{ attributes:true, attributeFilter:['data-theme'] });
  var w=0, t; addEventListener('resize',function(){ if(innerWidth===w) return; w=innerWidth; clearTimeout(t); t=setTimeout(function(){ trace(false); },150); }); w=innerWidth;
  /* onglet courant visible sur téléphone */
  var on=document.querySelector('.tj-tabs [aria-current]'); if(on) on.parentNode.scrollLeft=on.offsetLeft-on.parentNode.offsetLeft-60;
  document.addEventListener('DOMContentLoaded',function(){ if(!cle) trace(true); });
})();
