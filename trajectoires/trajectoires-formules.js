/* Trajectoires·ia · section Formules : rythme de paiement, monnaie et inscription « Me prévenir ».
   Sans JavaScript, la page affiche les prix annuels en CHF écrits dans index.html. */
(function(){
  var box=document.getElementById('formules'), sw=document.getElementById('fo-sw'), form=document.getElementById('fo-form');
  if(!box||!sw||!form) return;
  var NB='\u00a0', cy='a', cur='CHF';
  /* prix : même montant en CHF et en EUR */
  var P={
    perso:{ m:['9','par mois','Sans engagement, toutes taxes comprises.'], a:['79','par an','Soit 6,58 @ par mois, toutes taxes comprises.'] },
    equipe:{ m:['79','par mois','Sans engagement, hors taxes, jusqu’à 10 personnes.'], a:['790','par an','Soit 65,83 @ par mois, hors taxes, jusqu’à 10 personnes.'] },
    orga:{ a:['dès 390','par mois','Facturé 4'+NB+'680 @ par an, hors taxes. Jusqu’à 250 personnes, sur devis au-delà.'] }
  };
  function draw(){
    Object.keys(P).forEach(function(k){
      var c=box.querySelector('[data-f="'+k+'"]'), p=P[k][cy]||P[k].a;
      c.querySelector('.fo-price b').textContent=p[0]+NB+cur;
      c.querySelector('.fo-price span').textContent=p[1];
      c.querySelector('.fo-price + .tb-note').textContent=p[2].replace(' @',NB+cur);
    });
    box.querySelectorAll('[data-cur]').forEach(function(e){ e.textContent=cur; });
    sw.querySelectorAll('button').forEach(function(b){ b.setAttribute('aria-pressed',String((b.getAttribute('data-cy')||b.getAttribute('data-mon'))===(b.hasAttribute('data-cy')?cy:cur))); });
  }
  sw.hidden=false;
  sw.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; if(b.hasAttribute('data-cy')) cy=b.getAttribute('data-cy'); else cur=b.getAttribute('data-mon'); draw(); });
  try{ if(localStorage.getItem('oia-pays')==='FR'){ cur='EUR'; } }catch(e){}
  draw();

  var choix=document.getElementById('fo-choix'), mail=document.getElementById('fo-mail'), msg=document.getElementById('fo-msg'), btn=form.querySelector('button');
  function dire(t,c){ msg.className='fo-msg'+(c?' '+c:''); msg.textContent=t; }
  box.addEventListener('click',function(e){ var a=e.target.closest('[data-prev]'); if(!a) return; e.preventDefault(); choix.value=a.getAttribute('data-prev'); dire('');
    var r=matchMedia('(prefers-reduced-motion: reduce)').matches; document.getElementById('prevenir').scrollIntoView({behavior:r?'auto':'smooth',block:'center'}); mail.focus({preventScroll:true}); });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var v=mail.value.trim(), f=choix.value;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){ mail.setAttribute('aria-invalid','true'); dire('Adresse e-mail invalide. Vérifiez-la, par exemple prenom.nom@entreprise.ch.','ko'); mail.focus(); return; }
    mail.removeAttribute('aria-invalid'); btn.disabled=true; dire('Inscription en cours…');
    window.obsMailchimp.subscribe({ EMAIL:v, tags:window.obsMailchimp.TAG_TRAJECTOIRES, SOURCE:'Formule '+f },function(st,url){
      btn.disabled=false;
      if(st==='ok') dire('Demande enregistrée. Si vous recevez un e-mail de confirmation, cliquez sur son lien pour la valider.','ok');
      else if(st==='captcha'){ dire('Il reste une étape : Mailchimp vérifie que vous êtes une vraie personne.','ko'); window.obsMailchimp.lien(msg,'Terminer mon inscription →',url); }
      else if(st==='deja'){ /* Mailchimp ne met pas à jour un contact existant : la formule choisie serait perdue */
        dire('Cette adresse est déjà inscrite chez nous. Pour signaler votre intérêt pour cette formule, envoyez-nous un mot :','ko');
        window.obsMailchimp.lien(msg,'écrire à sayhi@naullynicolas.ch','mailto:sayhi@naullynicolas.ch?subject='+encodeURIComponent('Me prévenir : formule '+f)); }
      else if(st==='email') dire('Adresse e-mail refusée. Vérifiez-la, par exemple prenom.nom@entreprise.ch.','ko');
      else dire('L’inscription n’a pas abouti. Réessayez dans un instant ou écrivez à sayhi@naullynicolas.ch.','ko');
      if((st==='ok'||st==='captcha'||st==='deja')&&typeof gtag==='function') gtag('event','interet_formule',{formule:f,rythme:cy,monnaie:cur});
    });
  });
})();
