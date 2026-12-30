/* observatoire[s]·ia · mesure d'audience, seulement avec l'accord du visiteur
   Usage : <script src="assets/mesure.js" data-ga="G-XXXX"></script>
   Avant l'accord, et après un refus : aucun appel à Google, aucun cookie de mesure.
   Le choix est gardé 6 mois dans le navigateur (obs-mesure) et se change en bas de page. */
(function(){
  var me=document.currentScript, ID=me&&me.getAttribute('data-ga'), K='obs-mesure', on=false;
  /* les pages appellent gtag('event', …) : sans accord, l'appel ne fait rien */
  window.gtag=function(){ if(on) window.dataLayer.push(arguments); };
  function lire(){ try{ var v=JSON.parse(localStorage.getItem(K)||'null'); return v&&Date.now()-v.t<183*864e5?v.c:null; }catch(e){ return null; } }
  function noter(c){ try{ localStorage.setItem(K,JSON.stringify({ c:c, t:Date.now() })); }catch(e){} }
  function charger(){ if(on||!ID) return; on=true; window.dataLayer=window.dataLayer||[]; window['ga-disable-'+ID]=false; gtag('js',new Date()); gtag('config',ID);
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+ID; document.head.appendChild(s); }
  function effacer(){ on=false; if(ID) window['ga-disable-'+ID]=true; var h=location.hostname.split('.');
    document.cookie.split(';').forEach(function(c){ var n=c.split('=')[0].trim(); if(!/^_ga/.test(n)) return; document.cookie=n+'=;path=/;max-age=0'; for(var i=0;i<h.length-1;i++) document.cookie=n+'=;path=/;max-age=0;domain=.'+h.slice(i).join('.'); }); }
  if(lire()==='oui') charger();
  var TX={ fr:['Mesure d’audience','Nous aimerions compter les visites avec Google Analytics, qui dépose des cookies. Sans votre accord, rien n’est envoyé. Le site fonctionne de la même façon dans les deux cas.','Refuser','Accepter','Modifier mon choix sur la mesure d’audience'],
    en:['Audience measurement','We would like to count visits with Google Analytics, which sets cookies. Without your consent, nothing is sent. The site works the same either way.','Decline','Accept','Change my audience measurement choice'] };
  function css(){ if(document.getElementById('obs-mesure-css')) return; var s=document.createElement('style'); s.id='obs-mesure-css';
    s.textContent='.obs-mes{position:fixed;left:16px;right:16px;bottom:16px;z-index:9000;max-width:560px;box-sizing:border-box;background:#fff;color:#1A1D21;border:1px solid #A9C9E0;border-radius:14px;box-shadow:0 12px 32px rgba(16,52,84,.25);padding:16px 18px;font:14px/21px Figtree,Arial,sans-serif;text-align:left}.obs-mes strong{display:block;font-size:15px;color:#103454}.obs-mes p{margin:4px 0 12px;font:inherit;color:#3B4450}.obs-mes div{display:flex;flex-wrap:wrap;gap:10px}.obs-mes button{flex:1 1 130px;min-height:44px;border-radius:999px;border:1px solid #186BA8;background:#fff;color:#186BA8;font:600 14px/20px Figtree,Arial,sans-serif;cursor:pointer}.obs-mes button:hover{background:#E8F2FA}.obs-mes button:focus-visible,.obs-mes-lien:focus-visible{outline:2px solid #103454;outline-offset:2px}.obs-mes-lien{display:block;margin:12px auto;padding:8px 12px;min-height:36px;background:transparent;border:0;color:inherit;font:13px/19px Figtree,Arial,sans-serif;text-decoration:underline;cursor:pointer}html[data-theme="dark"] .obs-mes{background:#0F2A44;border-color:#30709C}html[data-theme="dark"] .obs-mes strong{color:#fff}html[data-theme="dark"] .obs-mes p{color:#D9E4F2}html[data-theme="dark"] .obs-mes button{background:transparent;color:#B7DDF5;border-color:#6EB7E5}@media print{.obs-mes,.obs-mes-lien{display:none!important}}';
    document.head.appendChild(s); }
  function demander(foc){ if(document.querySelector('.obs-mes')) return; var t=TX[document.documentElement.lang==='en'?'en':'fr'], d=document.createElement('section'); d.className='obs-mes'; d.setAttribute('aria-label',t[0]);
    d.innerHTML='<strong>'+t[0]+'</strong><p>'+t[1]+'</p><div><button type="button" data-c="non">'+t[2]+'</button><button type="button" data-c="oui">'+t[3]+'</button></div>';
    d.addEventListener('click',function(e){ var c=e.target.getAttribute&&e.target.getAttribute('data-c'); if(!c) return; noter(c); if(c==='oui') charger(); else effacer(); d.remove(); });
    document.body.appendChild(d); if(foc) d.querySelector('button').focus(); }
  function pret(){ if(!ID||window.top!==window.self) return; css(); var t=TX[document.documentElement.lang==='en'?'en':'fr'], f=document.querySelectorAll('footer'), b=document.createElement('button');
    b.type='button'; b.className='obs-mes-lien'; b.textContent=t[4]; b.addEventListener('click',function(){ demander(true); });
    (f.length?f[f.length-1]:document.querySelector('main')||document.body).appendChild(b); if(!lire()) demander(false); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',pret); else pret();
})();
