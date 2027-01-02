/* Trajectoires·ia · nature des mesures
   Seules les notes tirées d'un chiffre publié métier par métier (Eloundou et al., OIT, Massenkoff &
   McCrory / Anthropic, Tufts) entrent dans la fourchette et la moyenne. Les autres sources restent
   listées comme contexte, sans note. Même règle que notePubliee() et usageSeul() dans ch/index.html et fr/index.html :
   un métier dont tous les chiffres mesurent l'usage déjà observé reste « n.d. », ces chiffres passent en contexte. Les autres grandeurs gardent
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
  function publiee(s){ return s[1]<=10&&/^(Eloundou et al\.|Gmyrek et al\.|ILO WP140|Massenkoff & McCrory|Anthropic Economic Index déc|Digital Planet · Tufts)/.test(s[2])&&!/ · source à confirmer$/.test(s[2]); }
  function obs(s){ return /^(Massenkoff|Anthropic)/.test(s[2]); }
  function notes(S){ var N=S.filter(publiee); return N.every(obs)?[]:N; }
  window.TJMes={ type:type, publiee:publiee, notes:notes,
    /* chiffres d'usage observé d'un métier qui n'a rien d'autre, sinon liste vide */
    usage:function(S){ var N=S.filter(publiee); return notes(S).length?[]:N; },
    contexte:function(S){ var N=notes(S); return S.filter(function(s){ return s[1]<=10&&N.indexOf(s)<0; }).map(function(s){ return { tier:'T'+s[0], cite:(publiee(s)?'Usage observé, '+fr(s[1])+' sur 10 : ':'')+s[2]+(s[3]&&s[2].indexOf(s[3])<0?' ('+s[3]+')':'') }; }); },
    autres:function(S){ return S.filter(function(s){ return s[1]>10; }).map(function(s){ var t=TYPES[type(s)]||{ n:'Autre mesure', u:String, x:'unité à préciser' }; return { nom:t.n, val:t.u(fr(s[1])), ex:t.x, cite:s[2]+(s[3]?' ('+s[3]+')':''), tier:'T'+s[0] }; }); },
    /* Tufts : le score publié est sur 100, la note retenue tient compte d'une correction */
    precision:function(s){ var m=/score (\d+)\/100/.exec(s[2]); return m&&/correction geo/.test(s[2])?'Score publié : '+m[1]+' sur 100 (États-Unis). Note retenue par l’observatoire après correction : '+fr(s[1])+' sur 10.':''; } };
})();
