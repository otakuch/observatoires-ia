/* Trajectoires·ia · roue des compétences, niveau actuel et niveau visé.
   Commune aux exemples et au tableau de bord personnel. */
(function(){
  var SH={ qualite:'Contrôle de l’IA', regles:'Règles d’usage', complexe:'Cas complexes', relation:'Relation, conseil', tutorat:'Tutorat', referent:'Référent IA', processus:'Processus', donnees:'Données', projet:'Projet', securite:'Équipements' };
  function esc(v){ return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  /* roue : le rayon porte la valeur, la part visée est dessinée derrière la part actuelle */
  function dessin(m,L){
    var n=L.length, R=150, cx=300, cy=196, s='';
    if(!n) return '<p>Aucune compétence dans cette catégorie.</p>';
    function pt(a,r){ return [(cx+r*Math.sin(a)).toFixed(1),(cy-r*Math.cos(a)).toFixed(1)]; }
    function arc(a,b,v){ var r=R*v/m.max; if(r<=0) return ''; if(b-a>6.28) return 'M'+cx+' '+(cy-r)+'A'+r+' '+r+' 0 1 1 '+cx+' '+(cy+r)+'A'+r+' '+r+' 0 1 1 '+cx+' '+(cy-r)+'Z'; var p=pt(a,r), q=pt(b,r); return 'M'+cx+' '+cy+'L'+p+'A'+r+' '+r+' 0 '+(b-a>Math.PI?1:0)+' 1 '+q+'Z'; }
    s+=[1,2,3,4,5].map(function(i){ return '<circle class="xp-ring'+(i===5?' o':'')+'" cx="'+cx+'" cy="'+cy+'" r="'+R*i/5+'"/>'; }).join('');
    s+=L.map(function(w,i){ var a=i*2*Math.PI/n, b=(i+1)*2*Math.PI/n, c=(a+b)/2, l=pt(c,R+16), sx=Math.sin(c), an=Math.abs(sx)<.2?'middle':sx>0?'start':'end', y=+l[1]-Math.cos(c)*6;
      var t=w.full+' : '+m.fmt(w.a)+' aujourd’hui, '+m.fmt(w.b)+' visé';
      return '<g class="xp-w" id="w'+i+'"'+(m.fixe?'':' tabindex="0"')+' role="img" aria-label="'+esc(t)+'" data-tip="'+esc(t)+'"><path class="t" d="'+arc(a,b,w.b)+'"/><path class="n" d="'+arc(a,b,w.a)+'"/><path class="hit" d="'+arc(a,b,m.max)+'"/><text x="'+l[0]+'" y="'+y.toFixed(1)+'" text-anchor="'+an+'"><tspan x="'+l[0]+'">'+esc(w.n)+'</tspan><tspan class="v" x="'+l[0]+'" dy="16">'+w.a+' → '+w.b+(m.max===100?' %':'')+'</tspan></text><text class="num" x="'+pt(c,R+20)[0]+'" y="'+(+pt(c,R+20)[1]+8)+'" text-anchor="middle" aria-hidden="true">'+(i+1)+'</text></g>'; }).join('');
    s+=[1,2,3,4,5].map(function(i){ return '<text class="xp-ax" x="'+cx+'" y="'+(cy-R*i/5+12)+'" text-anchor="middle">'+m.ax(i)+'</text>'; }).join('');
    return '<div class="xp-wheel"><svg viewBox="0 0 600 396" role="group" aria-label="'+esc(m.wt)+'">'+s+'</svg></div><ol class="xp-wl">'+L.map(function(w){ return '<li><span>'+esc(w.n)+'</span><b>'+w.a+' → '+w.b+(m.max===100?' %':'')+'</b></li>'; }).join('')+'</ol>';
  }
  window.TJRoue={ noms:SH, dessin:dessin };
})();
