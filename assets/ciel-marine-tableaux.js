/* ====================================================================
   CIEL & MARINE · treemap commun /ch/ et /fr/ · v1.0 · 9 décembre 2026
   Source canonique : assets/ciel-marine-tableaux.js
   Injecté tel quel en fin de <body> de ch/index.html et fr/index.html
   par tools/inject_tableaux.py, entre marqueurs.

   Remplace le dessin du treemap des deux pages par une seule fonction,
   pour que les deux pays affichent exactement le même niveau de détail :
     niveau 1 · domaines : nom, score moyen, nombre de métiers, « détail »
     niveau 2 · métiers  : nom, score pondéré
   Couleur : échelle orange d'exposition Ciel & Marine (--exp-1 à 5),
   alignée sur les cinq classes de la légende (0-2, 3-4, 5-6, 7-8, 9-10).
   Ne lit que les variables globales déjà présentes dans les deux pages
   (fil, tmMode, tmDomain, sel, getWScore, tmDrillInto, showPopup, DN).
   Aucune donnée n'est modifiée.
   ==================================================================== */
(function(){
  "use strict";
  if(typeof d3==="undefined"||typeof getWScore!=="function")return;

  /* Couleur des tuiles de domaine : "exp" (score moyen, orange) ou
     "domain" (couleurs historiques DC). Choix de charte, voir la PR. */
  var DOMAIN_FILL="exp";

  var EXP=["#FFF1DD","#FFD49A","#FFAE4D","#E67E00","#8F4A00"];
  var INK_LIGHT=["#8C7A5B","#B26B00","#C25400","#A33F00","#7A2E00"]; /* texte sur fond clair */
  var INK_DARK =["#C9B690","#FFC266","#FFAE4D","#FF8A3D","#FF6A2A"];  /* texte sur fond sombre */
  var NAVY="#103454";

  function step(s){s=+s||0;return s<2.5?0:s<4.5?1:s<6.5?2:s<8.5?3:4;}
  function isDark(){return document.documentElement.getAttribute("data-theme")==="dark";}
  function fill(s){return s==null?(isDark()?"#3A4654":"#D5DBE2"):EXP[step(s)];}
  function inkOn(s){if(s==null)return isDark()?"#FFFFFF":"#1A1D21";return step(s)<4?"#1A1D21":"#FFFFFF";}

  /* scCol sert au texte, aux pastilles et aux barres posés sur la surface :
     on lui donne une rampe orange lisible (contraste 4.5:1 en clair). */
  window.scCol=function(s){if(s==null)return isDark()?"#A9B6C6":"#566373";return (isDark()?INK_DARK:INK_LIGHT)[step(s)];};
  window.scFill=fill;

  var LANG={
    fr:{jobs:"métiers",avg:"moy.",detail:"détail",back:"Tous les domaines"},
    de:{jobs:"Berufe",avg:"Ø",detail:"Details",back:"Alle Bereiche"},
    it:{jobs:"professioni",avg:"media",detail:"dettaglio",back:"Tutti i settori"},
    en:{jobs:"occupations",avg:"avg.",detail:"detail",back:"All sectors"}
  };
  function L(k){var l=(typeof CUR_LANG!=="undefined"&&LANG[CUR_LANG])?CUR_LANG:"fr";return LANG[l][k];}
  function domName(c){
    if(typeof getDN==="function")return getDN(c);
    return (typeof DN!=="undefined"&&DN[c])||c;
  }

  function wrapText(text,maxCh,maxLines){
    var words=String(text).split(" "),lines=[],cur="";
    words.forEach(function(w){
      var t=cur?cur+" "+w:w;
      if(t.length<=maxCh){cur=t;}
      else{if(cur)lines.push(cur);cur=w.length>maxCh?w.substring(0,maxCh-1)+"…":w;}
    });
    if(cur)lines.push(cur);
    if(lines.length>maxLines){lines=lines.slice(0,maxLines);var last=lines[maxLines-1];lines[maxLines-1]=(last.length>=maxCh?last.substring(0,maxCh-1):last)+"…";}
    return lines;
  }

  function cmTreemap(){
    var wrap=document.getElementById("cwrap"),svg=document.getElementById("ssvg");
    if(!wrap||!svg)return;
    svg.innerHTML="";
    var data=(typeof fil!=="undefined"&&fil)||[];
    if(!data.length){svg.setAttribute("viewBox","0 0 200 120");svg.style.height="120px";return;}

    var W=Math.max(200,wrap.clientWidth||wrap.getBoundingClientRect().width||window.innerWidth||360);
    var hc=wrap.clientHeight,hb=wrap.getBoundingClientRect().height,hv=window.innerHeight-wrap.getBoundingClientRect().top;
    var H=Math.max(260,hc>60?hc:(hb>60?hb:(hv>60?hv:480)));
    svg.setAttribute("viewBox","0 0 "+W+" "+H);
    svg.setAttribute("preserveAspectRatio","xMidYMid meet");
    svg.setAttribute("width",W);svg.setAttribute("height",H);
    svg.style.cssText="width:100%;height:"+H+"px;display:block;";
    svg.setAttribute("role","img");

    var g=d3.select(svg),n=0;
    function clip(x,y,w,h){
      var id="cmclip-"+(n++);
      g.append("clipPath").attr("id",id).append("rect").attr("x",x+1).attr("y",y+1).attr("width",Math.max(0,w-2)).attr("height",Math.max(0,h-2));
      return g.append("g").attr("clip-path","url(#"+id+")");
    }
    function hit(x,y,w,h,label,act){
      g.append("rect").attr("x",x).attr("y",y).attr("width",w).attr("height",h).attr("rx",4)
        .attr("fill","transparent").style("cursor","pointer")
        .attr("tabindex",0).attr("role","button").attr("aria-label",label)
        .on("mouseenter focus",function(){d3.select(this).attr("fill","rgba(16,52,84,0.12)");})
        .on("mouseleave blur",function(){d3.select(this).attr("fill","transparent");})
        .on("click",act)
        .on("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();act(e);}});
    }
    function text(tg,x,y,str,size,weight,color,opacity){
      tg.append("text").attr("x",x).attr("y",y).attr("text-anchor","middle").attr("dominant-baseline","middle")
        .style("font-size",size+"px").style("font-weight",weight).attr("fill",color)
        .attr("fill-opacity",opacity==null?1:opacity).attr("pointer-events","none").text(str);
    }

    if(typeof tmMode==="undefined"||tmMode==="domain"){
      /* ── Niveau 1 · domaines ── */
      var groups=d3.groups(data,function(j){return j.d;}).map(function(e){
        var jobs=e[1];
        return {code:e[0],jobs:jobs,count:jobs.length,
          eff:jobs.reduce(function(s,j){return s+(j.eff||1000);},0),
          avg:moyScores(jobs)};
      });
      var root=d3.hierarchy({children:groups}).sum(function(d){return d.eff||0;}).sort(function(a,b){return b.value-a.value;});
      d3.treemap().size([W,H]).paddingOuter(3).paddingInner(3).round(true)(root);
      svg.setAttribute("aria-label","Treemap des domaines, surface proportionnelle aux effectifs, couleur selon le score moyen d'exposition");

      root.leaves().forEach(function(node){
        var d=node.data,x=node.x0,y=node.y0,w=Math.max(0,node.x1-node.x0),h=Math.max(0,node.y1-node.y0);
        if(w<6||h<6)return;
        var bg,ink;
        if(DOMAIN_FILL==="domain"&&typeof DC!=="undefined"){bg=DC[d.code]||"#647092";ink="#FFFFFF";}
        else{bg=fill(d.avg);ink=inkOn(d.avg);}
        g.append("rect").attr("x",x).attr("y",y).attr("width",w).attr("height",h).attr("rx",4).attr("fill",bg);
        var name=domName(d.code),label=name+" · "+L("avg")+" "+scTxt(d.avg)+" · "+d.count+" "+L("jobs");
        if(w>=30&&h>=22){
          var pad=8,avail=w-pad*2,fs=avail>150?14:avail>90?13:avail>55?12:11;
          var maxCh=Math.max(3,Math.floor(avail/(fs*0.56))),lh=Math.round(fs*1.3);
          var showAvg=h>52&&w>56,showCount=h>72&&w>56;
          var extra=(showAvg?17:0)+(showCount?16:0);
          var lines=wrapText(name,maxCh,3);
          while(lines.length>1&&lines.length*lh+extra+pad*2>h)lines.pop();
          if(showCount&&lines.length*lh+extra+pad*2>h){showCount=false;extra-=16;}
          if(showAvg&&lines.length*lh+extra+pad*2>h){showAvg=false;extra-=17;}
          var block=lines.length*lh+extra,y0=y+Math.max(pad+fs/2,Math.round((h-block)/2)+lh/2);
          var tg=clip(x,y,w,h);
          lines.forEach(function(line,i){text(tg,x+w/2,y0+i*lh,line,fs,700,ink);});
          var yy=y0+lines.length*lh-lh/2+10;
          if(showAvg){text(tg,x+w/2,yy,L("avg")+" "+scTxt(d.avg)+"",13,600,ink,.9);yy+=16;}
          if(showCount){text(tg,x+w/2,yy,d.count+" "+L("jobs"),12.5,500,ink,.78);}
          if(w>110&&h>96){
            tg.append("text").attr("x",x+w-8).attr("y",y+h-8).attr("text-anchor","end")
              .style("font-size","11px").style("font-weight","600").attr("fill",ink).attr("fill-opacity",.6)
              .attr("pointer-events","none").text(L("detail")+" ›");
          }
        }
        hit(x,y,w,h,label,function(){tmDrillInto(d.code);});
      });
    } else {
      /* ── Niveau 2 · métiers du domaine ── */
      var jobs=data.filter(function(j){return j.d===tmDomain;});
      if(!jobs.length){if(typeof tmBack==="function")tmBack();return;}
      var r2=d3.hierarchy({children:jobs}).sum(function(d){return d.eff||1000;}).sort(function(a,b){return b.value-a.value;});
      d3.treemap().size([W,H]).paddingOuter(3).paddingInner(2).round(true)(r2);
      svg.setAttribute("aria-label","Treemap des métiers du domaine "+domName(tmDomain)+", couleur selon le score pondéré");

      r2.leaves().forEach(function(node){
        var job=node.data,x=node.x0,y=node.y0,w=Math.max(0,node.x1-node.x0),h=Math.max(0,node.y1-node.y0);
        if(w<4||h<4)return;
        var ws=getWScore(job),selected=(typeof sel!=="undefined"&&job===sel);
        var bg=selected?NAVY:fill(ws),ink=selected?"#FFFFFF":inkOn(ws);
        g.append("rect").attr("x",x).attr("y",y).attr("width",w).attr("height",h).attr("rx",3).attr("fill",bg)
          .attr("stroke",selected?"#43A5E4":"none").attr("stroke-width",selected?2:0);
        if(w>=30&&h>=20){
          var pad=6,avail=w-pad*2,fs=avail>160?14:avail>95?13:avail>55?12:11;
          var maxCh=Math.max(3,Math.floor(avail/(fs*0.56))),lh=Math.round(fs*1.3);
          var showScore=h>42&&w>40,extra=showScore?17:0;
          var lines=wrapText(job.l,maxCh,3);
          while(lines.length>1&&lines.length*lh+extra+pad*2>h)lines.pop();
          if(showScore&&lines.length*lh+extra+pad*2>h){showScore=false;extra=0;}
          var block=lines.length*lh+extra,y0=y+Math.max(pad+fs/2,Math.round((h-block)/2)+lh/2);
          var tg=clip(x,y,w,h);
          lines.forEach(function(line,i){text(tg,x+w/2,y0+i*lh,line,fs,fs>=13?700:600,ink);});
          if(showScore)text(tg,x+w/2,y0+lines.length*lh-lh/2+10,scTxt(ws),13,600,ink,.85);
        }
        hit(x,y,w,h,job.l+" · "+scTxt(ws),function(e){showPopup(job,e);});
      });
    }
  }


  /* Même ligne de contexte dans la barre de retour des deux pays */
  if(typeof tmDrillInto==="function"){
    var _drill=tmDrillInto;
    window.tmDrillInto=function(code){
      _drill(code);
      var jobs=((typeof fil!=="undefined"&&fil)||[]).filter(function(j){return j.d===code;});
      var st=document.getElementById("tm-domain-stats");
      if(st)st.textContent=jobs.length+" "+L("jobs")+" · "+L("avg")+" "+scTxt(moyScores(jobs));
    };
  }

  /* Synthèse absente (valeur 0 dans les données) : on masque le bloc au
     lieu d'afficher « 0 ». Les données ne sont pas modifiées. */
  function hideZero(id){var el=document.getElementById(id);if(!el)return;var t=(el.textContent||"").trim();el.style.display=(t===""||t==="0")?"none":"";}
  ["showPopup","openP"].forEach(function(fn){
    if(typeof window[fn]!=="function")return;
    var orig=window[fn];
    window[fn]=function(){var r=orig.apply(this,arguments);hideZero("pop-summary");hideZero("psum");return r;};
  });


  /* ── Barre du site principal : les deux tableaux de bord font partie du
     site observatoire[s]·ia, avec la même navigation que les autres pages
     (libellés et liens repris de assets/components.js). ── */
  (function siteNav(){
    if(document.getElementById("cmSiteNav"))return;
    var here=/\/fr\/?(index\.html)?$/.test(location.pathname)?"fr":"ch";
    var NAV={
      fr:{home:"Retour à l'accueil",accueil:"Accueil",pays:"Pays",suisse:"Suisse",metiers_ch:"Métiers en Suisse",france:"France",metiers_fr:"Métiers en France",europe:"Europe",comparer:"Comparatifs",trajectoires:"Trajectoires",memos:"Le Dispatch·iA",veille:"Veille",data:"Données",method:"Méthodologie",hypo:"Singularité analogique",about:"À propos",partner:"Partenariats",contact:"Contact",menu:"Ouvrir le menu",close:"Fermer le menu"},
      en:{home:"Back to home",accueil:"Home",pays:"Countries",suisse:"Switzerland",metiers_ch:"Jobs in Switzerland",france:"France",metiers_fr:"Jobs in France",europe:"Europe",comparer:"Comparatives",trajectoires:"Trajectories",memos:"The Dispatch·iA",veille:"Field Report",data:"Open Data",method:"Methodology",hypo:"Analog singularity",about:"About",partner:"Partnerships",contact:"Contact",menu:"Open menu",close:"Close menu"}
    };
    function lg(){return (typeof CUR_LANG!=="undefined"&&CUR_LANG==="en")?"en":"fr";}
    var R="../";
    var PAYS=[["observatoires/suisse.html","suisse"],["ch/","metiers_ch"],["observatoires/france.html","france"],["fr/","metiers_fr"],["observatoires/europe.html","europe"]];
    var MAIN=[["observatoires/comparer.html","comparer"],["trajectoires/index.html","trajectoires"],["briefings.html","memos"],["veille.html","veille"],["donnees.html","data"],["methodologie.html","method",["singularite-analogique.html","hypo"]],["a-propos.html","about"],["partenariats.html","partner"],["contact.html","contact"]];
    function a(h,k,cls){if(k.indexOf("metiers_")===0)cls=(cls?cls+" ":"")+"cms-sub";var cur=(k==="metiers_"+here);return '<a href="'+R+h+'" data-cms="'+k+'"'+(cls||cur?' class="'+(cls||"")+(cur?" current":"")+'"':"")+(cur?' aria-current="page"':"")+'></a>';}
    var nav=document.createElement("nav");
    nav.id="cmSiteNav";nav.className="cms-nav";nav.setAttribute("aria-label","observatoire[s]·ia");
    nav.innerHTML='<div class="cms-inner">'
      +'<a class="cms-logo" href="'+R+'index.html" data-cms-title="home">observatoire<span class="cms-bracket">[s]</span><span class="cms-dot">·</span>ia</a>'
      +'<div class="cms-links">'+a("index.html","accueil")
      +'<div class="cms-dd current"><button type="button" class="cms-dd-btn" aria-haspopup="true" aria-expanded="false"><span data-cms="pays"></span> ▾</button><div class="cms-dd-menu" hidden>'
      +PAYS.map(function(p){return a(p[0],p[1]);}).join("")+'</div></div>'
      +MAIN.map(function(p){return p[2]?'<div class="cms-dd"><button type="button" class="cms-dd-btn" aria-haspopup="true" aria-expanded="false"><span data-cms="'+p[1]+'"></span> ▾</button><div class="cms-dd-menu" hidden>'+a(p[0],p[1])+a(p[2][0],p[2][1])+'</div></div>':a(p[0],p[1]);}).join("")+'</div>'
      +'<button type="button" class="cms-menu-btn" aria-expanded="false" aria-controls="cmSiteMenu"><span></span></button>'
      +'</div>'
      +'<div class="cms-mobile" id="cmSiteMenu" hidden>'+a("index.html","accueil")
      +'<div class="cms-mgroup"><div class="cms-mlabel" data-cms="pays"></div>'+PAYS.map(function(p){return a(p[0],p[1],"cms-msub");}).join("")+'</div>'
      +MAIN.map(function(p){return a(p[0],p[1])+(p[2]?a(p[2][0],p[2][1],"cms-msub"):"");}).join("")+'</div>';
    document.body.insertBefore(nav,document.body.firstChild);
    var sk=document.querySelector(".skip-link");if(sk)document.body.insertBefore(sk,nav);
    function label(){var d=NAV[lg()];
      nav.querySelectorAll("[data-cms]").forEach(function(e){e.textContent=d[e.getAttribute("data-cms")];});
      var lo=nav.querySelector(".cms-logo");lo.title=d.home;lo.setAttribute("aria-label",d.home);
      var mb=nav.querySelector(".cms-menu-btn");mb.setAttribute("aria-label",mb.getAttribute("aria-expanded")==="true"?d.close:d.menu);}
    label();
    document.querySelectorAll(".lang-btn").forEach(function(b){b.addEventListener("click",function(){setTimeout(label,0);});});
    var dds=[].slice.call(nav.querySelectorAll(".cms-dd"));
    function ddClose(sauf){dds.forEach(function(d){if(d===sauf)return;d.querySelector(".cms-dd-menu").hidden=true;d.querySelector(".cms-dd-btn").setAttribute("aria-expanded","false");});}
    dds.forEach(function(d){var b=d.querySelector(".cms-dd-btn"),m=d.querySelector(".cms-dd-menu");b.addEventListener("click",function(){ddClose(d);m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));});});
    document.addEventListener("click",function(e){ddClose(dds.filter(function(d){return d.contains(e.target);})[0]);});
    var mb=nav.querySelector(".cms-menu-btn"),mm=document.getElementById("cmSiteMenu");
    mb.addEventListener("click",function(){var o=mm.hidden;mm.hidden=!o;mb.setAttribute("aria-expanded",String(o));label();});
    document.addEventListener("keydown",function(e){if(e.key==="Escape"){ddClose();if(!mm.hidden){mm.hidden=true;mb.setAttribute("aria-expanded","false");label();}}});
  })();

  window.cmTreemap=cmTreemap;
  window.btreemap=function(){requestAnimationFrame(cmTreemap);};
  /* Suisse : certains scripts appellent directement les deux anciens
     dessinateurs (ouverture et fermeture du panneau) : ils passent aussi
     par le treemap commun. */
  if(typeof renderDomainMap==="function")window.renderDomainMap=function(){cmTreemap();};
  if(typeof renderJobMap==="function")window.renderJobMap=function(){cmTreemap();};

  /* Rangées de filtres : on part du début (libellé visible) */
  setTimeout(function(){document.querySelectorAll(".tb-domain-row,.tb-impact-row,.tb-reg-row,#reg-bar,#rchips").forEach(function(r){r.scrollLeft=0;});},400);

  /* Barre de retour : même libellé et même comportement dans les deux pays */
  var bb=document.getElementById("tm-back-btn");
  if(bb){bb.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg><span class="cm-back-lbl"></span>';
    var setBack=function(){var s=bb.querySelector(".cm-back-lbl");if(s)s.textContent=L("back");};
    setBack();document.querySelectorAll(".lang-btn").forEach(function(b){b.addEventListener("click",function(){setTimeout(setBack,0);});});
  }

  /* Cœur ou périphérie · Fan & Restrepo, NBER WP 36136 (déc. 2026)
     Bandeau ajouté à la fiche métier. Données : <script id="paData">,
     jobs[libellé]=[code O*NET, 1 si proche], occ[code]=[intitulé, tâches du
     cœur vers la périphérie (1 IA actuelle, 2 à terme, 0 non), [n, %, bilan]
     IA actuelle, [n, %, bilan] à terme]. Mesure américaine, scores inchangés. */
  (function cmCorePeri(){
    var tag=document.getElementById("paData"),sum=document.getElementById("psum");
    if(!tag||!sum||typeof window.openP!=="function")return;
    var PA;try{PA=JSON.parse(tag.textContent);}catch(e){return;}
    var W={
      fr:{h:"Cœur ou périphérie du métier",us:"États-Unis · non transposé",c:"L'IA touche surtout le cœur : le métier risque de se banaliser",p:"L'IA touche surtout la périphérie : les meilleurs peuvent creuser l'écart",m:"L'IA touche le cœur et la périphérie : deux forces s'opposent",x:"Trop peu de tâches touchées pour dégager une tendance",
        now:"IA actuelle",next:"IA plus fiable",work:"du travail",tasks:"tâches sur",core:"Cœur",peri:"Périphérie",eq:"Équivalent américain",near:"Métier américain le plus proche",link:"Voir le détail par tâche",nd:"Pas d'équivalent américain assez proche : n.d.",src:"Fan & Restrepo, déc. 2026 (T1). Exposition, pas une prévision ; hors score."},
      de:{h:"Kern oder Peripherie des Berufs",us:"USA · nicht übertragen",c:"KI trifft vor allem den Kern: Der Beruf droht austauschbar zu werden",p:"KI trifft vor allem die Peripherie: Die Besten können davonziehen",m:"KI trifft Kern und Peripherie: Zwei Kräfte wirken gegeneinander",x:"Zu wenige betroffene Aufgaben für eine Tendenz",
        now:"Heutige KI",next:"Zuverlässigere KI",work:"der Arbeit",tasks:"Aufgaben von",core:"Kern",peri:"Peripherie",eq:"US-Entsprechung",near:"Nächstliegender US-Beruf",link:"Details nach Aufgabe (Französisch)",nd:"Keine ausreichend nahe US-Entsprechung: k. A.",src:"Fan & Restrepo, Dez. 2026 (T1). Exposition, keine Prognose; nicht im Score."},
      it:{h:"Nucleo o periferia del mestiere",us:"Stati Uniti · non trasposto",c:"L'IA tocca soprattutto il nucleo: il mestiere rischia di banalizzarsi",p:"L'IA tocca soprattutto la periferia: i migliori possono distaccarsi",m:"L'IA tocca nucleo e periferia: due forze si oppongono",x:"Troppo pochi compiti toccati per una tendenza",
        now:"IA attuale",next:"IA più affidabile",work:"del lavoro",tasks:"compiti su",core:"Nucleo",peri:"Periferia",eq:"Equivalente americano",near:"Professione americana più vicina",link:"Dettaglio per compito (francese)",nd:"Nessun equivalente americano abbastanza vicino: n.d.",src:"Fan & Restrepo, dic. 2026 (T1). Esposizione, non previsione; fuori dal punteggio."},
      en:{h:"Core or periphery of the job",us:"United States · not transposed",c:"AI mainly reaches the core: the job may be commoditized",p:"AI mainly reaches the periphery: the best may pull ahead",m:"AI reaches both core and periphery: two opposing forces",x:"Too few tasks affected to show a tendency",
        now:"Current AI",next:"More reliable AI",work:"of the work",tasks:"tasks of",core:"Core",peri:"Periphery",eq:"US equivalent",near:"Closest US occupation",link:"See the task detail (French)",nd:"No close enough US equivalent: n/a",src:"Fan & Restrepo, Dec. 2026 (T1). Exposure, not a forecast; not part of the score."}
    };
    var box=document.createElement("div");box.id="p-coreperi";box.className="cm-cp";sum.parentNode.insertBefore(box,sum.nextSibling);
    var last=null;
    function el(tagName,cls,txt){var e=document.createElement(tagName);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
    function render(job){
      if(!job)return;last=job;
      var w=W[typeof CUR_LANG!=="undefined"&&W[CUR_LANG]?CUR_LANG:"fr"],j=PA.jobs[job.l],o=j&&PA.occ[j[0]];
      box.textContent="";
      var top=el("div","cm-cp-top");top.appendChild(el("span","cm-cp-h",w.h));top.appendChild(el("span","cm-cp-us",w.us));box.appendChild(top);
      if(!o){box.appendChild(el("p","cm-cp-src",w.nd));return;}
      box.appendChild(el("p","cm-cp-v cm-cp-"+o[2][2],w[o[2][2]]));
      [[w.now,o[2],"1"],[w.next,o[3],"12"]].forEach(function(r){
        var note=r[1][0]+" "+w.tasks+" "+o[1].length+" · "+r[1][1]+" % "+w.work,row=el("div","cm-cp-row"),strip=el("div","cm-cp-strip");
        row.appendChild(el("span","cm-cp-l",r[0]+" · "+note));
        strip.setAttribute("role","img");strip.setAttribute("aria-label",r[0]+" : "+note+". "+w[r[1][2]]);
        o[1].split("").forEach(function(c,i){strip.appendChild(el("i",r[2].indexOf(c)<0?"":i<o[1].length/2?"c":"p"));});
        row.appendChild(strip);box.appendChild(row);
      });
      var leg=el("div","cm-cp-leg");leg.appendChild(el("span","c",w.core));leg.appendChild(el("span","p",w.peri));box.appendChild(leg);
      var a=el("a","cm-cp-a",w.link+" →");a.href="../trajectoires/trajectoire.html?pays="+PA.country+"&metier="+encodeURIComponent(job.l)+"#taches";box.appendChild(a);
      box.appendChild(el("p","cm-cp-src",(j[1]?w.near:w.eq)+" : "+o[0]+" (O*NET "+j[0]+"). "+w.src));
    }
    var base=window.openP;
    window.openP=function(job){base(job);render(job);};
    document.querySelectorAll(".lang-btn").forEach(function(b){b.addEventListener("click",function(){setTimeout(function(){render(last);},0);});});
  })();

  /* D'où vient le score : notes publiées par métier, puis sources de contexte qui n'y comptent pas */
  (function cmSources(){
    var sum=document.getElementById("psum");if(!sum||typeof window.openP!=="function")return;
    var W={
      fr:{u:function(v){return "Le score affiche « n.d. » : pour ce métier, nos sources chiffrées ne mesurent que l'usage de l'IA déjà observé ("+v+" sur 10), pas ce qu'elle pourrait y faire.";},n:"Aucune étude ne publie de chiffre d'exposition pour ce métier.",s:function(n){return "Score calculé sur "+n+(n>1?" chiffres publiés":" chiffre publié")+" pour ce métier.";},c:function(k,m){return " "+k+(k>1?" autres sources servent":" autre source sert")+" de contexte"+(m?", dont "+m+" à confirmer":"")+".";}},
      de:{u:function(v){return "Der Score zeigt «n.d.»: Für diesen Beruf messen unsere Zahlenquellen nur die bereits beobachtete KI-Nutzung ("+v+" von 10), nicht das Potenzial.";},n:"Keine Studie veröffentlicht einen Expositionswert für diesen Beruf.",s:function(n){return "Score berechnet aus "+n+(n>1?" veröffentlichten Werten":" veröffentlichten Wert")+" für diesen Beruf.";},c:function(k,m){return " "+k+(k>1?" weitere Quellen dienen":" weitere Quelle dient")+" als Kontext"+(m?", davon "+m+" noch zu bestätigen":"")+".";}},
      it:{u:function(v){return "Il punteggio mostra «n.d.»: per questa professione le nostre fonti numeriche misurano solo l'uso dell'IA già osservato ("+v+" su 10), non il potenziale.";},n:"Nessuno studio pubblica un valore di esposizione per questa professione.",s:function(n){return "Punteggio calcolato su "+n+(n>1?" valori pubblicati":" valore pubblicato")+" per questa professione.";},c:function(k,m){return " "+k+(k>1?" altre fonti servono":" altra fonte serve")+" da contesto"+(m?", di cui "+m+" da confermare":"")+".";}},
      en:{u:function(v){return "The score shows “n.d.”: for this occupation, our numeric sources only measure AI use already observed ("+v+" out of 10), not its potential.";},n:"No study publishes an exposure figure for this occupation.",s:function(n){return "Score based on "+n+" published "+(n>1?"figures":"figure")+" for this occupation.";},c:function(k,m){return " "+k+" other "+(k>1?"sources provide":"source provides")+" context"+(m?", including "+m+" to be confirmed":"")+".";}}
    };
    var p=document.createElement("p"),last=null;p.id="p-aconfirmer";p.className="cm-cp-src";p.hidden=true;sum.parentNode.insertBefore(p,sum.nextSibling);
    /* WEF 2027 : prévision d'emploi des employeurs, hors score (assets/wef-2027.js) */
    var q=document.createElement("p"),PAYS=/\/fr\//.test(location.pathname)?"FR":"CH";q.id="p-wef";q.className="cm-cp-src";q.hidden=true;p.parentNode.insertBefore(q,p.nextSibling);
    function LG(){return typeof CUR_LANG!=="undefined"&&W[CUR_LANG]?CUR_LANG:"fr";}
    function CUR(a,b){return /fr|it/.test(LG())?a:b;}
    function render(job){
      if(!job)return;last=job;
      var w=W[LG()],S=job.sources||[],n=S.filter(notePubliee).length,k=S.length-n,m=S.filter(function(s){return / · source à confirmer$/.test(s.src);}).length;
      var u=n&&S.filter(notePubliee).every(function(s){return /^(Massenkoff|Anthropic)/.test(s.src);});
      p.hidden=false;p.textContent=(u?w.u(S.filter(notePubliee).map(function(s){return String(s.val).replace(".",CUR(",","."));}).join(" / ")):n?w.s(n):w.n)+(k?w.c(k,m):"");
      var f=window.WEF2027&&WEF2027.texte(PAYS,job.l,LG());q.hidden=!f;q.textContent=f||"";
    }
    var base=window.openP;
    window.openP=function(job){base(job);render(job);};
    document.querySelectorAll(".lang-btn").forEach(function(b){b.addEventListener("click",function(){setTimeout(function(){render(last);},0);});});
  })();

  var tm=document.getElementById("tab-matrix");
  if(tm&&tm.classList.contains("on"))window.btreemap();
})();
