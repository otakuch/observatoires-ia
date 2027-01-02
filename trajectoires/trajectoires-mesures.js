/* Trajectoires·ia · nature des mesures
   Seules les notes d'exposition sur 10 entrent dans la fourchette. Les autres grandeurs gardent
   leur unité d'origine et s'affichent à part : jamais de conversion, jamais de moyenne entre elles.
   Une source est un tableau [niveau, valeur, référence, année]. */
(function(){
  var TYPES={
    part:{ n:'Part de tâches à risque', u:function(v){ return v+' %'; }, x:'part des tâches de la famille de métiers, pas une note sur 10' },
    prime:{ n:'Valeur accordée au travail humain', u:function(v){ return '+'+v+' %'; }, x:'supplément de prix pour une œuvre humaine : ce n’est pas une exposition à l’IA' }
  };
  function fr(v){ return String(v).replace('.',','); }
  /* null : note comparable, sur 10 */
  function type(s){ if(s[1]<=10) return null; if(/prime|premium/i.test(s[2])) return 'prime'; if(/t[âa]ches à risque|tâches|Coface/i.test(s[2])&&s[1]<=100) return 'part'; return null; }
  window.TJMes={ type:type,
    notes:function(S){ return S.filter(function(s){ return s[1]<=10; }); },
    autres:function(S){ return S.filter(function(s){ return s[1]>10; }).map(function(s){ var t=TYPES[type(s)]||{ n:'Autre mesure', u:String, x:'unité à préciser' }; return { nom:t.n, val:t.u(fr(s[1])), ex:t.x, cite:s[2]+(s[3]?' ('+s[3]+')':''), tier:'T'+s[0] }; }); },
    /* Tufts : le score publié est sur 100, la note retenue tient compte d'une correction */
    precision:function(s){ if(/ · source à confirmer$/.test(s[2])) return 'Note non vérifiée à ce jour : la citation ne permet pas de retrouver le document, ou celui-ci ne donne pas de note par métier.'; var m=/score (\d+)\/100/.exec(s[2]); return m&&/correction geo/.test(s[2])?'Score publié : '+m[1]+' sur 100 (États-Unis). Note retenue par l’observatoire après correction : '+fr(s[1])+' sur 10.':''; } };
})();
