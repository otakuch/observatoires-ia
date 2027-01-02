/* Trajectoires·ia · recherche de métiers
   Accepte les formes féminines, les traits d'union oubliés, les fautes légères et les mots courants.
   Quand un métier n'a pas de fiche, la recherche le dit et propose les plus proches : jamais d'impasse.
   SYN : « mots courants » : métiers, par pays. « ~ » devant les mots : le métier n'a pas de fiche,
   les métiers proposés sont seulement proches.
   Contrôle : node tools/verifier_trajectoires.mjs */
(function(){
  var SYN=[
  /* santé et social */
  ["infirmiere anesthesiste|infirmiere scolaire|ide|soins infirmiers",{FR:"Infirmier",CH:"Infirmier"}],
  ["docteur|generaliste|medecin de famille|medecin traitant",{FR:"Médecin généraliste",CH:"Médecin généraliste"}],
  ["ash|assc|aide soignant|aide medico psychologique|aes",{FR:"Aide-soignant;Aide à domicile",CH:"Assistant·e en soins (ASSC) CFC;Aide à domicile"}],
  ["auxiliaire de vie|aide menagere|aide aux personnes agees|avs|auxiliaire de sante",{FR:"Aide à domicile;Aide-soignant",CH:"Aide à domicile;Assistant·e socio-familial·e (ASF) AFP"}],
  ["dentiste",{FR:"Chirurgien-dentiste",CH:"Dentiste"}],
  ["kine|physiotherapeute|physio|kinesitherapeute",{FR:"Kinésithérapeute",CH:"Physiothérapeute"}],
  ["psychologue|psy|psychotherapeute",{FR:"Psychologue clinicien",CH:"Psychologue clinicien;Psychiatre"}],
  ["orthophoniste|logopede",{CH:"Logopédiste"}],
  ["~orthophoniste|logopede|dieteticien|nutritionniste|podologue|opticien|osteopathe",{FR:"Kinésithérapeute;Ergothérapeute;Psychologue clinicien"}],
  ["~opticien|osteopathe|podologue|nutritionniste",{CH:"Physiothérapeute;Orthoptiste;Diététicien"}],
  ["~ambulancier|secouriste",{FR:"Pompier / sapeur-pompier;Aide-soignant"}],
  ["~chirurgien|anesthesiste|cardiologue|pediatre|psychiatre|dermatologue|gynecologue",{FR:"Médecin généraliste;Radiologue"}],
  ["preparateur en pharmacie|preparatrice en pharmacie|assistant en pharmacie",{FR:"~Pharmacien;Technicien laboratoire / analyste industriel",CH:"~Pharmacien;Technicien de laboratoire médical"}],
  ["laborantin|technicien de laboratoire|biologiste",{FR:"Technicien laboratoire / analyste industriel",CH:"Technicien de laboratoire médical"}],
  ["manipulateur radio|technicien radio",{FR:"~Radiologue",CH:"Technicien en imagerie médicale"}],
  ["secretaire medicale|assistante medicale",{FR:"~Gestionnaire paie & administration RH;Réceptionniste hôtel;Aide-soignant",CH:"Secrétaire médical·e · assistant·e médical·e CFC"}],
  ["assistante sociale|assistant social",{FR:"Travailleur social / assistant de service social",CH:"Éducateur·trice social·e ES / HES;Agent·e de probation / assistant·e social·e judiciaire"}],
  ["educatrice|educateur",{FR:"Éducateur spécialisé;Éducateur de jeunes enfants (EJE)",CH:"Éducateur·trice social·e ES / HES;Éducateur·trice de l'enfance (EDE) HES"}],
  ["assistante maternelle|nounou|nourrice|garde d enfants|puericultrice|creche|atsem|maman de jour|baby sitter",{FR:"~Auxiliaire de puériculture / éducateur de jeunes enfants;Éducateur de jeunes enfants (EJE);Animateur périscolaire / BAFA",CH:"~Éducateur·trice de l'enfance (EDE) HES;Assistant·e socio-familial·e (ASF) AFP"}],
  /* commerce et services */
  ["vendeur|vendeuse|conseiller de vente|conseillere de vente|vendeur en magasin|employe de magasin|employe de commerce de detail",{FR:"~Chef de rayon / responsable d'univers GMS;Merchandiseur / animateur des ventes;Vendeur automobile",CH:"Vendeur spécialisé;Concepteur-vendeur;Vendeur automobile"}],
  ["caissier|caissiere|hote de caisse|hotesse de caisse|employe libre service|metteur en rayon|gestionnaire de vente",{FR:"~Chef de rayon / responsable d'univers GMS;Merchandiseur / animateur des ventes;Réceptionniste hôtel",CH:"~Vendeur spécialisé;Concepteur-vendeur;Merchandiser"}],
  ["commercial|technico commercial|representant|delegue commercial|vrp|sales",{FR:"Commercial B2B;Responsable grands comptes (KAM)",CH:"Commercial B2B;Agent commercial"}],
  ["commercant|gerant de magasin|responsable de magasin|directeur de magasin|buraliste|fleuriste|libraire",{FR:"~Chef de rayon / responsable d'univers GMS;Directeur commercial / responsable des ventes",CH:"~Vendeur spécialisé;Responsable franchise"}],
  ["teleconseiller|centre d appel|call center|service client|conseiller clientele|teleoperateur|hotliner",{FR:"Chargé de clientèle / téléconseiller",CH:"~Chargé clientèle particuliers;Chargé clientèle B2B"}],
  ["livreur|coursier|chauffeur livreur|postier|facteur|chauffeur vtc|chauffeur taxi|taxi",{FR:"~Chauffeur routier;Cariste / préparateur de commandes;Agent d'exploitation logistique / agent de transit",CH:"~Chauffeur routier;Conducteur bus;Opérateur entrepôt"}],
  ["agent d entretien|femme de menage|homme de menage|menage|nettoyage|agent de proprete|nettoyeur|concierge|gardien d immeuble|femme de chambre|valet de chambre",{FR:"~Agent de maintenance bâtiment / polyvalent;Aide à domicile;Gouvernant(e) / responsable hébergement",CH:"~Aide à domicile;Gouvernant hôtel;Technicien maintenance hôtelière"}],
  ["agent de securite|vigile|gardien|surveillant|securitas",{FR:"~Gendarme / agent de police nationale;Policier;Pompier / sapeur-pompier",CH:"Agent·e de sécurité CFC / brevet fédéral"}],
  ["coiffeur|barbier",{FR:"Coiffeur-esthéticien",CH:"Coiffeur;Coiffeur·euse CFC"}],
  ["estheticienne|onglerie|maquilleuse|prothesiste ongulaire",{FR:"Coiffeur-esthéticien",CH:"Esthéticien·ne CFC / cosmétologie"}],
  ["hotesse d accueil|agent d accueil|receptionniste|standardiste|accueil",{FR:"Réceptionniste hôtel;Chargé de clientèle / téléconseiller",CH:"Réceptionniste hôtel;Employé·e de commerce CFC · assistant·e administratif·ve"}],
  ["~coach sportif|professeur de sport|educateur sportif",{FR:"Animateur socioculturel / directeur de MJC;Formateur professionnel / responsable formation",CH:"Animateur·trice socioculturel·le ES;Coach professionnel"}],
  /* restauration */
  ["chef de cuisine|commis de cuisine|cuisinier|cuisiniere|traiteur|pizzaiolo|employe de restauration|aide de cuisine|plongeur",{FR:"Cuisinier;Gérant de restauration collective / responsable de site",CH:"Cuisinier;Chef cuisinier;Cuisinier·ère CFC · restauration collective"}],
  ["serveur|serveuse|sommelier|garcon de cafe",{FR:"Serveur / maître d'hôtel;Barman / chef barman",CH:"~Barman;Sommelier;Réceptionniste hôtel"}],
  ["barmaid|barista",{FR:"Barman / chef barman",CH:"Barman"}],
  ["boulanger|boulangere|patissier|chocolatier|confiseur",{FR:"Pâtissier / boulanger",CH:"~Cuisinier;Chef cuisinier"}],
  ["~boucher|charcutier|poissonnier|fromager",{FR:"Cuisinier;Pâtissier / boulanger;Chef de rayon / responsable d'univers GMS",CH:"Cuisinier;Vendeur spécialisé"}],
  ["restaurateur|gerant de restaurant",{FR:"Gérant de restauration collective / responsable de site;Directeur / gérant d'hôtel",CH:"~Responsable hôtel;Chef cuisinier"}],
  /* administration, finance, droit */
  ["secretaire|assistante administrative|assistant administratif|agent administratif|employe administratif|employe de bureau|assistante de gestion|office manager|assistante de direction|assistant de direction|secretariat",{FR:"~Gestionnaire paie & administration RH;Comptable;Chargé de clientèle / téléconseiller",CH:"Employé·e de commerce CFC · assistant·e administratif·ve;Assistante de direction BF · executive assistant;Office manager"}],
  ["employe de commerce|gestionnaire administratif|fonctionnaire",{FR:"~Gestionnaire paie & administration RH;Agent d'exploitation logistique / agent de transit",CH:"Employé·e de commerce CFC · assistant·e administratif·ve"}],
  ["aide comptable|comptabilite|compta|expert comptable|fiduciaire|tresorier",{FR:"Comptable;Contrôleur de gestion",CH:"Comptable;Expert-comptable"}],
  ["gestionnaire de paie|paie|payroll|salaires",{FR:"Gestionnaire paie & administration RH",CH:"Gestionnaire de paie"}],
  ["directeur des ressources humaines|directeur rh",{FR:"DRH",CH:"DRH;Responsable RH"}],
  ["ressources humaines|rh|assistante rh|recruteur|charge de recrutement|charge rh|responsable rh",{FR:"DRH;Gestionnaire paie & administration RH",CH:"Responsable RH;Conseil en recrutement;DRH"}],
  ["banquier|guichetier|employe de banque|charge de clientele bancaire",{FR:"Conseiller bancaire",CH:"Conseiller bancaire;Chargé clientèle particuliers"}],
  ["assureur|agent d assurance|gestionnaire sinistres|courtier|assurance",{FR:"Conseiller en assurance-vie / courtier;Analyste crédit / underwriter",CH:"Courtier en assurances;Gestionnaire de sinistres"}],
  ["auditeur|audit",{FR:"~Contrôleur de gestion;Chargé de conformité (compliance);Comptable",CH:"Auditeur interne"}],
  ["fiscaliste|conseiller fiscal",{FR:"~Juriste d'entreprise;Comptable",CH:"Conseiller fiscal"}],
  ["juriste|assistante juridique|parajuriste|clerc de notaire|paralegal",{FR:"Juriste d'entreprise;Juriste droit social",CH:"Juriste d'entreprise;Juriste · conseiller·ère juridique"}],
  ["juge|procureur",{FR:"Magistrat",CH:"Magistrat·e · juge;Magistrat·e du Ministère public / procureur·e"}],
  ["huissier",{FR:"Commissaire de justice",CH:"Huissier de justice"}],
  ["agent immo|negociateur immobilier|courtier immobilier|regisseur immobilier|gerance|syndic",{FR:"Agent immobilier;Gestionnaire de copropriété (syndic)",CH:"Agent immobilier"}],
  ["patron|entrepreneur|dirigeant|pdg|chef d entreprise|independant|auto entrepreneur|directeur general|ceo",{FR:"~Directeur des opérations / COO;Responsable innovation / intrapreneuriat",CH:"Directeur général PME"}],
  ["directeur financier|cfo|daf",{FR:"Directeur financier PME / DAF;Responsable administratif & financier (RAF)",CH:"Directeur administratif financier"}],
  ["consultant|conseil",{FR:"Consultant en management;Consultant ERP / intégrateur SAP",CH:"Consultant en management;Consultant en stratégie"}],
  ["acheteuse|achats|approvisionneur",{FR:"Responsable achats / acheteur",CH:"Acheteur professionnel"}],
  ["chef de projet|project manager|gestionnaire de projet",{FR:"Chef de projet IT;Directeur de projet / PMO",CH:"Chef de projet IT;Chef de projet communication"}],
  /* numérique */
  ["informaticien|programmeur|developpeur web|codeur|ingenieur informatique|dev|software engineer|ingenieur logiciel",{FR:"Développeur logiciel;Webmaster / intégrateur web",CH:"Développeur·euse logiciels · informaticien·ne;Développeur logiciel senior"}],
  ["support informatique|helpdesk|technicien informatique|depanneur informatique",{FR:"Technicien informatique / support helpdesk",CH:"Administrateur systèmes;Technicien télécoms"}],
  ["data analyst|analyste de donnees|statisticien|business analyst",{FR:"Data scientist;Data engineer / ingénieur données",CH:"Analyste données;Analyste business"}],
  ["cybersecurite|securite informatique|rssi",{FR:"Expert cybersécurité / analyste SOC;Responsable cybersécurité / RSSI",CH:"Spécialiste cybersécurité;Ingénieur en sécurité des données"}],
  ["testeur|qa",{FR:"~Développeur logiciel;Product owner / scrum master",CH:"Testeur QA"}],
  ["designer|web designer|designer graphique|infographiste|maquettiste",{FR:"Graphiste;UX designer",CH:"Graphiste;Designer UX/UI;Infographiste 3D"}],
  /* communication et culture */
  ["charge de communication|communication|responsable communication|communicant",{FR:"Chargé de communication / responsable com interne",CH:"Chef de projet communication;Directeur communication"}],
  ["marketing|charge de marketing|chef de produit|assistant marketing",{FR:"Responsable marketing digital / growth hacker;Brand manager / responsable marketing produit",CH:"Responsable marketing digital;Brand manager"}],
  ["interprete",{FR:"Traducteur",CH:"Interprète de conférence;Traducteur"}],
  ["ecrivain|auteur|romancier|correcteur|editeur",{FR:"~Scénariste-auteur;Rédacteur web",CH:"Auteur / Écrivain;Rédacteur web"}],
  ["photographe",{FR:"Photographe professionnel (art / studio);Photographe de presse",CH:"Photographe professionnel;Photographe de presse / photojournaliste"}],
  ["videaste|cameraman|monteur|youtubeur",{FR:"Monteur-vidéaste;Créateur de contenu digital / influenceur",CH:"Vidéaste / Caméraman;Monteur·euse vidéo / motion designer"}],
  ["bibliothecaire|documentaliste|archiviste",{FR:"Documentaliste / professeur documentaliste",CH:"Bibliothécaire;Archiviste"}],
  ["decorateur|architecte d interieur",{FR:"~Scénographe / designer d'exposition;Architecte",CH:"Architecte d'intérieur;Scénographe"}],
  ["couturier|couturiere|styliste|modeliste|retoucheuse",{FR:"~Styliste / designer de mode",CH:"Costumier / Modiste"}],
  ["chanteur|musicienne|pianiste|professeur de musique",{FR:"Musicien",CH:"Musicien;Musicien classique"}],
  /* enseignement */
  ["instituteur|institutrice|maitresse|professeur des ecoles|enseignant|enseignante|prof|maitre d ecole|enseignant primaire",{FR:"Professeur des écoles;Professeur collège-lycée",CH:"Enseignant·e primaire · instituteur·trice;Enseignant·e secondaire · professeur·e gymnase"}],
  ["formateur|formatrice|formateur d adultes",{FR:"Formateur professionnel / responsable formation",CH:"Formateur en entreprise"}],
  ["chercheur|professeur d universite|maitre de conferences|doctorant|scientifique",{FR:"Enseignant-chercheur",CH:"Enseignant-chercheur (EPF/Uni/HES);Professeur d'université"}],
  ["aesh|avs scolaire|surveillant scolaire|cpe",{FR:"~Animateur périscolaire / BAFA;Éducateur spécialisé",CH:"~Enseignant spécialisé"}],
  ["conseiller d orientation|conseiller emploi|conseiller en insertion|conseiller pole emploi|conseiller orp",{FR:"~Conseiller d'orientation-psychologue;Travailleur social / assistant de service social",CH:"Conseiller d'orientation professionnelle;Conseiller insertion professionnelle"}],
  ["moniteur d auto ecole|auto ecole",{FR:"Moniteur d'auto-école / enseignant conduite",CH:"~Formateur en entreprise;Conducteur bus"}],
  ["animateur|animatrice",{FR:"Animateur socioculturel / directeur de MJC;Animateur périscolaire / BAFA",CH:"Animateur·trice socioculturel·le ES;Animateur club vacances"}],
  /* transport, logistique, industrie, bâtiment */
  ["magasinier|preparateur de commandes|manutentionnaire|gestionnaire de stock|agent logistique|logistique|cariste|emballeur|colis",{FR:"Cariste / préparateur de commandes;Logisticien",CH:"Opérateur entrepôt;Agent de quai;Logisticien"}],
  ["chauffeur|chauffeur poids lourd|routier|camionneur|conducteur",{FR:"Chauffeur routier",CH:"Chauffeur routier;Conducteur bus"}],
  ["chauffeur de bus|conducteur de bus|conducteur de tram|conducteur de car",{FR:"~Chauffeur routier;Conducteur de train / conducteur de TGV",CH:"Conducteur bus"}],
  ["cheminot|conducteur de metro|mecanicien de locomotive",{FR:"Conducteur de train / conducteur de TGV",CH:"Conducteur de train"}],
  ["hotesse de l air|steward|pnc",{FR:"~Réceptionniste hôtel;Serveur / maître d'hôtel",CH:"~Réceptionniste hôtel;Agent de voyages"}],
  ["agent de voyage|agent de voyages|tourisme",{FR:"~Guide touristique / animateur patrimoine;Réceptionniste hôtel",CH:"Agent de voyages;Guide touristique"}],
  ["ouvrier|ouvrier d usine|agent de production|operateur|operateur de machine|monteur assembleur|conducteur de ligne",{FR:"Opérateur de production / agent de fabrication;Technicien CNC / conducteur de machines",CH:"Opérateur de production;Opérateur CNC"}],
  ["ingenieur",{FR:"Ingénieur process;Ingénieur structure / génie civil;Ingénieur réseaux & télécoms",CH:"Ingénieur process;Ingénieur en génie civil;Ingénieur de production"}],
  ["polymecanicien|mecanicien industriel|usineur|tourneur|fraiseur|ajusteur",{FR:"Technicien CNC / conducteur de machines;Technicien maintenance",CH:"Mécanicien-ajusteur;Mécanicien de précision;Opérateur CNC"}],
  ["mecanicien|mecanicienne|garagiste|mecano",{FR:"Mécanicien automobile",CH:"Mécanicien automobile"}],
  ["carrossier|peintre automobile",{FR:"~Mécanicien automobile",CH:"Carrossier"}],
  ["plombier|chauffagiste|installateur sanitaire",{FR:"Plombier-chauffagiste / technicien thermique",CH:"Plombier-chauffagiste"}],
  ["menuisier|ebeniste|charpentier",{FR:"Couvreur / charpentier",CH:"Menuisier-ébéniste;Charpentier"}],
  ["peintre|peintre en batiment|platrier|carreleur",{FR:"~Maçon;Agent de maintenance bâtiment / polyvalent",CH:"Peintre bâtiment;Carreleur"}],
  ["chef de chantier|ouvrier du batiment|manoeuvre|grutier|conducteur d engins",{FR:"Conducteur de travaux;Maçon",CH:"Conducteur de travaux;Maçon"}],
  ["jardinier|paysagiste|espaces verts",{FR:"~Pépiniériste / horticulteur;Agent forestier / sylviculteur",CH:"Paysagiste;Jardinier communal"}],
  ["paysan|fermier|agriculteur|agricultrice|exploitant agricole",{FR:"Agriculteur céréalier;Éleveur bovin;Maraîcher",CH:"Agriculteur céréalier;Éleveur bovin;Maraîcher"}],
  ["vigneron|viticulteur",{FR:"Viticulteur-œnologue",CH:"Vigneron"}],
  ["agent technique|homme toutes mains|factotum|agent d exploitation",{FR:"Agent de maintenance bâtiment / polyvalent",CH:"Technicien maintenance;Technicien maintenance hôtelière"}],
  ["~bucheron|forestier|garde forestier",{FR:"Agent forestier / sylviculteur",CH:"Paysagiste;Jardinier communal"}],
  ["~pecheur|marin|matelot",{FR:"Éleveur bovin;Conducteur d'engins agricoles / agri-mécanicien"}],
  ["~horloger",{FR:"Bijoutier-joaillier / orfèvre;Technicien instrumentation / mesure & contrôle"}],
  ["~couvreur|ferblantier|zingueur",{CH:"Charpentier;Plombier-chauffagiste"}],
  ["~webmaster|integrateur web",{CH:"Développeur·euse logiciels · informaticien·ne;Designer UX/UI"}],
  ["~influenceur|createur de contenu|youtubeur|blogueur",{CH:"Content strategist;Community manager;Producteur·trice de podcast / audio digital"}],
  ["~chef de rayon|responsable de rayon",{CH:"Vendeur spécialisé;Merchandiser"}],
  ["serrurier|metallier|chaudronnier|ferronnier",{FR:"~Soudeur",CH:"~Soudeur;Mécanicien-ajusteur"}],
  /* sécurité publique */
  ["police|gendarme|policier municipal|policiere",{FR:"Gendarme / agent de police nationale;Policier",CH:"Policier·ère cantonal·e"}],
  ["~militaire|soldat|armee",{FR:"Gendarme / agent de police nationale;Pompier / sapeur-pompier",CH:"Policier·ère cantonal·e;Sapeur-pompier professionnel"}],
  ["pompier",{FR:"Pompier / sapeur-pompier",CH:"Sapeur-pompier professionnel"}],
  ["gardien de prison|surveillant penitentiaire|agent de detention",{FR:"~Conseiller pénitentiaire (CPIP);Gendarme / agent de police nationale",CH:"~Agent·e de probation / assistant·e social·e judiciaire;Agent·e de sécurité CFC / brevet fédéral"}]
  ];
  var STOP={ de:1,du:1,des:1,la:1,le:1,les:1,l:1,d:1,en:1,et:1,a:1,au:1,aux:1,un:1,une:1,je:1,suis:1,mon:1,metier:1 };
  function plain(s){ return String(s).toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
  /* formes écrites avec un point médian : « monteur·euse » donne « monteur » */
  function mots(s){ return plain(s).replace(/(\w)[·.](?:e|euse|trice|ere|ne|sse|ve|fe|rice)\b(?:[·.]s\b)?/g,'$1').replace(/\((?:e|ne|trice|euse)\)/g,'').split(/[^a-z0-9&]+/).filter(function(t){ return t&&!STOP[t]; }); }
  /* ramène féminin et pluriel à une même racine, des deux côtés de la comparaison */
  function rac(t){ if(t.length<4) return t;
    t=t.replace(/[sx]$/,''); 
    return t.replace(/trices?$/,'teur').replace(/euse$/,'eur').replace(/iere$/,'ier').replace(/([aeiou])nne$/,'$1n').replace(/ive$/,'if').replace(/esse$/,'e').replace(/ee$/,'e').replace(/e$/,''); }
  function toks(s){ return mots(s).map(rac); }
  function dist(a,b,max){ if(Math.abs(a.length-b.length)>max) return max+1; var p=[],q,i,j,pp; for(j=0;j<=b.length;j++) p[j]=j;
    for(i=1;i<=a.length;i++){ q=[i]; for(j=1;j<=b.length;j++){ q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) q[j]=Math.min(q[j],pp[j-2]+1); } pp=p; p=q; } return p[b.length]; }
  function tol(t){ return t.length<5?0:t.length<8?1:2; }
  /* chaque mot saisi doit commencer un mot du libellé ; note basse = meilleur résultat */
  function match(Q,raw,T,flou){ var n=0; for(var i=0;i<Q.length;i++){ var best=9, last=i===Q.length-1; for(var k=0;k<T.length;k++){ var s=9;
        if(T[k]===Q[i]) s=0; else if(T[k].indexOf(Q[i])===0||(last&&T[k].indexOf(raw[i])===0)) s=(Q[i].length<3&&!last)?9:1;
        else if(flou&&T[k][0]===Q[i][0]){ var m=tol(Q[i]); if(m&&dist(Q[i],T[k],m)<=m) s=3; }
        if(s<9) best=Math.min(best,s+k*0.1); } if(best===9) return null; n+=best; } return n; }
  var cache={};
  function index(L,pays,key){ var c=cache[pays]; if(c&&c.L===L) return c.I; var I=L.map(function(x){ var l=key(x); return { x:x, l:l, t:toks(l) }; }); cache[pays]={ L:L, I:I }; return I; }
  var A=null;
  function alias(){ if(A) return A; A=[]; SYN.forEach(function(s){ var ap=s[0].charAt(0)==='~'; s[0].replace(/^~/,'').split('|').forEach(function(w){ A.push({ w:w, t:toks(w), ap:ap, c:s[1] }); }); }); return A; }
  function tri(s){ s='  '+s+' '; var o={}; for(var i=0;i<s.length-2;i++) o[s.substr(i,3)]=1; return o; }
  function sim(a,b){ var n=0,x=0,y=0,k; for(k in a){ x++; if(b[k]) n++; } for(k in b) y++; return 2*n/(x+y); }
  /* L : métiers du pays, key : libellé d'un métier, taches(libellé) : tâches connues, facultatif.
     Renvoie { hits, mode } : exact | synonyme | voisin (intitulés contenant le mot, sans fiche exacte) | proche (pas de fiche pour ce mot) | taches */
  function chercher(L,pays,q,key,max,taches){
    var raw=mots(q).map(function(t){ return t; }), Q=raw.map(rac), I=index(L,pays,key), out=[], vu={}, mode='exact';
    if(plain(q).replace(/[^a-z0-9]/g,'').length<2||!Q.length) return { hits:[], mode:'court' };
    function add(o){ if(o&&!vu[o.l]){ vu[o.l]=1; out.push(o.x); } }
    function rang(flou){ return I.map(function(o,i){ var s=match(Q,raw,o.t,flou); return s==null?null:{ o:o, s:s, i:i }; }).filter(Boolean).sort(function(a,b){ return a.s-b.s||a.o.t.length-b.o.t.length||a.i-b.i; }); }
    function syn(flou){ var ok=[]; alias().forEach(function(a){ if(!a.c[pays]) return; var e=a.t.length===Q.length&&a.t.every(function(t,i){ return t===Q[i]; }), s=e?-1:match(Q,raw,a.t,flou); if(s!=null&&(a.t.length<=Q.length+1)) ok.push({ a:a, s:s+(a.t.length-Q.length) }); });
      ok.sort(function(a,b){ return a.s-b.s; }); return ok; }
    function pose(list){ var ap=true; list.forEach(function(k){ var c=k.a.c[pays], p=k.a.ap||c.charAt(0)==='~'; if(!p) ap=false; c.replace(/^~/,'').split(';').forEach(function(l){ add(I.find(function(o){ return o.l===l; })); }); }); return ap; }
    var S=syn(false), ex=S.filter(function(k){ return k.s<0; }), R=rang(false);
    if(R.length){ R.forEach(function(r){ add(r.o); }); if(ex.length&&pose(ex)&&R[0].s>0) mode='voisin'; }
    else if(S.length){ mode=pose(ex.length?ex:S)?'proche':'synonyme'; }
    if(!out.length){ R=rang(true); S=syn(true); if(R.length) R.forEach(function(r){ add(r.o); }); if(S.length&&(!R.length||S[0].s<R[0].s)){ out=[]; vu={}; mode=pose([S[0]])?'proche':'synonyme'; } else if(R.length) mode='synonyme'; }
    if(!out.length&&taches&&Q.some(function(t){ return t.length>3; })){ var G=Q.filter(function(t){ return t.length>3; });
      I.map(function(o){ var T=toks((taches(o.l)||[]).join(' ')); return { o:o, n:G.filter(function(t){ return T.some(function(w){ return w.indexOf(t)===0||t.indexOf(w)===0&&w.length>4; }); }).length }; }).filter(function(r){ return r.n; }).sort(function(a,b){ return b.n-a.n; }).forEach(function(r){ add(r.o); }); if(out.length) mode='taches'; }
    if(!out.length){ mode='proche'; var t=tri(Q.join(' ')); I.map(function(o){ return { o:o, s:Math.max.apply(null,o.t.map(function(w){ return sim(t,tri(w)); }).concat([sim(t,tri(o.t.join(' ')))])) }; }).sort(function(a,b){ return b.s-a.s; }).slice(0,3).forEach(function(r){ if(r.s>0.42) add(r.o); }); }
    return { hits:out.slice(0,mode==='proche'?3:(max||8)), mode:out.length?mode:'vide' };
  }
  var NOTE={ exact:'', voisin:'Pas de fiche à cet intitulé exact. Les métiers qui s’en rapprochent :', synonyme:'', taches:'Aucun intitulé ne correspond, mais ces métiers comportent cette tâche :', proche:'Pas encore de fiche pour ce métier. Les plus proches dans l’observatoire :', vide:'Aucun métier proche. Essayez un mot plus courant, ou une tâche que vous faites.', court:'' };
  window.TJRech={ chercher:chercher, note:function(m){ return NOTE[m]||''; }, syn:SYN };
})();
