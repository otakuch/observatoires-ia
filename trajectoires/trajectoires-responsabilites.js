/* Trajectoires·ia · responsabilités nouvelles rendues possibles par le temps libéré
   Catalogue commun à la fiche métier et aux trois tableaux de bord. Lecture qualitative
   de l'observatoire : le classement vient de règles (profil, tendance du métier, IA en
   concurrence, frictions), pas d'une étude par métier. */
(function(){
  /* id : nom, ce que c'est, compétence à former, premier pas, à négocier */
  var R={
    qualite:{ n:"Contrôle qualité des résultats de l’IA", q:"Vérifier ce que l’IA produit, relever les erreurs et décider de ce qui peut être diffusé ou utilisé.", s:"Vérification et correction des sorties d’IA", p:"Relire un échantillon chaque semaine et tenir un registre des erreurs.", o:"Un droit d’arrêt quand la qualité n’est pas au rendez-vous." },
    regles:{ n:"Garant des règles d’usage de l’IA", q:"Dire quels usages sont permis, avec quelles données, et qui répond d’une décision assistée.", s:"Règles d’usage, protection des données et AI Act", p:"Lister les outils déjà utilisés et les données qui y entrent.", o:"Un mandat écrit et un accès direct à la direction ou au juridique." },
    complexe:{ n:"Prise en charge des cas complexes", q:"Traiter les exceptions, les litiges et les situations que l’automatisation renvoie aux humains.", s:"Résolution de cas complexes et arbitrage", p:"Repérer les dix cas les plus difficiles du trimestre et en tirer une méthode.", o:"Un niveau de décision plus élevé, sans validation systématique." },
    relation:{ n:"Relation et conseil", q:"Passer plus de temps avec les clients, les usagers ou les collègues : écouter, expliquer, conseiller.", s:"Écoute, conseil et entretien", p:"Réserver un créneau fixe par semaine à des échanges de fond.", o:"Des objectifs qui valorisent la qualité de la relation, pas le seul volume." },
    tutorat:{ n:"Tutorat et transmission", q:"Former les débutants aux tâches que l’IA fait désormais à leur place, pour que le savoir-faire ne se perde pas.", s:"Tutorat et formation en situation de travail", p:"Accompagner une personne sur une tâche de cœur, d’abord sans IA, puis avec.", o:"Du temps de tutorat inscrit au planning et reconnu dans l’évaluation." },
    referent:{ n:"Référent IA de l’équipe", q:"Tester les outils, partager ce qui marche et aider les collègues à s’en servir.", s:"Usages de l’IA dans le métier et animation d’équipe", p:"Tester l’IA sur deux tâches réelles et présenter gains et limites à l’équipe.", o:"Un temps dédié et un accès aux outils validés." },
    processus:{ n:"Amélioration des façons de travailler", q:"Revoir l’enchaînement des tâches : supprimer l’inutile, clarifier qui fait quoi, placer le contrôle humain au bon endroit.", s:"Analyse des processus et conduite du changement", p:"Décrire un processus de bout en bout et y repérer une étape à supprimer.", o:"La possibilité de modifier réellement le processus, pas seulement de le commenter." },
    donnees:{ n:"Analyse et aide à la décision", q:"Interpréter les données et les prévisions, puis formuler une recommandation que quelqu’un peut assumer.", s:"Lecture critique des données et des prévisions", p:"Compléter un tableau de bord existant par une page de recommandations.", o:"Une place dans la réunion où la décision se prend." },
    projet:{ n:"Nouveau service ou projet", q:"Utiliser le temps retrouvé pour ouvrir un service, une offre ou un projet que l’on remettait faute de temps.", s:"Conduite de projet et expérimentation", p:"Choisir une idée reportée et la tester à petite échelle pendant six semaines.", o:"Un budget d’essai et le droit de conclure que l’idée ne marche pas." },
    securite:{ n:"Sécurité et suivi des équipements", q:"Superviser les machines et les systèmes automatisés, prévenir les pannes et les accidents.", s:"Supervision d’équipements automatisés et prévention", p:"Suivre un équipement pendant un mois : arrêts, causes, incidents évités.", o:"Une habilitation et une formation du fournisseur." }
  };
  var ORDER=['qualite','regles','complexe','relation','tutorat','referent','processus','donnees','projet','securite'];
  var REG=['SAN','ORD','FIN','JUS','RH','EDU','SEC','DAT','AUT','TRA','NOR'];
  /* raison par défaut quand aucune règle propre au métier ne s'applique */
  var DEF={ qualite:"Tout résultat produit par une IA a besoin d’une personne qui en répond.", regles:"Même sans règle propre au métier, l’équipe a besoin de repères communs.", complexe:"Le temps retrouvé peut aller aux situations qui demandent du jugement.",
    relation:"Le temps retrouvé peut aller aux échanges que l’urgence repousse.", tutorat:"Un savoir-faire qui se transmet reste dans l’équipe.", referent:"Une équipe adopte mieux un outil quand un collègue l’accompagne.",
    processus:"Automatiser une étape inutile ne la rend pas utile : mieux vaut revoir l’ensemble.", donnees:"Les données ne décident pas seules : il faut les lire et les discuter.", projet:"C’est l’occasion de tester ce que l’on remet faute de temps.", securite:"Un équipement automatisé demande un suivi régulier." };
  /* job : { c : IA en concurrence, f : codes de friction, t : tendance } */
  function rank(job,profil){
    var c=job.c||'', f=job.f||[], t=job.t||'T', sc={}, why={};
    function add(id,n,w){ sc[id]=(sc[id]||0)+n; if(w&&!(why[id]&&why[id].n>=n)) why[id]={n:n,w:w}; }
    ORDER.forEach(function(id){ sc[id]=0; });
    var lead=c.charAt(0), phys=c.indexOf('R')>=0||(f.indexOf('PHY')>=0&&f.indexOf('EQU')>=0);
    /* tendance */
    if(t==='C'){ add('complexe',3,"Les tâches standardisées partent en premier : la valeur se déplace vers les exceptions."); add('qualite',3,"Plus l’IA produit, plus il faut quelqu’un pour répondre du résultat."); }
    if(t==='M'){ add('qualite',3,"Dans ce métier, la valeur se déplace vers la validation."); add('processus',2,"Le contenu du poste se recompose : autant participer à le redessiner."); }
    if(t==='T'){ add('referent',2,"Le métier reste, les outils changent : l’équipe a besoin d’un relais."); add('projet',2,"Le métier reste solide : le temps retrouvé peut ouvrir autre chose."); }
    if(t==='R'){ add('tutorat',2,"Le cœur du métier repose sur un savoir-faire qui se transmet en situation."); add('projet',1,"Le cœur du métier reste humain : l’IA allège surtout l’administratif."); }
    /* frictions */
    if(f.some(function(k){ return REG.indexOf(k)>=0; })) add('regles',profil==='debut'?0:3,"Ce métier est encadré par des règles précises : quelqu’un doit en répondre.");
    if(f.indexOf('ERR')>=0) add('qualite',2,"Une erreur coûte cher dans ce métier : le contrôle humain est indispensable.");
    if(f.indexOf('REL')>=0) add('relation',4,"La confiance est au cœur de la valeur rendue, et l’IA la remplace mal.");
    if(f.indexOf('PEN')>=0) add('tutorat',2,"La main-d’œuvre manque : former vite de nouveaux arrivants a de la valeur.");
    if(f.indexOf('LAN')>=0) add('relation',1,"Les nuances de langue et de culture restent mal couvertes par les outils.");
    /* IA en concurrence */
    if(c.indexOf('P')>=0) add('donnees',c.charAt(0)==='P'?4:2,"L’IA prévoit, mais quelqu’un doit interpréter et recommander.");
    if(c.indexOf('A')>=0) add('processus',2,"Des agents peuvent enchaîner les étapes : il faut décider lesquelles leur confier.");
    if(phys) add('securite',lead==='R'?5:3,"Des machines entrent dans le travail : leur supervision devient un rôle à part entière.");
    if(phys&&f.indexOf('ERR')<0){ sc.qualite-=2; }
    /* profil */
    if(profil==='debut'){ add('referent',3,"En début de carrière, maîtriser tôt les outils vous rend utile à toute l’équipe."); sc.tutorat-=4; sc.regles-=2; sc.projet-=1; }
    else if(profil==='senior'){ add('tutorat',5,"Votre expérience est ce que l’IA capture le moins : elle se transmet."); sc.regles+=1; sc.complexe+=1; sc.referent-=2; }
    else { sc.processus+=1; add('projet',2,"Vous connaissez assez le métier pour lancer ce que l’équipe remet à plus tard."); }
    return ORDER.slice().sort(function(a,b){ return sc[b]-sc[a]||ORDER.indexOf(a)-ORDER.indexOf(b); }).map(function(id){
      var r=R[id]; return { id:id, n:r.n, q:r.q, s:r.s, p:r.p, o:r.o, why:why[id]?why[id].w:DEF[id] }; });
  }
  window.TJResp={ all:R, order:ORDER, rank:rank };
})();
