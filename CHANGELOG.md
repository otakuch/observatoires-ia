# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased] · Usage observé et WEF Future of Jobs 2027 (2 janvier 2027)

### Changed

- Un métier dont tous les chiffres publiés mesurent l'usage déjà observé de l'IA (Massenkoff & McCrory / Anthropic)
  affiche « n.d. », et le chiffre reste visible comme contexte. Seul « Enseignant-chercheur » (Suisse) est concerné
- Données ouvertes 0.5.0 : champ `observed_use` sur les sources qui publient un chiffre par métier

### Added

- Eloundou et al. : chiffre publié (occ_level.csv, dv_rating_beta) ajouté à 37 métiers suisses et 11 français qui
  n'avaient qu'un chiffre d'usage observé
- WEF Future of Jobs Report 2027, reprise de la pull request 1 : champ `wef_fojr_2027` sur 19 métiers suisses et
  13 français (évolution nette des emplois 2027-2032 attendue par les employeurs), affiché hors score sur /ch/, /fr/ et
  dans Trajectoires depuis `assets/wef-2027.js` (`node tools/build_wef_2027.mjs`)
- Même rapport dans 4 indicateurs (sans valeur, médianes inchangées), 2 entrées de veille et 1 jalon

### Fixed

- Par rapport à la pull request 1 : data engineers rattachés au rôle « Data engineers » (+23 %) et non « Big data
  specialists » (+31 %), assistante de direction retirée (valeur non imprimée dans le rapport), sixième édition et non cinquième
- /ch/ : mention d'une correction réglementaire des scores Digital Planet retirée, elle n'existe pas dans le calcul

## [Unreleased] · Scores fondés sur les seuls chiffres publiés (2 janvier 2027)

### Changed

- Le score d'un métier ne retient que les chiffres publiés métier par métier (Eloundou et al., OIT,
  Massenkoff & McCrory / Anthropic, Tufts). Les autres sources restent listées comme contexte
- Sans chiffre publié (96 métiers suisses, 81 français), le métier affiche « n.d. » et sort des moyennes, des filtres
  de score et des classements
- Données ouvertes 0.4.0 : champ `published_per_occupation` par source, `exposure_score_avg` et `exposure_score_primary`
  calculés sur ces seules sources, `null` sinon
- Méthodologie réécrite dans les quatre langues de /ch/ et sur /fr/. Textes sur une correction suisse des scores Tufts
  et sur un facteur réglementaire retirés : aucun des deux n'entre dans le calcul

### Fixed

- Mêmes sources et mêmes pistes d'évolution partout : pages Métiers, Trajectoires et données ouvertes. Les 26 métiers
  français concernés reprennent les pistes de /fr/, accents corrigés
- Massenkoff & McCrory : chiffre publié pour « DJ / Producteur musical » (SOC 27-3011, 6,3 %), niveau T1 partout
- Liens vers le formulaire de contact depuis trois Dispatchs, adresse e-mail de /ch/

## [Unreleased] · Revue de cohérence des notes (2 janvier 2027)

### Fixed

- Massenkoff & McCrory : 19 notes françaises du jeu de données, et les notes équivalentes des pages /ch/ et /fr/,
  reprennent le pourcentage de job_exposure.csv (mars 2026). Doublons de la même étude retirés
- Digital Planet · Tufts : la note suit la correction de 20 % écrite dans la citation (score publié x 0,8)
- /fr/ : les parts de tâches Coface (en %) ne comptent plus comme des notes sur 10, comme dans Trajectoires
- Années des sources alignées sur l'année citée. Eloundou et al. en 2024 partout
- Trajectoires reprend exactement les sources des données ouvertes (49 métiers en avaient moins)
- Copies src/ et src/site/ des données identiques à assets/

### Added

- Mention « source à confirmer » étendue à toutes les citations qui ne permettent pas de retrouver le document

## [Unreleased] · Notes de l'OIT en France et sources à confirmer (2 janvier 2027)

### Fixed

- France : 30 notes de l'OIT (document de travail 140) reprennent le score publié par les auteurs. 17 dépassaient
  d'au moins 1 point le chiffre de leur propre citation. 7 citations visaient un mauvais métier ou une mauvaise moyenne

### Added

- Suisse : mention « source à confirmer » sur les notes dont le document n'a pas été retrouvé ou ne donne pas de note
  par métier (McKinsey, NZZ, Le Temps, France Stratégie, Acemoglu & Restrepo, Goldman Sachs, 2 à 3 notes de l'OIT).
  Notes et scores inchangés. Sur /ch/, la fiche du métier indique combien de notes sont à confirmer

## [Unreleased] · Notes sans valeur par métier retirées (2 janvier 2027)

### Removed

- 99 notes que leur source ne publie pas par métier. Suisse : WEF Future of Jobs 2025 (59, croissance de
  l'emploi par fonction, pas d'exposition), MIT CCI (24, part de la valeur de l'IA par activité) et Eloundou et al.
  sans métier équivalent (10). France : Eloundou et al. sans métier équivalent (6). Aucun métier sans source

### Fixed

- Suisse : 42 notes de l'OIT (document de travail 140) reprennent le score moyen publié par métier ISCO-08
  (github.com/pgmyrek/2025_GenAI_scores_ISCO08) au lieu d'une valeur unique de 2 (et de 5 pour l'enseignement
  primaire). Rattachement aux métiers ISCO fait par l'observatoire, « métier proche » signalé
- Notes répétées laissées en place, source introuvable ou non consultable : McKinsey, NZZ, Le Temps,
  France Stratégie, Acemoglu & Restrepo, Goldman Sachs

## [Unreleased] · Notes Eloundou et al. remplacées par les chiffres de l'étude (2 janvier 2027)

### Fixed

- 222 notes attribuées à Eloundou et al. (148 en Suisse, 74 en France) étaient des valeurs arrondies par famille.
  Elles reprennent l'indice β noté par GPT-4 du fichier publié par les auteurs (github.com/openai/GPTs-are-GPTs,
  data/occ_level.csv), multiplié par 10, pour le métier O*NET déjà rattaché à chaque métier. Chaque citation
  nomme le métier américain et son code ; 33 rattachements à un métier proche sont signalés
- Moyennes recalculées, y compris 44 moyennes des fichiers de données qui ne correspondaient plus à leurs sources
- 16 notes sans métier équivalent dans l'étude restent à traiter : 10 en Suisse, 6 en France

## [Unreleased] · Sources vérifiées pour l'assistante de direction (2 janvier 2027)

### Fixed

- Suisse, assistante de direction : deux sources de potentiel ajoutées (Eloundou et al. 6,5 ; OIT, document
  de travail 140, 5,4) à la seule note d'usage constaté (2,3). Moyenne 4,7, et explication de l'écart dans la fiche
- Suisse, secrétaire médical·e : tâches de l'orientation gestion du brevet de médecine ambulatoire corrigées
  (facturation, encaissements, commandes)

## [Unreleased] · Pistes d'évolution corrigées, roue des compétences (1er janvier 2027)

### Fixed

- Suisse : employé·e de commerce, secrétaire médical·e et assistante de direction affichaient les pistes
  et deux notes d'études d'un présentateur TV. Pistes réécrites à partir des brevets et diplômes fédéraux
  (orientation.ch), deux notes retirées, moyennes recalculées
- Suisse : pistes et sources absentes de la fiche pour le designer d'interaction et le chef de projet IT,
  sources absentes pour le data scientist, reprises de la page Métiers en Suisse
- Suisse : 22 métiers renvoyaient à des dispositifs ou termes français (RE2020, ENM, PLIE, RASED, SACD…) ou
  comportaient une coquille
- France : domaines décalés (Inconnu, Recherche, Éducation) remis sur Médias & Audiovisuel, Droit &
  Justice, Immobilier & Conseil, Éducation & Formation ; ESPE devient INSPÉ
- Un métier voisin n'est plus proposé comme « moins exposé » si l'IA actuelle y réalise plus de travail

### Added

- Tableau de bord personnel : roue des compétences, niveau actuel et niveau visé, à remplir soi-même
  (`trajectoires-roue.js`, commun avec les exemples)

## [Unreleased] · Charte illustrée sur tout le site, version dosée (1er janvier 2027)

### Changed

- En-têtes clairs, titres serrés et boutons à angles doux sur toutes les pages hors Trajectoires :
  `assets/charte-illustree.css`, injectée en dernier par `tools/inject_cm.py`, et une section
  équivalente dans `ciel-marine-tableaux.css` pour `/ch/` et `/fr/`
- Illustrations : foule de métiers à l'accueil, trois métiers sur France, Suisse et Europe, aucune
  sur les tableaux de bord ni les dépêches. Couleurs des graphiques et données inchangées

### Fixed

- Europe : un ancien bloc de jetons gardait cette page en beige, hors de la charte du site
- Barre du site en anglais : le bouton de thème dépassait à droite à 1 280 px

## [Unreleased] · Trajectoires·ia : la charte de l'accueil sur toutes les pages (1er janvier 2027)

### Changed

- Tableaux de bord, fiche métier, situer, présentation et exemples reprennent la charte de l'accueil :
  titres, filets, blocs bleus, boutons et scène low poly en tête de page (`trajectoires-charte.css/.js`)
- Jauge en 25 cubes dans les tableaux de bord, portraits low poly à la place des initiales
- Image « Exporter en image » de la fiche redessinée, claire et sombre
- Vignettes et démos animées régénérées

## [Unreleased] · Trajectoires·ia : nouvel accueil illustré (1er janvier 2027)

### Added

- `trajectoires/index.html` : on tape son métier, la scène affiche un poste de travail et un mur de
  25 cubes (environ 4 % du travail chacun), puis un rapport : plan 2027, tâches, frictions, études,
  pistes, métiers voisins, comparaison. Listes « plus exposés », « moins exposés », « où évoluer »
- Image à partager créée sur l'appareil, et image d'aperçu `partage-trajectoires.jpg`
- `metiers-rapport.json`, généré par `tools/build_tableaux_trajectoires.mjs`
- Illustrations low poly détaillées (33 personnages au travail, 11 décors, cubes, sols) dans
  `trajectoires/illustrations/`, modélisées et rendues par `tools/illustrations_low_poly.mjs`

### Changed

- L'ancienne page d'accueil devient `trajectoires/presentation.html` ; les anciens liens vers ses
  sections (`#formules`, etc.) y renvoient
- Barre, titres et boutons accordés sur toutes les pages Trajectoires

## [Unreleased] · Singularité analogique, hypothèse à tester (30 décembre 2026)

### Added

- `singularite-analogique.html` (FR et EN) : hypothèse de recherche, six propositions réfutables,
  huit indicateurs affichés « n.d. », cas du microfilm. Aucun score du site n'en dépend
- Menu « Méthodologie » déroulant, lien en pied de page et section 13 de la méthodologie
- Veille : communiqué Kodak du 8 décembre 2026

## [Unreleased] · Trajectoires·ia : suites de l'analyse externe (30 décembre 2026)

### Added

- Recherche de métiers tolérante : féminin, pluriel, accents, fautes légères et mots courants.
  Sans fiche exacte, la page le dit et propose les métiers les plus proches
- Fiche métier : « Ma réponse » en 30 secondes, reprise des tâches, du secteur et de l'objectif
  saisis dans Situer, plan sur 90 jours avec dates et fichier d'agenda, dossier de 2 pages
  pour un conseiller, relais CEP (France), orientation.ch et viamia (Suisse)
- `assets/mesure.js` : Google Analytics chargé seulement après accord, choix modifiable en bas de page
- `assets/polices.css` et `assets/fonts/` : polices hébergées sur le site, plus d'appel à Google Fonts
- `tools/verifier_trajectoires.mjs` : contrôle des libellés, des échelles et de 210 recherches courantes

### Changed

- Métiers voisins : regroupements par tâches et compétences proches, à relire par des professionnels,
  à la place du rapprochement par la première lettre du code FAP
- Seules les notes sur 10 entrent dans la fourchette. Les parts de tâches (Coface) et la prime
  de prix (Imas & Mandel) s'affichent à part, dans leur unité
- Mention « Lecture par famille de métiers » quand plusieurs métiers partagent les mêmes sources
- Accessibilité des pages Trajectoires : contrastes, zones tactiles, repères, lien « Aller au contenu »,
  liste de recherche utilisable au clavier. Sur téléphone, trois sections longues se déplient à la demande

### Fixed

- `metiers-ia-fr.json` : `exposure_score_avg` de 19 métiers mélangeait des échelles différentes
- Texte « sans tracker » de la page À propos, qui ne correspondait pas à la pratique

## [Unreleased] · Orientation et embauches de jeunes depuis 2019 (28 décembre 2026)

### Added

- `observatoires/france.html`, section « Choisir ses études » : quadrant interactif et
  tableau repliable de 36 métiers visés, avec leur exposition à l'IA et les embauches de jeunes en CDI, comparées à 2019 ou à
  novembre 2022. Point de départ : article d'Alain Goudey sur Parcoursup 2027
- `assets/data/embauches-jeunes-metiers-lift-2026.json` : données de la section, recalculées
  depuis le tracker du LIFT (HEC Paris, CC BY 4.0)
- Veille, indicateur France et tableau `/fr/` v89 (une tuile Prédictions)

### Changed

- Page France, note LIFT : précision sur novembre 2022, sommet d'après-Covid

## [Unreleased] · Trajectoires·ia : tableaux de bord et responsabilités nouvelles (24 décembre 2026)

### Added

- `trajectoires/tableau-personnel.html`, `tableau-equipe.html`,
  `tableau-organisation.html` : trois tableaux de bord interactifs. Personnel :
  usage du temps libéré, responsabilités à prendre, plan à 90 jours, texte
  d'entretien. Équipe et Organisation : démonstrations modifiables (données
  fictives), saisies gardées dans l'onglet seulement, export CSV pour Organisation
- `exemples-tableaux.html` : sept exemples remplis (fictifs) en trois colonnes, avec
  parcours, roue des compétences, actions et activité
- `trajectoires/index.html` : page principale reprise dans l'interface des tableaux de
  bord (panneaux à colonnes, aperçu interactif), styles dans `trajectoires-accueil.css`
- Exemples de tableaux présentés par vignettes cliquables (`trajectoires/vignettes/`,
  produites par `tools/vignettes_tableaux.mjs`) ; tâches en bulles sélectionnables sur
  « Situer mon métier » et la fiche métier
- Démonstrations animées des trois tableaux (`trajectoires/demos/*.gif`, 1920 × 1080,
  produites par `tools/demos_tableaux.mjs`), ouvertes en pop-up au clic
- `trajectoires-responsabilites.js` : dix responsabilités nouvelles, classées par
  règles selon la tendance du métier, les IA en concurrence, les frictions et
  l'expérience
- Fiche métier : section « Le temps libéré par l'IA, pour faire quoi ? »
- Présentation : section sur le temps libéré et l'anticipation côté RH
- `trajectoires/metiers-tableaux.js`, généré par
  `tools/build_tableaux_trajectoires.mjs` : à relancer après chaque mise à jour
  des données de la fiche métier

### Changed

- `trajectoires/index.html`, section Formules : quatre formules par abonnement avec
  leurs prix (mensuel ou annuel, CHF ou EUR), comparatif et inscription « Me prévenir »
  par formule (Mailchimp, champ Source). Aucun paiement ni compte à ce stade.
  Prix et textes à garder identiques dans `trajectoires-formules.js` et la page
- `exemple-equipe.html` et `exemple-organisation.html` redirigent vers les
  tableaux de bord, qui reprennent leur contenu avec les scores à jour
- Onglet « Tableaux de bord » dans la barre Trajectoires·ia

## [Unreleased] · Trajectoires·ia : barre commune, fiche interactive, mode clair (22 décembre 2026)

### Changed

- Les 6 pages `trajectoires/` partagent la barre du site, les onglets et les
  marges (`trajectoires-commun.css`, `trajectoires-commun.js`)
- Mode clair par défaut, sans suivre la préférence système ; le mode sombre
  reste disponible par le bouton
- Bouton « Partager en image » renommé « Exporter en image »
- Menu « Pays » : chaque page métiers est rattachée à son pays (pays en gras,
  métiers en retrait), à l'identique sur tout le site, ordinateur et mobile
- Menu mobile des tableaux de bord : les liens du groupe « Pays » ne sont plus
  collés sur une même ligne

### Added

- Fiche métier interactive : choix de la technologie, détail de chaque tâche,
  retrait des tâches non exercées avec recalcul, filtre des sources par niveau
  de preuve, adresse de la page synchronisée avec le métier
- `trajectoires/taches-onet.json` : tâches O*NET, chargées à la demande, au format
  `[original anglais, traduction]` ; 3971 libellés traduits par une IA, non relus,
  avec une mention et l'original anglais sur la fiche

### Fixed

- Réintègre les PR #3 et #4 (9 décembre), absentes des livraisons des 18 et 21 décembre

## [Unreleased] · Trajectoires·ia : pleine largeur et impression légère

### Changed

- Pages `trajectoires/` : les blocs occupent toute la largeur de l'écran sur
  desktop (plus de colonne centrée à 1120-1376 px), marges latérales fluides
- Accueil Trajectoires·ia : l'introduction « Pourquoi cet outil » passe sur
  deux colonnes
- Barre de navigation des pages Trajectoires·ia : ajout de « Métiers en
  Suisse », « Métiers en France » et « Trajectoires·ia »

### Added

- `trajectoires/trajectoires-print.css` : feuille d'impression partagée,
  fond blanc, texte sombre, navigation et contrôles masqués, seuls les
  repères de couleur utiles imprimés, sauts de page propres (A4)
- Bouton « Imprimer / PDF » sur la fiche trajectoire et les trois exemples
- Fiche trajectoire : bouton « Partager en image » qui génère dans le
  navigateur une carte PNG 1200 × 1500 (métier, exposition, tendance, IA la
  plus en concurrence, 3 pistes, lien vers l'outil), à télécharger ou
  partager (partage natif sur mobile), avec copie du lien de la fiche
- Mode clair pour les pages `trajectoires/` (`trajectoires-clair.css`) : il suit
  le réglage clair/sombre du site (`obs-theme`, sinon préférence système),
  bouton Clair/Sombre dans la barre du haut
- Carte « Partager en image » : choix fond sombre ou fond clair

## [Unreleased] · treemap dashboards `/ch/` and `/fr/`

### Fixed · treemap height (2026-12-09)

- The treemap was squeezed to about 160 px on short screens and its SVG was
  stretched (`preserveAspectRatio="none"`), which distorted the labels. It now
  takes most of the window height (520 to 960 px, 62 % of the screen on
  mobile), the matrix tab scrolls to reach the legend, and the SVG keeps its
  proportions

### Changed · one Ciel & Marine interface for both countries

- `ch/` and `fr/` now hold the live dashboards (first commit: files as
  deployed, unchanged), so the repository matches the server
- `assets/ciel-marine-tableaux.css` and `assets/ciel-marine-tableaux.js`:
  one style layer and one treemap renderer, injected identically into both
  pages by `tools/inject_tableaux.py` (between `CMT:BEGIN` / `CMT:END`)
- Charter: navy header, blue for interaction only, orange exposure scale
  (`--exp-1` to `--exp-5`) on tiles and legend, Figtree throughout
- Same level of detail: domain tiles show name, average score, number of
  jobs and a « détail » hint; job tiles show name and weighted score;
  same back bar, legend, summary bar and detail panel order
- Switzerland: skip link, ARIA tabs, FR/CH switch, « Plus » menu (À propos,
  Formations), same tab order as France; empty « Régulation » list column
  removed; long reinvention note folded into a disclosure
- France: header subtitle and legend title aligned on Switzerland
### Added · the dashboards are part of the main site

- Main navigation (« Pays » menu, mobile menu, footer) lists « Métiers en
  Suisse » (`ch/`) and « Métiers en France » (`fr/`), in every page that
  inlines `components.js` and in `assets/components.js`
- Home page: « Tableaux de bord des métiers » section with one card per
  country
- Country pages and comparer: links to the dashboards open in the same
  tab, as site pages (relative `../ch/`, `../fr/`), no longer as external
- Both dashboards show the site's navy navigation bar (same links, current
  entry highlighted), which replaces their « Accueil observatoire » tab
- `sitemap.xml`: `/ch/` and `/fr/`

- No data, score, source, job or domain label changed (checked by comparing
  the inline data arrays before and after)

## [0.6.3] · 2026-12-07

### Added · Trajectoires·ia (free version)

- New folder `trajectoires/`: `index.html` (presentation), `situer.html`
  (job, country, sector, experience, tasks) and `trajectoire.html` (job
  sheet: outlook summary, frictions, competing AI categories, exposure
  range from the sources, three reinvention paths, 3-step plan). Data
  embedded from `metiers-ia-ch.json` and `metiers-ia-fr.json`
- Paid formulas shown as « Bientôt disponible », linked to `contact.html`
- Tasks, employer sectors, trends, frictions and AI categories per job
  are editorial (to validate); the average exposure is recomputed from
  sources normalised to 0-10
- Nav: « Trajectoires » entry (desktop, mobile, footer), FR and EN keys
  `nav.trajectoires`; home page section `#trajectoires`; sitemap entries
- Examples (fictional profiles, observatory data): `exemple-personnelle.html`
  (Trajectoire personnelle report, chef de communication, Switzerland and
  France), `exemple-equipe.html` (team interface, Switzerland) and
  `exemple-organisation.html` (organisation interface, France), presented
  in a new `#exemples` section of the Trajectoires home page
- « Exporter en PDF » button on the free job sheet (browser print, A4)

## [0.6.2] · 2026-12-03

### Added · catalogue entry for the economiesuisse special debrief

- `briefings.html`: entry `#S01`, debrief of the economiesuisse round
  table of 5 November 2026 in Lausanne, « Les PME utilisent déjà l'IA.
  En 2027, elles devront savoir dire ce qu'elles en font. »
- Deliberately without a link: `special: true` and `inProgress: true`,
  two flags the renderer already supports. The card shows « Édition
  spéciale » and « En cours de rédaction », a plain-text title and
  « Publication imminente » instead of the reading link. No change to the
  renderer or the CSS
- Numbered outside the series (`S01`), since #011 is the Switzerland 2027
  roadmap; listed first in the catalogue

### Fixed · latest dispatch on the home page

- `tools/sync_data.py` now ignores entries in preparation (`inProgress`)
  as well as announced ones (`upcoming`) when choosing the « Dernière
  dépêche » of the home page, which stays on #010

## [0.6.1] · 2026-10-18

### Changed · full-width text and blocks on desktop, block consistency

- Reading caps removed: paragraphs, titles, ledes and boxes now fill the
  common 1,280 px container instead of stopping at 68ch, 62ch or 680 to
  1,000 px (main pages, dispatches, briefings, matrices, country sheets)
- One text edge site-wide: every page now aligns text on the same left
  and right margins at 1,440 px (112 / 1,328 px); dispatches #008 to #010,
  #006, the matrices, the style guide and the post-factum #002 were off by
  32 to 80 px
- Section rails (« § 01 / rubrique », methodology numbering) moved above
  the content, as the manifesto and context blocks already were
- Grids rebalanced where widening left holes: #005 key figures (4 × 2),
  #002 BCG map (3 × 2), debate and archetype grids (4), Switzerland and
  France insight cards (3 × 2), home field notes (3), France sector cards
- Dispatch #002 post-factum brought into the charter: navy header instead
  of a cream block under white text, readable logo and menu, navy
  sovereignty band
- #005 press lede set in Figtree like the rest of the site (was Tinos)
- Legacy inline colours in dispatches (coral, red, black bars) mapped to
  the charter like the SVG colours
- Contrast fixes found during the audit: debate takeaway and Europe
  clusters in dark mode, JSON schema block on Données, EU column on
  Comparer, BCG percentages, Europe layer chips, post-factum footer
- Checked: no horizontal scroll at 390, 834, 1,440 and 1,920 px on the
  28 pages, no script error, data files unchanged

## [0.6.0] · 2026-10-18

### Added · country sheet with map on the Switzerland and France pages

A « Le pays en un coup d'œil » section now opens both country pages, right
under the navy header: a map with switchable layers, structural facts with
source, date and tier, and an accessible table of the map data.

- Switzerland: 26 cantons and lakes; layers official languages, FSO major
  regions (NUTS 2), concern about AI from the University of Zurich survey
  (7 May 2026: 49 % French-speaking, 37 % German-speaking, Ticino n.a. since
  not covered; cantons assigned by majority language, noted on the map);
  facts 26 cantons, 9,124,300 inhabitants end 2025 (FSO), main languages 2023
  (FSO), 7 major regions, occupations mapped
- France: 13 mainland regions plus 5 overseas tiles; layers regions and AI
  exposure by region, which stays n.a. until a dated regional series exists;
  facts 18 regions, 101 departments, 69.1 million inhabitants on 1 January
  2026 (Insee, provisional), occupations mapped
- Single source `assets/data/fiche-pays.json` (new dataset, CC BY 4.0
  compilation) and `assets/geo/` (paths pre-projected and simplified);
  occupation counts read from the métiers files
- `tools/build_fiche_pays.py` writes the block between `FICHE-PAYS` markers,
  checks the rest of each page is unchanged, `--check` / `--remove`
- Works without script (French, first layer) and offline (inline data);
  follows the site language through the `lang` attribute; labels hidden on
  phones, data table always available; contrast AA in both themes
- Map attribution shown under each map. Swiss boundaries: FSO GEOSTAT,
  free use with attribution, commercial use on request (opendata.swiss
  « terms_by_ask »). French boundaries: IGN Admin Express, Licence Ouverte

## [0.5.1] · 2026-10-18

### Changed · « Ciel & Marine » on the sub-pages

The 12 dispatches of `briefings/`, the two matrices of `infographies/` and
`templates/TEMPLATE-dispatch.html` now follow the charter. Same method as the
main pages: one block between `CM:BEGIN` / `CM:END` markers at the end of
`<head>`, nothing else changed (checked byte for byte against 0.5.0, scripts
pass `node --check`), `--remove` restores every page.

- New layer `assets/ciel-marine-sous-pages.css`. Pages built on the site
  template (dispatches 01 to 04, template, matrices) receive both layers;
  pages built on the Dispatch·iA kit (05 to 10, #004 sponsored) receive the
  sub-page layer only, because their own `--measure` and layout tokens must
  stay untouched
- `tools/inject_cm.py` now discovers `briefings/`, `infographies/` and
  `templates/` by itself and picks the family from the page header: a new
  dispatch gets the charter on the next run
- Dispatch·iA tokens mapped to the site: cream paper -> white and pale blue,
  editorial red -> steel, signal blue -> interactive blue, warm ramp ->
  exposure orange ramp, the #006 colours -> navy and sky; dark theme derived
  from navy
- Headers, controls bar, dark bands (TL;DR, call to action, partner word)
  and footers in navy, with tokens redefined inside each band so every text
  turns light; cards and KPI tiles placed in a band keep dark text
- Figtree served from `assets/fonts/` (SIL OFL 1.1, licence included) under
  the names the kits call (Fraunces, Inter, Instrument Sans): titles and body
  switch, monospace source lines stay as they are
- Chart colours written as SVG attributes by the dispatch scripts remapped
- Footer of dispatches 01 to 04 and of both matrices now linked by
  `tools/sync_data.py` (last update 1 October 2026, version from this file)
- Contrast (WCAG AA, light theme, 1440 px), on the six dispatches measured
  before and after: failing texts 261 -> 26, the rest mostly 10 px chart
  labels; phone overflow removed on #008, #010 and both matrices

## [0.5.0] · 2026-10-18

### Changed · pages linked to every reference dataset

`tools/sync_data.py` now derives every copied value and every count written
in the text from `assets/data/` and from the `BRIEFINGS` catalog of
`briefings.html`. Data files are untouched (checksums identical). Each
replacement is anchored and must find the expected number of occurrences,
otherwise the script stops without writing. `--check` exits 1 on drift.

- Home · « Dernière dépêche » block now follows the catalog: #010
  (16 September 2026) instead of #006 (May 2026), link included
- Home · field report eyebrow follows the latest entry (October 2026, was
  April 2026)
- Footer on every page · last update = most recent data date (1 October
  2026, was 24 May 2026) · version read from this CHANGELOG
- Méthodologie · dataset descriptions corrected against the files:
  indicators FR 15 -> 24, CH 10 -> 18, total 33 -> 42 · up to 18 sources per
  indicator (was 14) · timeline 2022-2026 (was 2019-2026) · economists FR
  12 -> 55, CH 18 -> 54, total 42 -> 70 (distinct names)
- À propos · datasets sentence: 23 -> 42 indicators, 40 -> 104 milestones,
  38 -> 70 economists, 27 -> 122 field reports
- Données · new generated list of the 14 analytical datasets (entries,
  size, compilation date, direct download); the page offered only 2 files
- Offline fallbacks (exposure and diffusion charts) and the three radars
  are now checked against their reference on every run

### Changed · reading layout and responsive

New sections 13 to 19 of `assets/ciel-marine.css` (still injected by
`tools/inject_cm.py`, still removable as one block).

- `--measure` (68ch) defined: it was used by the ds-* blocks but undefined,
  so their paragraphs ran across the full width
- One left text edge per screen width: ds-* blocks and closing call to
  action were 32 px to the left, nested section heads 32 px to the right
- « label | text » grids (manifesto, context) become one column, label above
- Field report cards: title no longer overflows onto the summary, date no
  longer breaks in two
- Minimum reading sizes on phone: section subtitles 12 -> 16 px, labels and
  notes 14 px, source lines 12.5 px
- Tablet: field reports in two columns, cross links stacked; phone: centred
  call to action left-aligned, full-width buttons, 44 px targets, wide
  tables scroll inside their box
- Charts and radars recoloured: exposure in orange, adoption in navy,
  recruitment decline in dark orange, CH/FR in sky/navy; dark mode plates
  move from cream paper to Ciel & Marine tokens; radar captions updated
  (« en orange », « en bleu marine »)
- `theme-color` set to navy

## [0.4.0] · 2026-10-17

### Changed · « Ciel & Marine » visual charter on the 13 main pages

New additive layer `assets/ciel-marine.css`, injected at the end of each
page `<head>` by `tools/inject_cm.py` between `CM:BEGIN` / `CM:END`
markers. No markup, script or data rewritten: overrides by source order
and tokens only. Removing the block (`--remove`) restores « Encre &
ardoise » byte for byte.

- Navy navigation, page headers and footer · sky pill CTAs
- Single sans family (Figtree) · monospace kept for source labels
- Key figures as floating cards, one colour per figure
- Editorial emphasis in steel blue, interactive blue reserved to links
- Light and dark themes, contrasts checked against WCAG 2.1 AA

### Fixed · pages linked to the reference datasets

Each page embeds its own copy of `window.VEILLE_DATA`. Copies had
drifted: 108, 109 or 121 entries against 122 in `assets/data/veille.json`,
so the home page missed the 13 latest publications and the Données page
exported incomplete CSV and JSON files. New `tools/sync_data.py` copies
the reference files into every page (no value changed, rest of each file
checked identical) and updates the entry counts and sizes shown on
`donnees.html` (veille.json was shown as 6 entries, ~3 KB).
Run it after every data update; `--check` exits 1 on drift.

## [0.3.16] · 2026-05-08

### Removed · 9 sections including duplicate ARCHÉTYPES blocks

User feedback identified duplicate blocks across the Dispatches.
Investigation confirmed that the ARCHÉTYPES Ferguson section
appeared twice in each Dispatch (`brief-archetypes` block and
`brief-arch` block) referencing the **exact same i18n keys** with
different HTML formatting · a strict content duplication.

Beyond duplicates, several sections had accumulated over the v0.3.x
series that diluted the analytical signal-to-noise ratio. User
directive: keep only the 5 most important and pertinent analytical
blocks.

Sections removed from all 3 Dispatches:
- **LANDSCAPE** · paysage section redundant with Hero
- **BY THE NUMBERS** · KPIs duplicating Empirie figures
- **EXPERT QUOTE** · purely aesthetic
- **DECISION CHECKLIST** · redundant with new Actions CTA
- **ROLES** · `brief-roles-section` overlapping with Cartographie BCG
- **AI AS LEVERAGE / TOOLKIT** · generic content
- **ARCHÉTYPES FERGUSON** · `brief-archetypes` (top duplicate)
- **ARCHÉTYPES** · `brief-arch` (bottom duplicate, identical content)
- **SOUVERAINETÉ NUMÉRIQUE** · sectoral but non-analytical

### Kept · 5 analytical blocks (the intellectual core)

1. **LECTURE CRITIQUE** · 5 numbered objections to alarmist
   narrative (Big Tech / Garicano / Trammell / Davenport-Paredes /
   Champniss-Wu)
2. **CARTOGRAPHIE BCG** · 6 segments of AI Labor Disruption
3. **EMPIRIE** · 5 sectoral local sources (KOF/HSLU/SNB/Colombus/
   Sturm for D01 · Coface/Marquier/Ferguson/Kelio/Alegria for D02)
4. **DÉBAT** · 4 divergent positions (Bear/Empirical/Macro/Bull)
5. **TCO** · 4 cards on real AI economic costs

### Added · "3 actions à entreprendre dès maintenant" CTA refactor

The previous generic ACTION CTA section (2 contact-oriented cards)
has been refactored into a substantive operational block presenting
**3 sector-specific concrete actions** numbered 01/02/03, with an
optional follow-up link to the contact page at the bottom.

Cards changed from `<a>` (links) to `<article>` (recommendations
to read). Each card has a number badge in the top-right corner,
a uppercase tag, a serif title, and a body paragraph with `<strong>`
emphasis on the key concept.

#### D01 Banque retail suisse · 3 actions
1. **Cartographier** · Auditer les bundles de tâches des conseillers
2. **Piloter** · Lancer un pilote d'augmentation IA mesuré
3. **Réviser** · Recalibrer le ROI IA pour intégrer la culture

#### D02 Cadres France · 3 actions
1. **Cartographier** · Trier les fiches de poste par valeur cognitive
2. **Préserver** · Ne pas geler le pipeline junior
3. **Trianguler** · Auditer trimestriellement les indicateurs locaux

#### D03 Luxe horlogerie · 3 actions
1. **Différencier** · Politique d'augmentation IA asymétrique
2. **Investir** · Renforcer les fonctions d'incarnation humaine
3. **Auditer** · Surveiller la qualité narrative des contenus IA

All 3 actions per dispatch in FR + EN = 18 contents added (28 i18n
keys per dispatch including eyebrow/title/lede/followup/followup_cta).

### Modified · CSS additions for new CTA structure

Added in style.css (~50 lines):
- `.brief-cta-grid--3` · 3-column grid (1fr 1fr 1fr)
- `.brief-cta-card--action` · non-hover variant for `<article>` cards
- `.brief-cta-card-num` · numeric badge top-right
- `.brief-cta-followup` · centered followup zone with top border
- `.brief-cta-followup-text` · 14.5px Instrument Sans muted
- `.brief-cta-followup-link` · signal red underlined link
- Mobile responsive breakpoint at 880px

### Removed · 133 orphan i18n keys per dispatch

After removing the 9 sections, 133 i18n keys per dispatch
(`b{N}.arch.*`, `b{N}.bcg.*` partial, `b{N}.role.*`,
`b{N}.toolkit.*`, etc.) became orphaned. All 399 orphan entries
across the 3 dispatches × 2 languages = 798 entries removed
from i18n FR + EN blocks to eliminate dead code.

Final clean state per dispatch:
- D01: 132 i18n keys used / 132 defined · 0 orphans
- D02: 132 i18n keys used / 132 defined · 0 orphans
- D03: 124 i18n keys used / 124 defined · 0 orphans

### Volumetric reduction

| Dispatch | HTML source before | After section removal | After i18n cleanup | Bundled v0.3.16 |
|---|---|---|---|---|
| D01 Banque suisse | 152,026 | 136,126 (-10%) | 91,439 (-40%) | 425 KB |
| D02 Cadres France | 159,184 | 143,390 (-10%) | 95,594 (-40%) | 439 KB |
| D03 Luxe horlogerie | 150,714 | 134,823 (-10%) | 82,385 (-45%) | 426 KB |

The bundled file size remains in the same range because the build
process inlines components.js (~250 KB shared across dispatches),
which dominates the total. Source size reduction of 40-45% is
substantial and reflects the elimination of dead code.

### Fixed · `b3.disc.tag` orphan reference

Pre-existing bug in D03 where `b3.disc.tag` was referenced in HTML
but missing from i18n FR + EN blocks (resolution would have shown
the literal key "b3.disc.tag" in the rendered page). Added
`"b3.disc.tag": "Disclosure"` to both FR and EN blocks for parity
with D01 and D02.

### Architecture · final Dispatch structure

```
1. HERO
2. LECTURE CRITIQUE       → 5-item analytical bloc
3. CARTOGRAPHIE BCG       → 6-segment matrix
4. EMPIRIE                → 5-source sectoral evidence
5. DÉBAT                  → 4-position political-historical
6. TCO                    → 4-card economic critique
7. SOURCES & TRAÇABILITÉ
8. DISCLOSURE ÉDITORIALE
9. ACTIONS                → NEW · 3 numbered concrete actions
10. BACK
```

### Datasets unchanged from v0.3.15
- 76 verified field reports
- 71 timeline milestones
- 46 FR economists
- 49 CH economists

### Fixed · Footer version
Bumped from `v0.3.15 · build 2026.05.08` to `v0.3.16 · build 2026.05.08`.

### Notes
- This release is the largest structural cleanup since v0.3.0.
  The Dispatches now articulate cleanly the 5 analytical dimensions
  of the observatory (substitution-creation via Empirie + BCG ·
  meta-epistemology + psychological + bundle theory + historical
  via Lecture critique · economic via TCO · political-historical
  via Débat) followed by 3 concrete actions.
- All 14 new CTA i18n keys (× 3 dispatches × 2 languages = 84 total
  new content entries) resolve correctly under the test harness.
- The followup link in the new CTA points to
  `../contact.html?dispatch={001|002|003}` preserving the existing
  contact form's dispatch parameter routing.
- Backup of v0.3.15 source HTML preserved in `/site/briefings_backup/`
  (not included in github-repo zip) for reference.

---

## [0.3.15] · 2026-05-08

### Changed · Critical Reading section readability refactor

This release refactors the Critical Reading sections of all 3
Dispatches to reduce reader drop-off. User feedback identified
the previous version as too text-heavy, with disproportionately
long items 04-05 (Davenport meta-epistemological + Champniss/Wu
psychological) compared to items 01-03 (Big Tech / Garicano /
Trammell). The refactor uniformizes block sizes, removes inline
source attributions, and adds visual paragraph separation.

### Modified · Critical Reading lede in 3 Dispatches

Reduced from ~940 chars to ~300 chars (3 sentences):
- D01 Banque suisse: 900 → 300 chars
- D02 Cadres France: 937 → 295 chars
- D03 Luxe horlogerie: 948 → 312 chars

The lede now simply announces the 5 objections without
pre-detailing them, leaving the substance to each numbered item.

### Modified · 5 critical items × 3 dispatches × 2 languages

All 30 body contents rewritten with uniform structure:
1. Empirical finding with key figures (1-2 sentences)
2. Mechanism/explanation (2-3 sentences)
3. Visual paragraph break (<br><br>)
4. Sector implication starting with "Conséquence pour [secteur]"
   (FR) or "Implication for [sector]" (EN)

### Modified · Source attributions moved out of body text

Per user feedback, all source attributions (authors, publications,
dates, institutions) have been removed from the body text of items
01-05 and consolidated exclusively into the brief-critical-source
line at the bottom of each block. The body text now contains only
the substantive arguments and key figures, while attributions
appear in the dedicated source citation line.

### Size uniformization · final distribution

| Item | D01 | D02 | D03 |
|---|---|---|---|
| t1 body | 809 | 877 | 864 |
| t2 body | 796 | 839 | 833 |
| t3 body | 820 | 880 | 831 |
| t4 body | 1078 | 1065 | 1096 |
| t5 body | 1135 | 1118 | 1146 |

Items 01-03 are now uniform (796-880 chars). Items 04-05 are
denser (1065-1146 chars) because they intrinsically cover more
notions (meta-epistemology aggregates 10+9+19 predictions and
3 critique sources · psychological dimension covers Wu et al.
4 studies + Microsoft/CMU CHI 2025 + Liu et al. HBR companion).
The 35% size differential between items 01-03 and 04-05 is the
acceptable compromise between uniformity and substance preservation.

### Volume reduction summary

Total Critical Reading section size before/after refactor (FR):

| Dispatch | Before v0.3.15 | After v0.3.15 | Reduction |
|---|---|---|---|
| D01 Banque suisse | 5,981 chars | 4,938 chars | -17% |
| D02 Cadres France | 7,489 chars | 5,074 chars | -32% |
| D03 Luxe horlogerie | 7,092 chars | 5,070 chars | -29% |

Items 04-05 received the largest reduction (~50% volume cut)
while preserving all substantive findings. Items 01-03 received
a light edit (~5-10% reduction). The information density is now
more uniform across the 5 numbered objections.

### Source citation lines enriched

Source lines for items 04 and 05 now consolidate all attributions
that were previously inline in the body, listing all relevant
sources (Davenport/Paredes HDSR + Arntz et al. OECD + Frey/Osborne
Oxford for item 04; Champniss HBR + Wu et al. Scientific Reports
+ Microsoft/CMU CHI 2025 + Liu et al. HBR for item 05).

### Visual paragraph separation

All 15 items × 3 dispatches × 2 languages = 30 body contents
now contain exactly one <br><br> separator between the analysis
paragraph and the sector implication paragraph, providing clear
visual separation in the rendered HTML.

### Architecture preserved
- 5-item Critical Reading structure unchanged
- 6 analytical dimensions unchanged
- FR/EN i18n system fully functional
- Build and validation pipelines clean

### Datasets unchanged from v0.3.14
- 76 verified field reports
- 71 timeline milestones
- 46 FR economists
- 49 CH economists

### Fixed · Footer version
Bumped from `v0.3.14 · build 2026.05.07` to `v0.3.15 · build 2026.05.08`.

### Notes
- This release is a pure UX/readability refactor · no analytical
  content was removed, only condensed and restructured for
  improved cognitive flow.
- All 27 critical reading keys (lede + t1-t5 × title/body/source)
  resolve correctly in FR and EN across the 3 Dispatches.
- The refactor was driven by user feedback emphasizing reader
  retention as a priority for COMEX/CFO/HR decision-makers
  consuming the Dispatches.

---

## [0.3.14] · 2026-05-07

### Added · Champniss HBR Psychological Costs Critique

This release integrates the Champniss article from Harvard Business
Review (May-June 2026) "The Psychological Costs of Adopting AI" as
the 5th objection in the Critical Reading section of all 3
Dispatches. This is a major intellectual addition: it opens a 6th
analytical dimension (psychological-behavioral) previously absent
from the dashboard, alongside substitution-creation, organizational
maturity, TCO, meta-epistemological and historical-allocator.

- **Guy Champniss · Harvard Business Review** (May-June 2026)
  "The Psychological Costs of Adopting AI"
  Author: visiting professor at IE Business School Madrid, founder
  and director of Meltwater Consulting (UK firm specialized in
  behavioral science).

Central thesis: while most companies focus on efficiency and
productivity advertised by AI vendors themselves, converging
empirical data document that AI produces measurable negative
psychological consequences on employee motivation that can cancel
productivity benefits and place already fragile ROI models under
additional pressure.

### Added · Wu et al. Scientific Reports primary source

Main academic source cited by Champniss · the most rigorous
experimental evidence available in 2026 on AI psychological costs:

- **Wu, Liu, Ruan, Chen, Xie · Zhejiang University**
  Scientific Reports / Nature Portfolio · 29 April 2025
  DOI 10.1038/s41598-025-98385-2

Methodology and findings:
- 4 online experimental studies, 3,562 total participants
- Real professional tasks: performance reviews, emails, Facebook
  posts, brainstorming
- Randomized conditions with/without generative AI assistance
  between Task 1 and Task 2
- Performance augmentation effect: AI improves quality and
  efficiency (longer/more analytical reviews, warmer/more
  empathetic emails)
- Psychological deprivation effect: when transitioning from AI
  collaboration to solo work, intrinsic motivation drops by 11%
  on average, boredom rises by 20%, medium effect size d=-0.44
- Documented mechanism: AI collaboration bypasses precisely the
  most cognitively stimulating parts of tasks, which are what
  makes work intrinsically satisfying

### Added · Liu et al. HBR companion article

Managerial translation of the Wu et al. study by the same authors:

- **Liu, Wu, Ruan, Chen, Xie · Harvard Business Review** · 13 May 2025
  "Research: Gen AI Makes People More Productive and Less Motivated"

Three structuring operational recommendations for CFOs and HR:
1. Map tasks by intrinsic cognitive value · do not systematically
   delegate tasks that produce meaning and challenge
2. Design augmentation policies that preserve perceived control
3. Anticipate the deprivation effect when returning to solo tasks

### Modified · Critical Reading section in 3 Dispatches

All 3 Dispatches receive a 5th critical reading item (numbered 05)
with sector-adapted content:

- **D01 Swiss banking** (~1100 chars FR body): focuses on advisor
  40% admin time freed by AI (Colombus 2025) · risk that
  psychological debt cancels ROI if time is not redeployed to
  high-cognitive-value advisory · AI executes, advisor decides

- **D02 French executives** (~1900 chars FR body, densest item):
  central piece because the psychological-behavioral dimension
  directly touches 2026-2030 HR policies · Brynjolfsson +15%
  productivity must be weighed against psychological debt if
  juniors are systematically AI-augmented · 3 operational
  recommendations from Liu et al. HBR explicitly cited

- **D03 Luxury watchmaking** (~1700 chars FR body): structurally
  incompatible with attention manufacture · 3 operational risks
  documented (support functions / clienteling / artisans) ·
  asymmetric AI policy by function · ROI must explicitly integrate
  psychological debt

Both FR and EN versions added with full sector-specific content.

### Modified · Critical Reading lede in 3 Dispatches
Updated from "Four converging sources" to "Five converging sources"
with explicit mention of Champniss/Wu as the 5th
psychological-behavioral objection. Both FR and EN versions updated.

### Added · 3 reports in veille
Champniss HBR · Wu et al. Scientific Reports · Liu et al. HBR
companion. Total: 76 verified field reports (no duplicates).

### Added · 2 timeline milestones
- May 2026: Champniss HBR publication
- April 2025: Wu et al. Scientific Reports publication
Total: 71 milestones.

### Added · 2 economist entries in FR database, 2 in CH database
Guy Champniss (IE Business School / Meltwater Consulting) and Wu/
Liu/Ruan/Chen/Xie team (Zhejiang University) added to both bases
as transversal sources. FR economists: 46. CH economists: 49.

### Architecture · Critical Reading section now spans 5 numbered items

The Critical Reading section in each Dispatch now presents 5
numbered objections to the alarmist narrative:
- 01: Big Tech 2026 headcounts ≈ 2022 despite $700B AI CapEx
- 02: Jobs are task bundles tied to authority (Garicano)
- 03: Sector-specific objection (varies per dispatch)
- 04: All quantified predictions are wildly inaccurate
      (Davenport/Paredes HDSR · v0.3.12)
- 05: Measurable psychological cost can cancel productivity gains
      (Champniss HBR + Wu et al. Scientific Reports · NEW v0.3.14)

The 5 items now cover the full spectrum of objections to alarmist
predictions: empirical (01), conceptual (02), sectoral (03),
epistemological (04), psychological-behavioral (05).

### 6 analytical dimensions in the observatory

With v0.3.14, the observatory now articulates 6 distinct empirical
dimensions for decision-makers:

1. **Substitution** (Coface, KOF, Eloundou): how many jobs disappear
2. **Creation** (HSLU, PwC, LinkedIn): how many jobs emerge
3. **Organizational maturity** (Colombus, Alegria, Kelio): where are
   companies in adoption
4. **TCO/Economic** (Chen et al., Sommer/Gartner, Quinlan): the
   real cost
5. **Meta-epistemological** (Davenport/Paredes HDSR): how to read
   the data
6. **Psychological-behavioral** (Champniss HBR, Wu et al. Scientific
   Reports, Microsoft/CMU CHI 2025): the human cost of AI usage
   · NEW v0.3.14

This 6-dimension architecture provides the most complete
intellectual map currently available for COMEX/CFO/HR leadership
arbitrage on 2026-2030 AI deployment.

### Fixed · Footer version
Bumped from `v0.3.13 · build 2026.05.07` to `v0.3.14 · build 2026.05.07`.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from any of the 3 added sources in the dashboard. All content is
  reformulated in observatory voice. Only attributable figures
  (-11% motivation, +20% boredom, 3,562 participants, d=-0.44, 4
  studies, 319 knowledge workers, 936 cases) are reproduced as
  expected for academic reference.
- This release significantly deepens the operational dimension of
  the Dispatches by adding the psychological-behavioral layer that
  was previously absent. Decision-makers now have explicitly
  quantified data on the human cost of AI augmentation policies.
- The convergence between Wu et al. (Zhejiang, Scientific Reports)
  and Microsoft/CMU (CHI 2025, Lee et al., already in veille) is
  particularly strong: both document a measurable degradation of
  human cognition/motivation under intensive AI use.
- Site totals: 76 verified field reports + 71 timeline milestones +
  46 FR economists + 49 CH economists.

---

## [0.3.13] · 2026-05-07

### Deepened · Davenport & Paredes meta-epistemological frame extended beyond Critical Reading

This release extends the meta-epistemological framework of Davenport
and Paredes (HDSR Fall 2025) beyond its initial v0.3.12 home in the
Critical Reading section, to two additional locations in each
Dispatch where decision-makers actually consume the analytical depth:
the Debate sectoral synthesis (debate.sec.body) and the Empirical
synthesis (chempirie.syn.body for D01/D02).

The user request was explicit: "ajoute plus de profondeur dans les
debriefing" (add more depth in the debriefings). v0.3.12 added the
4th Critical Reading item (~1100 chars FR body) and the source +
5 foundational studies in databases. v0.3.13 propagates the same
intellectual frame to the takeaways that COMEX/CFO/HR leadership
actually use to build a 2026-2030 plan.

### Modified · Debate sec.body in 3 Dispatches

All 3 Dispatches now end their debate sectoral synthesis with an
explicit meta-epistemological reading framework, both FR and EN:

- **D01 Swiss banking**: "the four positions all produce precise
  figures (Amodei 50%, Garicano +15%/-19%, Trammell labor share,
  a16z stability), none calibrated to Swiss retail banking
  specifically · the practical decision is to treat these four
  readings as scenario hypotheses to confront with local indicators
  KOF/ETH, HSLU, SNB, Colombus, Sturm/Deloitte"

- **D02 French executives**: "the peer-reviewed HDSR 7.4 review
  compiles 10 absolute, 9 percentage, 19 sectoral predictions
  since 2013 and demonstrates all are wildly inaccurate · for COMEX,
  none of these four readings should serve as sole reference · the
  actionable decision is in prudent triangulation between
  contradictory scenarios and local conditions (Marquier, Ferguson,
  Kelio, Alegria)"

- **D03 Luxury watchmaking**: "all task-based predictions are
  systematically inaccurate because luxury value cannot reduce to
  a sum of measurable tasks · threefold practical consequence for
  Maison leadership: do not unilaterally adopt pessimist (cuts
  human embodiment) or bull (underestimates support redeployment),
  triangulate against local sectoral conditions"

### Modified · Empirical synthesis chempirie.syn.body in D01 and D02

Two of the three Dispatches with empirical sections receive an
additional meta-epistemological reading note (FR + EN) at the end
of their empirical synthesis:

- **D01**: "these five Swiss empirical sources are precisely the
  type of local indicators that any global quantified prediction
  must traverse to become actionable · global sources (Amodei 50%,
  Eloundou OpenAI, Coface/OEM 16.3%) remain scenario hypotheses
  until confronted with local conditions"

- **D02**: "these five French empirical sources are precisely the
  type of local indicators that any global quantified prediction
  must traverse to become actionable · global sources (Amodei 50%
  in 1-5 years, Eloundou OpenAI, international sectoral projections)
  remain scenario hypotheses until confronted with local sectoral
  and organizational conditions"

D03 was not enriched on this point as its luxury empirical section
is intentionally more condensed (sectoral protection argument).

### Davenport mention counts per Dispatch (vs v0.3.12)

| Dispatch | Davenport mentions | Méta-épistémologique mentions |
|---|---|---|
| D01 Banque suisse | 9 (vs 5) | 6 (vs 3) |
| D02 Cadres France | 11 (vs 6) | 7 (vs 4) |
| D03 Luxe horlogerie | 9 (vs 6) | 6 (vs 4) |

### Architecture · Three explicit reading layers per Dispatch

The Dispatches now articulate three explicit reading layers for
decision-makers, each linked to the next:

1. **Local empirical layer** (5 sources per Dispatch, brief-chempirie
   section · KOF/HSLU/SNB/Colombus/Sturm for CH · Coface/Marquier/
   Ferguson/Kelio/Alegria for FR)

2. **Debate layer** (4 positions, brief-debate section · Bear/
   Empirical/Macro/Bull · Amodei/Garicano/Trammell/George-a16z)

3. **Meta-epistemological reading frame** (Davenport/Paredes HDSR
   · how to read the data · spans the Critical Reading 4th item,
   the Debate sec.body conclusion, and the Empirical syn.body
   conclusion)

The decision-maker now has a complete intellectual architecture
to move from quantified inputs to actionable HR arbitrage.

### Datasets unchanged from v0.3.12
- 73 verified field reports
- 69 timeline milestones
- 44 FR economists
- 47 CH economists

### Fixed · Footer version
Bumped from `v0.3.12 · build 2026.05.07` to `v0.3.13 · build 2026.05.07`.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from Davenport/Paredes in the dashboard. All content is reformulated
  in observatory voice. Only the standard attributable markers
  (10 / 9 / 19 predictions, "wildly inaccurate", HDSR 7.4 reference)
  are reproduced as expected for academic reference.
- This release closes the v0.3.x integration cycle of Davenport/
  Paredes by extending the meta-epistemological frame to all three
  takeaway sections that COMEX/CFO actually read for arbitrage.
- No new HTML structure was added · no new CSS classes · only i18n
  string content extension via str_replace.

---

## [0.3.12] · 2026-05-07

### Added · Davenport & Paredes Meta-Epistemological Critique

This release integrates the peer-reviewed Davenport and Paredes
article from Harvard Data Science Review (MIT Press, Issue 7.4
Fall 2025, CC BY 4.0) "Can We Predict What Jobs AI Will Take?"
as the 4th objection in the Critical Reading section of all 3
Dispatches. This is a major intellectual addition: it provides
the meta-epistemological framework that invalidates calibrating
2026-2030 HR plans on precise numbers from either pessimistic
(Amodei 50% in 1-5 years) or optimistic (a16z total stability)
predictions.

- **Davenport & Paredes · Harvard Data Science Review 7.4**
  (MIT Press, Fall 2025, CC BY 4.0) "Can We Predict What Jobs
  AI Will Take?"

Methodology and findings:
- Compilation and critical analysis of 10 absolute predictions
  of jobs lost or gained from AI
- 9 percentage predictions of total employment
- 19 sectoral or occupational predictions
- Published between 2013 and 2025
- Structuring finding: all these predictions are systematically
  and wildly inaccurate
- Task-by-task assessment (Frey/Osborne 2013, Eloundou 2023,
  Pizzinelli 2023) is demonstrated as ineffective at predicting
  jobs lost
- Radical conclusion: no systematic approach is likely to produce
  accurate predictions; responsible approach is to stop making
  them or explicitly acknowledge their highly speculative nature

Davenport's 2026 personal position (Babson interview April 2026):
"If you're not worried about AI and the labor market, you're not
paying attention" but "AI-employment predictions are horribly
wrong, and mostly too pessimistic about job losses."

### Added · 5 Foundational Studies Cited by Davenport/Paredes

The user explicitly requested completing the database with studies
cited in the publication that are relevant for the dashboard. Five
foundational studies have been added to veille:

- **Frey & Osborne** (Oxford Martin School, 2013/2017) · The Future
  of Employment · 47% of US jobs at high risk of automation in 10-20
  years · O*NET task-based methodology · foundational task-based
  exposure study still cited in every AI-employment debate

- **Arntz, Gregory, Zierahn** (OECD WP 189, 2016) · The Risk of
  Automation for Jobs in OECD Countries · only 9% of OECD jobs at
  high risk vs 47% Frey/Osborne · France 9%, Germany 12%, Italy 10%,
  UK 10%, Spain 12% · foundational methodological critique using
  PIAAC microdata

- **Felten, Raj, Seamans** (Strategic Management Journal, 2021) ·
  AIOE Score · AI Occupational Exposure indicator built by crossing
  EFF AI Progress Measurement (10 capabilities) with O*NET Abilities
  (52 abilities) · direct ancestor of Eloundou et al. 2023 OpenAI
  framework, first applied to Switzerland by Klaui/Siegenthaler
  KOF/ETH study #186

- **Acemoglu & Johnson** (Power and Progress, MIT Press, 2023) ·
  by 2024 Nobel laureates · 1000 years of technology-prosperity
  struggles · technology benefits are not automatically shared,
  only emerge with appropriate institutions · structural reference
  for understanding why a successful AI deployment can produce
  inequitable outcomes

- **Becker, Rush, Barnes** (METR, 2025) · Measuring the impact of
  early-2025 AI on experienced open source developer productivity ·
  16 senior developers, 246 randomized tasks, Claude 3.5/3.7 Sonnet
  + Cursor Pro · counter-intuitive result: -19% time when AI is
  available (vs anticipated +24% gain) · convergent with Brynjolfsson
  +15% on juniors · AI augments unmastered tasks and slows mastered
  tasks

### Modified · Critical Reading section in 3 Dispatches

All 3 Dispatches receive a 4th critical reading item (numbered 04)
with sector-adapted content:

- **D01 Swiss banking**: 4th item invalidates calibration of 2026-
  2028 banking HR plan on precise pessimist or optimist numbers ·
  references KOF/ETH +27%, BNS 1/5 firms, Colombus 52% as directional
  indicators to confront with local conditions

- **D02 French executives**: 4th item is the densest (~1300 chars FR
  body) · invalidates calibration of 2026-2030 headcount plans on
  Amodei or a16z numbers · Coface/OEM 3.8%-16.3% as directional
  indicator, not actionable 5-year projection · references Acemoglu
  and Johnson Nobel framework as institutional anchor

- **D03 Luxury watchmaking**: 4th item adapts the meta-epistemological
  critique to luxury · the sector's value cannot reduce to a sum of
  measurable tasks, so task-based predictions are particularly
  inadequate for luxury · risk of cutting precisely the human
  functions that produce the structural human-intrinsic premium

Both FR and EN versions added with full sector-specific content.

### Modified · Critical Reading lede in 3 Dispatches
The lede was updated from "Three converging sources" to "Four
converging sources" with explicit mention of Davenport/Paredes as
the meta-epistemological 4th objection. Both FR and EN versions
updated.

### Added · 6 reports in veille
Davenport/Paredes (HDSR), Frey/Osborne (Oxford Martin), Arntz/Gregory/
Zierahn (OECD), Felten/Raj/Seamans (SMJ), Acemoglu/Johnson (MIT Press),
Becker/Rush/Barnes (METR). Total: 73 verified field reports.

### Added · 1 timeline milestone
Fall 2025: Davenport & Paredes HDSR publication. Total: 69 milestones.

### Added · 1 economist entry in FR database, 1 in CH database
Thomas Davenport & Miguel Paredes added to both bases as the source
is transversal. FR economists: 44. CH economists: 47.

### Architecture · Critical Reading section now has 4 numbered items
The Critical Reading section in each Dispatch now presents 4
numbered objections to the alarmist narrative:
- 01: Big Tech 2026 headcounts ≈ 2022 despite $700B AI CapEx
- 02: Jobs are task bundles tied to authority (Garicano)
- 03: Sector-specific objection (varies per dispatch)
- 04: All quantified predictions are wildly inaccurate (Davenport/
      Paredes HDSR) · NEW v0.3.12

The 4th item is the longest and densest, providing decision-makers
with the full meta-epistemological framework. It explicitly cites
the 5 foundational studies (Frey/Osborne, Arntz et al., Felten et al.,
Acemoglu/Johnson, Becker/METR) added to veille in this release.

### Fixed · Footer version + build date
Bumped from `v0.3.11 · build 2026.05.06` to `v0.3.12 · build 2026.05.07`.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from any of the 6 added sources in the dashboard. All content is
  reformulated in observatory voice. Only attributed figures
  (47%, 9%, 19, 246, 700B, etc.) are reproduced as expected for
  academic reference.
- This release significantly deepens the analytical dimension of
  the Dispatches by adding the meta-epistemological layer that was
  previously implicit but not articulated. Decision-makers now have
  both the empirical layers (sectoral data) and the epistemological
  layer (how to read the data) properly documented.
- The 5 foundational studies added in veille provide the historical
  and methodological context that grounds the entire AI-employment
  debate · they are systematically referenced across the existing
  6 Swiss and 6 French empirical sources.
- Site totals: 73 verified field reports + 69 timeline milestones +
  44 FR economists + 47 CH economists.

---

## [0.3.11] · 2026-05-06

### Added · a16z David George Bull Thesis Integration in Debate Sections

This release integrates the a16z article "The AI Job Apocalypse Is
a Complete Fantasy" by David George (Andreessen Horowitz, 6 May 2026)
as the 4th position in the Debate section of all 3 Dispatches. This
release is critical for decision-maker grounding: the existing 3
positions (Amodei pessimist, Garicano empirical, Trammell macro)
were all academically defended but lacked an articulated
historical-allocator bull pole. a16z fills exactly this gap with a
sourced argument backed by 4 recent 2026 academic papers and a
solid conceptual-historical apparatus.

- **David George (Andreessen Horowitz · a16z newsletter)**
  (6 May 2026) "The AI Job Apocalypse Is a Complete Fantasy:
  No evidence, no imagination, no understanding of humans"

Four-pillar argumentation:

1. **Conceptual framework**: lump-of-labor fallacy (fixed amount
   of work to do) systematically corrected by economic history
   since Keynes' 1930 prediction; Jevons Paradox (when the cost
   of a powerful input falls, demand expands, not the opposite);
   Carlota Perez's framework on technological revolution phases.

2. **Sectoral historical precedents**: US agriculture (33%
   employment in 1900 to 2% in 2017, output tripled);
   electrification (5% factories in 1900 to 80% in 1930,
   productivity doubled for decades); VisiCalc/Excel and
   bookkeepers (loss of ~1M bookkeepers, gain of ~1.5M financial
   analysts, FP&A industry creation); travel agents Tedeschi/Stripe
   (workforce halved but wages from 87% to 99% of private sector
   average 2000-2025).

3. **Convergent 2026 academic empirical data** (4 papers):
   - NBER WP 34984: AI adoption has not yet led to meaningful
     changes in total employment
   - Atlanta Fed WP 2026-3: over 90% of firms across 4 surveys
     estimate no impact over the last 3 years
   - Census CES 26-25: 5% of AI-using firms report headcount
     impact, distributed nearly equally between increases (2.3%)
     and decreases (2.0%)
   - Yale Budget Lab April 2026: overall picture of AI's labor
     market impact is one of stability, not major disruption at
     economy-wide level

4. **Positive emerging data**: 8:1 augmentation/substitution ratio
   in earnings calls, developer hiring up since early 2025, PM
   postings back to highest since 2022, new business formation
   correlated with AI adoption, +60% YoY app store new submissions.

Nuanced position on juniors: acknowledges the documented exception
(Stanford, Dallas Fed, Census) on entry-level high-AI-exposure roles,
but corrected by the same research showing increase in entry-level
roles where AI is augmentative or neutral.

### Modified · Debate sections in 3 Dispatches
All 3 Dispatches receive a 4th debate position card with the same
position label (Position bull historique-allocateur) but with
sector-adapted claims and bodies:

- **D01 Swiss banking**: claim focuses on the AI-augmented value
  of advisory and market-expansion functions in retail banking;
  body integrates ATM precedent (1970), Excel/FP&A precedent for
  bank back-office, and applies Jevons paradox to wealth advisory
  expansion.

- **D02 French executives**: claim focuses on the shift toward new
  executive roles not yet identified; body integrates agriculture
  and electrification precedents, Tedeschi/Stripe travel agent
  data, and warns against media-driven panic for the 2026 HR
  arbitrage.

- **D03 Luxury watchmaking**: claim focuses on AI massively
  augmenting the perceived value of human-exclusivity goods; body
  shows particularly strong convergence with Imas (Chicago Booth)
  on post-commodity economics and uses Tedeschi/Stripe wage rise
  pattern as predicted future for watchmaking craftsmen.

Both FR and EN versions added with full sector-specific content.

### Modified · Debate sec.body (sectoral takeaway) in 3 Dispatches
All 3 Dispatches receive an enriched sectoral takeaway integrating
the a16z reading as empirical counter-pressure to alarmist narratives.
Updates include:
- "convergence des trois positions" → "convergence des quatre
  positions"
- New synthesis line referencing the 4 academic 2026 papers
- New strategic implication for the COMEX/CFO of each sector
- Both FR and EN versions updated

### Modified · brief-debate-grid CSS
Updated the debate grid CSS rule from
`grid-template-columns: repeat(3, 1fr)` to
`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`
to support graceful 3-card or 4-card layouts. Mobile breakpoint
(1100px) already collapses to 1 column.

### Added · 1 report in veille
a16z David George "The AI Job Apocalypse Is a Complete Fantasy".
Total: 67 verified field reports.

### Added · 1 timeline milestone
May 2026: a16z bull thesis publication. Total: 68 milestones.

### Added · 1 economist entry in FR database, 1 in CH database
David George (Andreessen Horowitz · a16z conceptual framework)
added to both FR and CH bases as the source is transversal.
Database totals: 43 FR economists / 46 CH economists.

### Architecture · Debate section now spans 4 positions
The Debate section in each Dispatch now presents 4 academically-
defended positions:
- p1: Bear (Amodei/Suleyman) · 50% executives eliminated 1-5 years
- p2: Empirical (Garicano/Brynjolfsson/NY Fed) · juniors augmented,
      seniors slowed
- p3: Macroeconomic (Trammell/Korinek/Papanikolaou) · labor share
      persists for human-intrinsic goods
- p4: Historical-allocator bull (George/a16z) · 4 academic 2026
      papers, lump-of-labor fallacy, Jevons paradox, sector
      precedents · NEW v0.3.11

This 4-pole architecture gives COMEX/CFO/HR leadership a complete
intellectual map: pessimistic claim, empirical reading, theoretical
framework, and sourced bull counter-narrative.

### Fixed · Footer version
Bumped from `v0.3.10 · build 2026.05.06` to `v0.3.11 · build 2026.05.06`.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from the a16z article in the dashboard. All content is reformulated
  in observatory voice. Only attributed figures (8:1 ratio, +60% YoY,
  87%/99% wages, 33%/2% agriculture, 5%/80% electrification, etc.)
  are reproduced as expected for academic reference.
- The four academic papers cited by a16z (NBER WP 34984, Atlanta
  Fed WP 2026-3, Census CES 26-25, Yale Budget Lab April 2026) are
  named in the body content and the position author tag, providing
  decision-makers with traceable references for their own due
  diligence.
- This release significantly strengthens the analytical depth of
  the Debate section by adding the bull pole that was previously
  missing. The 3 Dispatches now provide the most complete debate
  map available on AI-and-employment, with explicit sector
  application for each of the 4 positions.
- Site totals: 67 verified field reports + 68 timeline milestones +
  43 FR economists + 46 CH economists.

---

## [0.3.10] · 2026-05-06

### Added · Chen et al. Price Reversal Phenomenon study integration

This release integrates the Chen et al. study on the price reversal
phenomenon in reasoning language models as the 4th empirical anchor
in the TCO section of all 3 Dispatches. This is a transversal source
that strengthens the academic foundation of the TCO argument across
all three sectoral analyses (Swiss banking, French executives,
luxury watchmaking).

- **Chen, Zhang, He, Stoica, Zaharia, Zou · Stanford / UC Berkeley /
  CMU / Microsoft Research** (25 March 2026, arXiv 2603.23971)
  "The Price Reversal Phenomenon: When Cheaper Reasoning Models End
  Up Costing More" · first systematic academic study of the gap
  between listed prices and actual inference costs of frontier
  reasoning language models (RLMs).

Methodology:
- 8 frontier reasoning models evaluated
- 9 diverse tasks: competition math, science QA, code generation,
  multi-domain reasoning
- API pricing as of February 28, 2026
- All models queried via OpenAI-compatible chat completion APIs

Key findings:
- 21.8% of model pair comparisons show pricing reversal (the
  cheaper-listed model actually costs more in practice)
- Reversal magnitude up to 28x
- Canonical case: Gemini 3 Flash listed 78% cheaper than GPT-5.2,
  actually 22% more expensive across all tasks
- Root cause: vast heterogeneity in thinking token consumption · on
  the same query, one model can use 900% more thinking tokens than
  another
- Removing thinking token costs reduces ranking reversals by 70%
- Kendall τ rank correlation between listed prices and actual costs
  rises from 0.563 to 0.873 once thinking tokens are excluded
- Per-query cost prediction is fundamentally difficult because token
  consumption varies sharply across tasks and models

### Modified · TCO sections in 3 Dispatches
All 3 Dispatches receive a 4th TCO card with the same headline figure
(21.8% reversal magnitude up to 28x) and updated takeaway content:
- D01 Swiss banking: takeaway enriched with Chen et al. as the
  academic empirical anchor for the listed-price / real-cost gap,
  positioned alongside Quinlan/Gartner and Tomer.
- D02 French executives: takeaway enriched with the 900% thinking
  token consumption gap finding, complementing the existing
  Brynjolfsson 2025 / Becker 2025 nuance on junior vs senior effects.
- D03 Luxury watchmaking: takeaway enriched with the brand capital
  argument · selecting a model based solely on listed price is
  identified as a structural economic error for luxury, where every
  customer interaction engages brand capital.

Both FR and EN versions of all 3 takeaways were updated.

### Modified · brief-tco-grid CSS
Updated the TCO grid CSS rule from
`grid-template-columns: repeat(3, 1fr)` to
`grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`
to support graceful 3-card or 4-card layouts. The mobile breakpoint
already collapses to 1 column.

### Added · 1 report in veille
Chen et al. The Price Reversal Phenomenon. Total: 66 verified field
reports (no duplicates).

### Added · 1 timeline milestone
March 2026: Chen et al. arXiv 2603.23971 publication. Total: 67
milestones.

### Added · 1 economist entry in FR database, 1 in CH database
Chen, Zhang, He, Stoica, Zaharia, Zou collective entry, added to
both FR and CH bases as the source is transversal (Stanford /
Berkeley / CMU / Microsoft Research). Database totals: 42 FR
economists / 45 CH economists.

### Architecture
The TCO section now has a clean 4-card layout with the new figure
positioned alongside the existing 5x token consumption (Gartner Sommer),
72% CIO break-even (Gartner LeHong), and 3$ per resolution (Gartner
Quinlan) figures. The 4 cards form a coherent quantitative narrative:
listed pricing is structurally unreliable, costs scale with
consumption, ROI is elusive, and per-resolution costs will exceed
human costs by 2030.

### Fixed · Footer version
Bumped from `v0.3.9 · build 2026.05.06` to `v0.3.10 · build 2026.05.06`.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from the Chen et al. paper in the dashboard. All content is
  reformulated in observatory voice. Only technical figures
  (21.8%, 28x, 900%, Kendall τ values, 78%/22%) are reproduced as
  expected for academic reference.
- This release strengthens the TCO argument across all 3 sectoral
  Dispatches with a fresh academic empirical anchor, complementing
  the existing practitioner sources (Tomer, Gartner Quinlan/LeHong/
  Sommer/Mesaglio, AISuperior, TrueFoundry).
- Site totals: 66 verified field reports + 67 timeline milestones +
  42 FR economists + 45 CH economists.

---

## [0.3.9] · 2026-05-06

### Added · Alegria French SME AI Maturity Barometer 2026

This release integrates the first Alegria barometer on French SME AI
maturity as the 5th empirical FR source in the D02 French executives
dispatch. This study fills a unique gap in the existing FR empirical
corpus: while Coface/OEM measures macroeconomic exposure across all
sectors, Kelio/OpinionWay measures HR directors at 20+ employee firms,
and the National Assembly hearings provide institutional framing,
Alegria specifically measures AI adoption maturity in SMEs · the
segment representing the vast majority of the French economic fabric.

- **Alegria.group · First French SME AI Maturity Barometer**
  (April 2026) · panel n=100 SMEs representative of the national
  economic fabric · 60% structures under 20 employees, 18% between
  20 and 49, 9% between 50 and 249, 13% between 250 and 499 · 43%
  of respondents in CEO, President or DG positions.

Key figures from the 2026 edition:
- Only 9% of SMEs have integrated AI in most key processes
- 40% remain in unstructured individual use
- 58% have no AI-business tool connection (CRM, ERP, HR)
- Only 21% have a structured AI strategy (30% opportunistic,
  28% planned, 8% not envisioned)
- Self-assessed maturity average 5/10
- 2025 budgets: 27% zero, 41% under €5,000, 16% €5-20K, 3% beyond
- ROI: 17% see significant ROI, 33% possible but uncertain,
  17% no ROI perceived
- Concerns: 55% confidentiality, 43% reliability, only 19% employment
  · sharp contrast with media narrative on AI-employment threat
- Internal climate: 46% enthusiasm, 25% caution, 7% resistance
- Skills: over 50% at low to nonexistent level
- Training: 7% have trained most collaborators, 24% in progress,
  22% planned, 34% no plan
- Perceived impact horizon: 24% today, 35% by 2026, 21% in 2027-2028

### Modified · D02 French executives "Empirie française" section
The brief-chempirie section has been expanded from 4 to 5 sources
(symmetric to D01 Swiss banking expansion in v0.3.8):
- 4 → 5 stats (added: 9% French SMEs AI integration in most processes)
- 4 → 5 source cards
- PwC stat renumbered from s4 to s5
- Old src4 (Kelio + PwC + LinkedIn fusion) split: src4 = Kelio strict,
  PwC and LinkedIn moved to syn.body where they are now properly
  contextualized as structural counterweight
- Alegria/SME inserted as new src5 (T2 SME survey FR tier)
- Source grid restructured from 2-col to 3-col layout on desktop
  (using existing brief-chempirie-grid--3col class from v0.3.8)
- Stats row restructured from 4-col to 5-col layout (using existing
  brief-chempirie-stats--5 class from v0.3.8)
- Eyebrow: "5 sources" → "6 sources institutionnelles, académiques
  et terrain" (6 because PwC + LinkedIn now mentioned in syn rather
  than as standalone cards, and Alegria added as 5th card)
- Lede: rewritten to differentiate large companies vs SMEs explicitly
- Synthesis enriched with new "Réalité PME" reading: "9% seulement
  des PME ont intégré l'IA dans la majorité de leurs processus, 68%
  ont un budget IA ≤ 5 000 €, 34% n'ont aucun plan de formation ·
  le tissu économique français est en phase d'exploration, pas de
  transformation industrielle, ce qui exige une approche progressive
  et adaptée à la taille."

### Added · 1 report in veille
Alegria.group SME AI Maturity Barometer 2026. Total: 65 verified
field reports (no duplicates).

### Added · 1 timeline milestone
April 2026: Alegria SME barometer publication. Total: 66 milestones.

### Added · 1 economist entry in FR database
Alegria.group as institutional entry, with full editorial context
including methodology summary and position framing. FR economists
total: 41.

### Architecture
This release reuses the CSS variants introduced in v0.3.8 for the
D01 Swiss banking expansion (.brief-chempirie-stats--5 and
.brief-chempirie-grid--3col), demonstrating the value of the
factored 5-source layout pattern. No new CSS was needed.

### Symmetry achieved
The observatory now has empirical parity between Switzerland (D01)
and France (D02), each Dispatch documenting 5 local empirical
sources in their respective brief-chempirie sections:
- D01 CH: KOF/ETH (substitution) + HSLU (création) + BNS
  (institutionnel) + Colombus/Oracle/HEG (maturité organisationnelle)
  + Sturm/Deloitte (stratégique)
- D02 FR: Coface/OEM (macroéconomique) + AN Marquier (institutionnel
  cadres) + AN Ferguson (managérial cadres) + Kelio/OpinionWay
  (RH et perception 20+ salariés) + Alegria (maturité PME)

This finalizes the empirical foundation needed to produce future
Dispatches on any FR or CH sector with full local documentation.

### Fixed · Footer version + build date
Bumped from `v0.3.8 · build 2026.05.05` to `v0.3.9 · build 2026.05.06`.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from the Alegria barometer in the dashboard. All content is
  reformulated in observatory voice. Only technical figures
  (percentages, budget brackets, sample sizes) are reproduced as
  expected for academic reference.
- D02 French executives now spans 9 distinct analytical layers with
  5 empirical FR sources fully documented in the chempirie section.
  Equivalent of approximately 27-31 pages of analysis per Dispatch.
- The Alegria barometer is positioned as the unique source measuring
  SME maturity, complementary to Coface/OEM (macroeconomic exposure),
  Kelio (HR directors at 20+ firms), and the institutional sources
  (National Assembly hearings).
- Site totals: 65 verified field reports + 66 timeline milestones +
  41 FR economists + 44 CH economists.

---

## [0.3.8] · 2026-05-05

### Added · Colombus/Oracle/HEG Swiss Data and AI Observatory 2025

This release integrates the Swiss Data and AI Observatory 2025 from
Colombus Consulting / Oracle / HEG-Geneva as the 5th empirical CH
source in the D01 Swiss retail banking dispatch. This longitudinal
study fills a unique gap in the existing empirical corpus: while
KOF/ETH measures substitution effects on exposed jobs and HSLU
measures AI job creation, Colombus/Oracle/HEG measures the real
organizational maturity of AI adoption in Swiss companies.

- **Colombus Consulting · Oracle · HEG-Geneva · Swiss Data and AI
  Observatory 2025** (June 2025) · longitudinal study with panel
  n=100+ Swiss organizations (all sectors, all sizes, national
  geographic coverage) · methodology identically reproduced from
  2024 edition for rigorous 12-month evolution measurement.

Key figures from the 2025 edition:
- 52% of CH companies have deployed AI assistants or generative AI
  modules at scale (vs 21% in 2024, +31pp)
- 62% of executives have good to very good AI knowledge
  (vs 37% in 2024, +25pp)
- 62% rate their data quality as good to excellent (vs 48%, +14pp)
- 70% still identify culture and organization as the primary barrier
  (not technique)
- 58% acknowledge basic or nonexistent AI ROI measurement
  (vs 74%, -16pp)
- Only 35% integrate AI into the long-term strategic plan
- 77% of uses concentrated on customer/marketing functions
- 33% of uses touch support functions (Finance, HR, IT)
- 80% of companies with imperfect data still derive a tangible
  AI advantage
- 64% aim to follow the European AI Act (vs 56% in 2024)
- Slight lead for financial services and insurance sector

### Modified · D01 Swiss banking "Empirie suisse" section
The brief-chempirie section has been expanded from 4 to 5 sources:
- 4 → 5 stats (added: 52% CH companies deploying AI at scale)
- 4 → 5 source cards
- Sturm/Deloitte renumbered from src4 to src5
- Colombus/Oracle/HEG inserted as src4 (T2 longitudinal CH tier)
- Source grid restructured from 2-col to 3-col layout on desktop
  with graceful degradation to 2-col at 1100px and 1-col at 700px
- Stats row restructured from 4-col to 5-col layout with adaptive
  font sizing
- Title, lede and synthesis updated to reference 5 sources
- Synthesis enriched with the "observed adoption maturity" reading:
  "52% of CH companies already deploy AI at scale, financial sector
  slightly ahead, but 70% identify culture and organization as the
  primary barrier"

### Added · 1 report in veille
Colombus/Oracle/HEG Swiss Data and AI Observatory 2025. Total: 64
verified field reports (no duplicates).

### Added · 1 timeline milestone
June 2025: Colombus/Oracle/HEG Observatory publication. Total: 65
milestones.

### Added · 1 economist entry in CH database
Colombus Consulting · Oracle · HEG-Geneva collective entry with
full editorial team attribution (Jean Meneveau, Yvan Cognasse,
Alexandre Caboussat, Frédéric Boretti, Giancarlo Avolio, Merwan
Barkat). CH economists total: 44.

### Added · CSS variants for 5-source layouts
- `.brief-chempirie-stats--5`: 5-column grid with adaptive font
  sizing (30px desktop, 36px tablet, 30px mobile)
- `.brief-chempirie-grid--3col`: 3-column source grid with
  responsive breakpoints at 1100px (2-col) and 700px (1-col)

### Fixed · Footer version
Bumped from `v0.3.7 · build 2026.05.05` to `v0.3.8 · build 2026.05.05`.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from the Colombus/Oracle/HEG observatory in the dashboard. All
  content is reformulated in observatory voice. Only technical figures
  (percentages, point-spreads, sample sizes) are reproduced as expected
  for academic reference.
- D01 Swiss banking now spans 9 distinct analytical layers with 5
  empirical CH sources fully documented in the chempirie section.
  Equivalent of approximately 26-30 pages of analysis per Dispatch.
- The Colombus/Oracle/HEG observatory is positioned as the unique
  source measuring organizational maturity, complementary to KOF/ETH
  (substitution), HSLU (creation), BNS (institutional reading), and
  SWI/Sturm/Deloitte (strategic framework).
- Site totals: 64 verified field reports + 65 timeline milestones +
  40 FR economists + 44 CH economists.

---

## [0.3.7] · 2026-05-05

### Added · 7 French empirical sources integration

This release integrates seven major French-specific empirical sources from
2025-2026, providing for the first time a rigorous local empirical reading
of AI's real impact on the French labor market. These sources were
provided by the project owner from his existing transitions-ia.fr v57
package and are now reflected in the public-facing observatory dispatches.
This is symmetric to the Swiss empirical integration in v0.3.6.

- **Coface/OEM · Arquié, Duthoit, Subileau** (April 2026) · most rigorous
  task-based methodology available on France · 923 occupations, 12
  compared countries, reproducible elementary action decomposition · 3.8%
  of French jobs significantly exposed today, 16.3% at 2-5 years (transition
  to agentic AI), i.e. approximately 5 million jobs threatened · French
  specificity: agentic AI targets the top 10% salary scale, opposite to
  previous automation waves.

- **National Assembly · Marquier/Bunel/Baquero hearing** (April 2025) ·
  hearing of the Social Affairs Committee · structuring 2-force AI
  framework · no quantified consensus among economists (5% Acemoglu,
  27% OECD, 60% IMF, 17-30% Goldman Sachs) · scissors-effect risk on
  French public finances if high salaries disappear even temporarily.

- **National Assembly · Ferguson/Goulard/Lamri round table** (15 April 2026)
  · 30%/70% shadow AI divide correlated with agency, not age · 4C skills
  (creativity, communication, cooperation, critical thinking) as
  structural differentiator · AI transformation as managerial challenge
  before technological one.

- **OpinionWay/Kelio · AI-HR Barometer 2026 · 3rd wave** (March 2026)
  · ISO 20252 longitudinal barometer · 306 HR directors + 1,071 French
  citizens · 33% HR leaders use AI in HR (vs 9% in 2024, +24pp in 2 years)
  · 42% of workers feel threatened · major DRH/teams perception gap
  (22% vs 42%) · only 4% HR confidence in AI recruitment.

- **PwC AI Jobs Barometer 2025** (June 2025) · France 1st in Europe ·
  166,000 AI listings · +273% since 2022 · +56% salary premium ·
  highest gap in Europe.

- **LinkedIn AI Report France 2025** (September 2025) · 42% jobs
  structurally protected · 33% deeply transformed · 523 billion $
  releasable productive capacity by 2030.

- **Alex Imas (Chicago Booth)** · "What will be scarce?" (14 April 2026)
  · post-commodity economics · scarcity shifts to human exclusivity
  production · income elasticity > 1 goods · convergence with Trammell.

### Added · "Empirie française" section in D02

D02 Cadres France receives a comprehensive new `brief-chempirie` section
between BCG mapping and Debate (symmetric to D01 Swiss in v0.3.6),
presenting:
- 4-stat headline: 3.8% → 16.3% / 33% / 42% / +273%
- 4-source grid with tier labels (T1 academic FR, T2 institutional FR
  ×2, T2 survey FR)
- Strategic synthesis identifying the three lines French organizations
  must reconcile in 2026-2030: today vs 2-5 years exposure, structural
  scissors risk, structural counterweight from AI job creation.

The synthesis explicitly converges Coface/OEM + Marquier INSEE +
Goulard 30%/70% + Lamri 4C, concluding that "the 2026-2030 pivot is
not how much to cut but how to recompose job descriptions, accelerate
the junior pipeline, and invest massively in 4C training for the 70%
stuck in the Google reflex."

### Added · 7 reports in veille
Coface/OEM, National Assembly economist hearing, National Assembly RH-AI
round table, OpinionWay/Kelio Barometer, PwC AI Jobs Barometer, LinkedIn
AI Report France, Alex Imas. Total: 63 verified field reports.

### Added · 5 timeline milestones
April 2025 (Marquier/Bunel/Baquero hearing), April 2026 (Ferguson/Goulard/
Lamri round table), March 2026 (Kelio Barometer 3rd wave), April 2026
(Coface/OEM 5M jobs), April 2026 (Imas post-commodity). Total: 64
milestones.

### Added · 6 economists in FR database, 1 in CH database
- Axelle Marquier (INSEE/ENS, Assemblée nationale 2025)
- Simon Bunel (INC/ENS, Assemblée nationale 2025)
- Yann Ferguson (LaborIA/Inria, Assemblée nationale 2026)
- Enora Goulard (Ascend Partners, Assemblée nationale 2026)
- Jérémy Lamri (Lab-RH, Assemblée nationale 2026)
- Alex Imas (Chicago Booth, post-commodity economics) — also added to CH
- Coface · OEM · Arquié, Duthoit, Subileau team

Database totals: 40 FR economists / 43 CH economists.

### Fixed · em-dash leakage
Em-dashes (—) discovered in source data files (4 in veille.json, 2 in
timeline-ia-emploi.json, 2 in economistes-ia.json) propagating through
components.js to all 14 bundled HTML files. All replaced with middle
dots (·) consistent with site editorial voice. Final em-dash count:
0 across all bundled pages.

### Fixed · Footer version
Bumped from `v0.3.6 · build 2026.05.05` to `v0.3.7 · build 2026.05.05`.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from any of the seven French sources in the dashboard. All content is
  reformulated in observatory voice. Only technical figures (percentages,
  amounts, sample sizes) are reproduced as expected for academic reference.
- D02 Cadres France now has 9 distinct analytical layers:
  contextualization, AI Toolkit, ROLES, Archetypes (Ferguson),
  BCG Mapping (6 segments), Empirie française (5 sources NEW v0.3.7),
  Debate (3 positions), TCO, Sovereignty, CTA. Equivalent of 24-28
  pages of analysis.
- Site totals: 63 verified field reports + 64 timeline milestones +
  40 FR economists + 43 CH economists.

---

## [0.3.6] · 2026-05-05

### Added · 4 Swiss empirical sources integration

This release integrates four major Swiss-specific empirical sources from
late 2025 - early 2026, providing for the first time a rigorous empirical
reading of AI's real impact on the Swiss labor market. These sources were
provided by the project owner from his existing transitions-ia.ch v31
package and are now reflected in the public-facing observatory dispatches.

- **KOF/ETH Zurich · Kläui & Siegenthaler · Study #186** (October 2025)
  · first rigorous academic study empirically measuring AI's impact on
  the Swiss labor market · funded by Swiss National Science Foundation
  (project 100018-232103) · Difference-in-Differences methodology on
  SECO unemployment registry and x28 AG job listings · β-Eloundou
  exposure measure applied for the first time to Swiss ISCO-08
  · +27% unemployed in highly exposed occupations vs lightly exposed
  (population <50 years), −38% job listings in highly exposed
  occupations, doubling of unemployment among <50 since November 2022
  · top 10 most exposed occupations: application programmers (β=0.94),
  DBA (0.91), web developers (0.88), software developers (0.87),
  payroll office (0.84), non-academic accountants (0.78), accounting
  office (0.78), webmasters (0.77), authors (0.75), system administrators
  (0.70). Three top-10 functions directly concern retail banking.

- **HSLU · Swiss AI Jobs Report 2025** (September 2025) · first academic
  barometer of AI job creation in Switzerland from Hochschule Luzern
  Applied AI Center in partnership with x28 AG and Local AI Community
  LAC · 4,703 AI job listings analyzed (July 2024 - June 2025), +400 AI
  listings per month since early 2025 · geographic concentration: Zurich
  37%, Geneva 11%, Bern 11%, Basel-City 10%, Vaud 6%, Zug 5% · finance
  ranks 2nd sector behind IT.

- **SNB · Q1 2026 Quarterly Business Cycle Survey** (March 2026) · official
  Swiss National Bank reading on n=241 firms · 1 in 5 firms (20%) declare
  needing less staff due to AI · slow-burn vision · five sectors and
  functions primarily affected: consulting firms, software development,
  support functions, HR and accounting, legal departments and translation
  services.

- **SWI swissinfo · Sturm KOF + Deloitte CH + Kirchschläger UNIL** (May 2026)
  · synthesis article integrating three Swiss authoritative voices · Sturm
  identifies 4 major risks for Switzerland (aging, climate, deglobalization,
  AI) and emphasizes AI is the only one that is also an opportunity ·
  Deloitte CH study: shortage of 300,000 workers by 2050, required
  productivity +1.2% per year (4× current pace) · Kirchschläger pessimistic
  pole: 50-70% jobs could disappear, proposes UBI funded by AI/data tax.

### Added · "Empirie suisse" section in D01 and D03

D01 Swiss banking receives a comprehensive new `brief-chempirie` section
between BCG mapping and Debate, presenting:
- 4-stat headline: +27% unemployment / −38% listings / 4,703 AI jobs /
  300k worker shortage
- 4-source grid with tier labels (T1 academic CH, T1 academic CH, T1
  institutional CH, T2 institutional CH)
- Strategic synthesis identifying the three lines retail banking HR
  decisions must reconcile: controlled compression of exposed functions
  (payroll, accounting, first-level KYC), active recruitment on AI
  skills, absolute preservation of junior pipeline.

D03 luxury watchmaking receives a condensed version with 2 key sources
(Sturm/Deloitte + KOF/ETH) and 3 stats focused on the demographic
shortage angle and the structural protection of artisan functions
(none in KOF top 10 exposed). Strategic synthesis: the 2026-2030
arbitrage is not between artisans and AI, but between exposed support
functions and redeployment of freed time toward brand-intensity
functions.

### Added · 4 reports in veille
KOF/ETH Study #186, HSLU Swiss AI Jobs Report, SNB Q1 2026, SWI
swissinfo Sturm/Deloitte/Kirchschläger. Total: 56 verified field
reports.

### Added · 3 timeline milestones
October 2025 (KOF/ETH first rigorous Swiss study), September 2025
(HSLU Swiss AI Jobs Report), March 2026 (SNB official Q1 2026 survey).
Total: 59 milestones.

### Added · 5 economists in CH database, 2 in FR database
- Kläui & Siegenthaler (KOF/ETH Zurich, study #186 authors)
- Jan-Egbert Sturm (KOF/ETH Zurich director)
- Peter G. Kirchschläger (University of Lucerne, ICIE ethicist)
- HSLU Applied AI Center (institutional entry)
- Marc Beierschoder (Deloitte CH, Future of Work CH)

Sturm and Kirchschläger also added to FR database (relevant for
Swiss-watching French audience).

Database totals: 34 FR economists / 42 CH economists.

### Added · CSS components
- `.brief-chempirie`, `.brief-chempirie-inner`, `.brief-chempirie-stats`,
  `.brief-chempirie-stat`, `.brief-chempirie-grid`, `.brief-chempirie-src`,
  `.brief-chempirie-synthesis`
- Signal red left-border accent on chempirie-inner (subtle Swiss flag
  reference without folkloric excess)
- Mobile breakpoints at 1100px (4 stats → 2, grid → 1) and 700px

### Fixed · Footer version + minor issues
Bumped from `v0.3.5 · build 2026.05.05` to `v0.3.6 · build 2026.05.05`.
Fixed em-dash leakage in 4 new content blocks (8 in D01, 6 in D03)
and trailing quote duplication issue in the i18n string injection.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from the four Swiss sources in the dashboard. All content is reformulated
  in observatory voice. Only technical figures (β values, percentages,
  worker counts) are reproduced as expected for academic reference.
- Each Dispatch retains its 8-layer analytical depth, with D01 now adding
  a 9th layer for the Swiss empirical section and D03 adding a 6th
  condensed layer focused on demographic context.
- Future dispatches concerning Swiss situations should systematically
  reference these 4 sources as the empirical backbone for CH-specific
  analysis.
- Site totals: 56 verified field reports + 59 timeline milestones +
  34 FR economists + 42 CH economists.

---

## [0.3.5] · 2026-05-05

### Added · BCG, AISI, Labo Société Numérique integration

This release integrates three major publications providing a quantitative
and institutional framework that complements the existing sociological
(Ferguson) and macroeconomic (Trammell) lenses:

- **BCG Henderson Institute · "AI Will Reshape More Jobs Than It Replaces"**
  (3 April 2026, Emerson, Kropp, Bedard, Krayer et al.) · microeconomic
  modeling on 1,500 Revelio Labs roles / 165M US jobs · 6 AI Labor
  Disruption segments
- **AISI · UK AI Security Institute · Future of Work Unit** (2 February 2026)
  · first RCT on 500 participants using O*NET Generalised Work Activities
  taxonomy · +25% quality, +61% points per minute, jagged capabilities
- **Labo Société Numérique · ANCT** (11 February 2025) · French
  institutional dossier on AI and work as social dialogue issue · CESE,
  LaborIA, DiaIA, Commission Villani synthesis

### Added · "Cartographie BCG" section in all 3 Dispatches
Each Dispatch receives a new `brief-bcgmap` section between the Ferguson
archetypes and the Debate sections, presenting:
- 3-stat headline: 50-55% reshaped / 10-15% eliminated / 34% limited-exposure
- 6-segment grid with color variants (Amplified green / Rebalanced teal /
  Divergent orange / Substituted signal red / Enabled ink / Limited gray)
- Sector-specific contextualization for each segment
- Strategic takeaway calibrated per sector

Sector-specific framings:
- **D01 Swiss banking**: precise perimeter mapping per segment.
  Strategic warning: uniform entry-level cuts would simultaneously
  destroy junior pipeline and senior transition capacity.
- **D02 French executives**: directly targeted by BCG analysis (finance,
  consulting, law, tech). Convergence of BCG + Garicano + Trammell:
  the 2026 decision is not how much to cut, it is how to accelerate
  pipeline progression to defend the 2030 senior talent stock.
- **D03 Premium watchmaking**: quantitative confirmation of Trammell's
  human-intrinsic framework. Watchmaking probably reaches 45-50% on
  Limited-Exposure segment vs 34% US average.

### Added · 7 new field reports in veille
- BCG Henderson Institute · April 2026 (the 6-segment quantitative reference)
- AISI UK · February 2026 (RCT methodology and results)
- Labo Société Numérique · February 2025 (French institutional dossier)
- CESE · January 2025 (9 attention points for social dialogue)
- LaborIA · December 2024 (capacitating AI recommendations)
- DiaIA · IRES + ANACT (operational toolkit for technological dialogue)
- Bpifrance Le Lab · January 2025 (31% French SMEs use GenAI, doubled in 1 year)

### Added · 4 timeline milestones
- February 2025: Paris AI Action Summit, future of work as major axis
- January 2025: CESE 9 attention points
- February 2026: AISI UK first RCT
- April 2026: BCG 6-segment mapping

### Added · 4 economists
- BCG Henderson Institute (Emerson, Kropp, Bedard, Krayer team)
- AISI · UK AI Security Institute (institutional entry)
- Yann Ferguson (re-cited as referenced by Labo Société Numérique)
- Commission IA Villani (institutional entry, French presidential commission)

Database totals: 32 FR economists / 37 CH economists.

### Added · CSS components
- `.brief-bcgmap`, `.brief-bcgmap-grid`, `.brief-bcgmap-stat`,
  `.brief-bcgmap-headline`, `.brief-bcgmap-takeaway`
- `.brief-bcg-seg` with 6 segment color variants
  (amplified/rebalanced/divergent/substituted/enabled/limited)
- Mobile breakpoints at 1100px (3 cols → 2) and 700px (2 cols → 1)

### Fixed · Footer version
Bumped from `v0.3.4 · build 2026.05.04` to `v0.3.5 · build 2026.05.05`.

### Notes
- The user's explicit constraint was respected: no verbatim citations
  from any of the three publications in the dashboard. All content is
  reformulated in observatory voice. BCG segment names (Amplified,
  Rebalanced, etc.) are technical labels of the framework, not quotes.
- Each Dispatch now spans 8 distinct analytical layers: contextualization,
  AI Toolkit, ROLES, Archetypes (Ferguson), BCG Mapping (6 segments),
  Debate (3 positions), TCO, Sovereignty, CTA. Equivalent of 22-26 pages
  of analysis per Dispatch.
- Site totals: 52 verified field reports + 56 timeline milestones +
  32 FR economists + 37 CH economists.

---

## [0.3.4] · 2026-05-04

### Fixed · Footer version display obsolete

The footer was still displaying `v0.2.5 · build 2026.04.29` while the
project had reached v0.3.3. Updated to `v0.3.3 · build 2026.05.04`.
Two methodology bias-language strings (FR + EN) referencing v0.2 as
current and v0.3 as future also updated to reflect actual state.

### Added · Brief actions bar on 3 Dispatches
Each Dispatch hero now ends with a 3-button action bar:
- **Aperçu PDF / PDF preview**: opens a modal popup with a concise
  printable version of the briefing
- **Envoyer par mail / Send by email**: opens a pre-filled mailto with
  subject `observatoire[s]·ia · [briefing title]` and body containing
  title, executive summary, canonical URL, and CC BY 4.0 mention
- **Copier le lien / Copy link**: copies canonical URL to clipboard
  with toast confirmation

### Added · PDF preview modal
A modal popup (`#brief-modal`) opens when the user clicks "PDF preview":
- Locked-scroll backdrop with click-to-close
- Top bar with print button (signal red CTA) and close button
- Native browser print integration: clicking "Print / Save as PDF"
  triggers `window.print()` with isolation CSS that hides everything
  except the PDF preview content (`@media print` rules)
- Concise PDF auto-generated by scraping the live page DOM:
  - Header: eyebrow, title, hero meta, byline with date
  - Executive summary (from hero sub)
  - Affected occupations (from ROLES h3 elements)
  - 4 Ferguson archetypes (from arch-card elements)
  - Structuring debate (3 positions with claims)
  - TCO and hidden costs (takeaway only)
  - Digital sovereignty (takeaway only)
  - Recommendation for executive committee (archetypes takeaway)
  - Footer with canonical URL and CC BY 4.0 mention

The PDF version is intentionally concise (1-2 A4 pages when printed)
so it fits the format expected by COMEX members for sharing.

### Added · CSS components
- `.brief-actions`, `.brief-action`, `.brief-action--ghost` (action bar)
- `.brief-modal`, `.brief-modal-backdrop`, `.brief-modal-window`,
  `.brief-modal-bar`, `.brief-modal-print`, `.brief-modal-close`,
  `.brief-modal-scroll` (modal popup)
- `.brief-pdf`, `.pdf-head`, `.pdf-eyebrow`, `.pdf-title`, `.pdf-meta`,
  `.pdf-byline`, `.pdf-section`, `.pdf-list`, `.pdf-tag`, `.pdf-callout`,
  `.pdf-foot` (PDF concise layout)
- `.brief-toast` (clipboard confirmation)
- `@media print` block with `body.printing-pdf` isolation rules
  (hides everything except modal content for print)

### Added · JavaScript module in components.js
- `setupBriefActions()` initializer (auto-detects briefing pages by
  presence of `#brief-actions`)
- `buildPdfHtml()` DOM scraper that extracts hero, ROLES, archetypes,
  debate, takeaways from live page
- Modal open/close logic with Escape key support
- Native `window.print()` with isolation class
- `mailto:` builder bilingual (FR/EN body templates)
- Clipboard API with execCommand fallback

### Fixed · build.py backslash interpretation in JS content
The build script used `re.sub` with a Python f-string as replacement,
which caused backslash sequences (e.g. `
` in JavaScript string
literals) to be interpreted at substitution time, producing invalid
JavaScript in the bundled output. Fixed by passing a `lambda` instead
of a string, which preserves backslashes literally. This bug was latent
since the project's start but only manifested with the new
`bodyLines.join("
")` introduced for the email body.

### Notes
- Action bar fits on a single row on desktop, stacks vertically on mobile
  (< 600px breakpoint)
- Modal max-width 900px, max-height calc(100vh - 48px), scroll inside
- Print isolation tested with @page A4 and 18mm/16mm margins
- Email body is plain text (mailto limitation), URL is clickable in most
  email clients
- Copy link toast appears 2 seconds, signal red on dark background

---

## [0.3.3] · 2026-05-04

### Added · Yves Caseau synthesis and the 4 Ferguson worker archetypes

This release integrates the Caseau synthesis (CTO Michelin, ex-CEISAR, French
Academy of Technology) published 2 May 2026 from his RNS Strasbourg and
Bonnieux lectures. Caseau provides a rare practitioner-theorist framework
mobilizing the McKinsey production/transaction/interaction model, Amara's
law, and the documented viscosity of AI enterprise transformation. Most
importantly, Caseau anchors his analysis on Yann Ferguson's typology of
4 worker archetypes, which is highly actionable for HR leadership.

### Added · "Cartographie sociologique" section in all 3 Dispatches
Each Dispatch receives a new `brief-archetypes` section between ROLES and
the Debate section, presenting the 4 worker types facing AI in a 4-column
grid with sector-specific context:
- **The replaced worker** (signal red): silent attrition through
  non-replacement, exposed perimeter and HR warning signals per sector
- **The dominated worker** (orange): algorithmic control, exposed perimeter
  and HR warning signals per sector
- **The augmented worker** (ink): performance gains with discipline,
  Brynjolfsson +15% reference, exposed perimeter per sector
- **The rehumanized worker** (teal): refocusing on distinctly human
  activities, requires explicit HR choice, affected perimeter per sector

Sector-specific takeaways:
- D01 Swiss banking: explicit four-archetype mapping for retail bank functions
  (back-office vs branch network vs wealth advisory). The 2026 pivot is
  sociological, not technological.
- D02 French executives: Ferguson framework natively applies (the typology is
  French, validated on 200+ companies). HR leadership, not IT leadership,
  carries the responsibility.
- D03 Premium watchmaking: the consistency between employee experience and
  brand promise becomes a measurable strategic asset. Houses ending with
  replaced + dominated mix contradict their Swiss Made narrative and lose
  brand premium.

### Added · 6 new field reports in veille (deduplicated)
- Yves Caseau · "The impact of AI automation on our jobs" · 2 May 2026
- Sangeet Paul Choudary · Reshuffle · September 2025 (the AI-as-glue thesis)
- Yann Ferguson · 4 worker archetypes · April 2026
- Stanford HAI · AI Index Report 2026 · April 2026 (LongBench v2 53.7% vs
  57.7%, OSWorld 12% to 66.3%, robots 12% household tasks, RLBench 89.4%)
- Acemoglu/Autor/Johnson · MIT Pro-Worker AI policy memo · September 2023
  (taxation shift away from labor, subsidies for socially useful activities)
- Microsoft Research / Carnegie Mellon · Critical thinking degradation
  with intensive GenAI use · January 2025

(Six previous duplicates from the initial Caseau ingestion were removed.)

### Added · 3 timeline milestones
- September 2025: Choudary Reshuffle (system-level AI vs task-level)
- April 2026: AII 2026 Stanford on long-context vs deep understanding gap
- May 2026: Caseau RNS Strasbourg synthesis (McKinsey + Ferguson framework)

### Added · Economists in CH database
- 6 economists already present in FR base (Caseau, Ferguson, Choudary,
  Iansiti, Acemoglu, Autor) added to CH base for consistency.

### Added · CSS components
- `.brief-archetypes`, `.brief-archetypes-grid`, `.brief-arch-card`
  (4-column grid with replaced/dominated/augmented/rehumanized color
  variants: signal red, orange, ink, teal)
- `.brief-arch-num`, `.brief-arch-tag`, `.brief-arch-name`,
  `.brief-arch-body`, `.brief-arch-signal` (typography hierarchy with
  per-card warning signal block)
- Mobile breakpoints at 1100px (4 cols → 2) and 700px (2 cols → 1)

### Notes
- The user's explicit constraint was respected: no verbatim citations from
  Caseau's blog. All content is reformulated in observatory voice. The
  Ferguson 4-archetype framework is paraphrased and contextualized per
  sector, the McKinsey production/transaction/interaction model is
  referenced by structure not by quote.
- Each Dispatch now spans 7 distinct analytical layers: contextualization,
  AI Toolkit, ROLES (concrete jobs), Archetypes (sociological mapping),
  Debate (3 intellectual positions), TCO (cost economics), Sovereignty
  (data jurisdiction), CTA. Total length per Dispatch: equivalent to
  20-25 pages of analysis.
- Site totals: 45 verified field reports + 52 timeline milestones +
  29 FR economists + 34 CH economists.

---

## [0.3.3] · 2026-05-04

### Added · Caseau synthesis and Ferguson archetypes integrated

This release integrates the May 2, 2026 synthesis by Yves Caseau (former
Chief Digital Officer of Michelin) on AI automation and jobs, drawn from
his lecture at the Strasbourg Digital Encounters with Yann Ferguson.
The synthesis brings five structural contributions to the observatory:
McKinsey three-types-of-work framework, ACI vs AGI distinction, Amara's
law applied to AI, FWPM Future of Work Parametric Model, and the
systemic warning on the cognitive cost of AI augmentation.

### Added · "Le travailleur recomposé · 4 archétypes" section in all 3 Dispatches
Each Dispatch receives a new `brief-arch` section between the Debate and
the TCO sections, presenting Yann Ferguson's four worker archetypes in a
2x2 grid with sector-specific framing:
- **The replaced worker** (risk to avoid): silent attrition compression
- **The dominated worker** (ethical risk): algorithmic control over autonomy
- **The augmented worker** (primary target): performance gain with usage
  discipline, with cognitive cost caveat (Lee et al. 2025, MIT Klopfer,
  MIT brain imaging)
- **The rehumanized worker** (strategic target): human-intrinsic premium
  capture per Trammell

Each Dispatch is contextualized:
- **D01 Banque retail suisse**: back-office vs. wealth/mortgage/SME advisory
  trajectories, FINMA + GDPR caveats on dominated worker risk, Michelin
  CEO Florent Menegaux's "go fast, but mostly go far" rule
- **D02 Cadres France**: hollow out the entry level / pipeline argument
  reinforced by Iansiti conditions (streamlining + shared context + simple
  goals), Stephen Klein's discipline rules (think before you prompt,
  question AI, go deeper not faster), Alexandre/Babeau on the strong
  becoming more productive while the weak risk dependency
- **D03 Luxe horlogerie**: the replaced worker is existentially dangerous
  for embodiment functions, narrative consistency risk on dominated worker,
  the rehumanized worker is the major strategic target (not secondary),
  with measurable success indicators (gesture time, presence time,
  creative time)

### Added · 6 new field reports in veille
- Yves Caseau · "The Impact of AI Automation on Our Jobs and Our Lives"
  · May 2, 2026 (the central reference synthesis)
- Stanford HAI · AI Index Report 2026 · April 2026 (key benchmarks: OSWorld
  agents 12% to 66.3%, robots 12% on household tasks, LongBench v2 expert
  margin 53.7% vs 57.7%)
- Anthropic · Labor Market Impacts of AI · February 2026 (gap between
  observed and theoretical AI capability, dominant augmentation usage)
- Sangeet Paul Choudary · "Reshuffle: Who Wins When AI Restacks the
  Knowledge Economy" · September 2025 (AI as intelligent glue, jobs as
  context+coordination+risk, Airbus digital twin example)
- Lee et al. (Microsoft Research + Carnegie Mellon) · January 2025 study
  (false sense of confidence, weakening of critical thinking, cognitive
  cost of repeated GenAI use)
- Yann Ferguson · 4 worker archetypes · April 2026 RNS Strasbourg (the
  practical HR framework directly applied in the new Dispatch sections)

### Added · 3 timeline milestones
- January 2025: Lee et al. cognitive critical thinking study
- April 2026: RNS Strasbourg with Caseau and Ferguson
- April 2026: AI Index 2026 release with key benchmarks

### Added · 4 economists in FR + CH databases
- Yves Caseau (former Michelin CDO, Académie des Technologies)
- Yann Ferguson (sociologist, LaborIA director, Inria-INRS, author)
- Marco Iansiti (Harvard Business School Digital Initiative, Michelin
  advisor, conditions for real AI gain)
- Sangeet Paul Choudary (Platform Thinking Labs, Reshuffle author)

### Added · CSS components
- `.brief-arch`, `.brief-arch-grid`, `.brief-arch-card` (2x2 grid with
  4 left-border color accents: signal red avoid, orange ethical, ink
  primary target, teal strategic target)
- `.brief-arch-card-name`, `.brief-arch-card-body`, `.brief-arch-closing`
  (typography hierarchy)
- Mobile breakpoint at 960px (2 columns → 1)

### Notes
- The user's explicit constraint was respected: no quoted passages from
  the Caseau publication or from cited works (Choudary, Ferguson, Lee et
  al., Klopfer, etc.) appear in the dashboard. All concepts are
  reformulated in observatory voice with author attribution.
- The McKinsey three-types-of-work framework (production / transaction /
  interaction) used by Caseau resonates strongly with the observatory's
  existing 3-dimension reading frame, particularly with the relational
  sector dimension (d2). It is referenced in the dispatches without
  duplicating the home page frame.
- The depth of the Dispatches now extends across six distinct analytical
  layers: contextualization, AI Toolkit, ROLES, Debate, Archetypes, TCO,
  Sovereignty, CTA. Each Dispatch reads as a complete sectoral memo of
  approximately 22-26 pages equivalent.
- Site totals: 45 verified field reports + 49 timeline milestones + 29
  FR economists + 33 CH economists.

---

## [0.3.2] · 2026-05-03

### Added · The Amodei vs Garicano vs Trammell debate integrated into Dispatches

This release integrates the structuring intellectual debate of 2025-2026 on
AI's impact on white-collar employment: the pessimistic prediction of Amodei
and Suleyman (50% of entry-level jobs eliminated in 1-5 years), the empirical
critique of Garicano (the task is not the job, the bundle survives recomposed),
and the macroeconomic framework of Trammell (human-intrinsic goods structurally
protect the labor share).

### Added · "Débat" section in all 3 Dispatches
Each Dispatch receives a new `brief-debate` section between the AI Toolkit
and the TCO section, presenting three positions in a 3-column grid with
sector-specific takeaway:
- **D01 Banque retail suisse**: combined reading. Back-office and document
  compliance functions vulnerable (Amodei correct on this perimeter), but
  wealth/mortgage/SME advisory functions structurally protected (Trammell).
  The 2026 HR decision splits into two distinct plans: controlled back-office
  compression with internal reskilling, and expansion of relational time
  through AI augmentation.
- **D02 Cadres France**: directly targeted by Amodei's pessimistic position
  (finance, consulting, law, tech). The reading: probably too categorical on
  timeline and percentage, but pinpoints a real vulnerability for juniors
  doing only document synthesis. Recomposing job descriptions around the
  strong task of the bundle, not cutting the pyramid uniformly.
- **D03 Luxe horlogerie**: Garicano's central historical example (Swiss
  watchmaking facing quartz in the 1980s) directly applies. The luxury
  sector is structurally protected (paradigmatic case of human-intrinsic
  good per Trammell), but the protection is not equitably distributed:
  houses that double down on human embodiment capture the premium.

### Added · 5 new field reports in veille
- NYT Opinion 3 May 2026 · "AI jobs unemployment Silicon Valley" (reference
  op-ed on the gap between AI executives' predictions and empirical data)
- Silicon Continent · Pieter Garicano 2 May 2026 · "Why desk jobs survive
  and Amodei is wrong" (the structural critique, with the Swiss watchmaking
  vs quartz example)
- Philip Trammell · Stanford Digital Economy Lab 27 March 2026 · "Is labor
  a luxury in the long run?" (theoretical framework on human-intrinsic
  goods and labor share persistence)
- Federal Reserve Bank of New York · April 2026 survey (firms adopting AI
  mostly retrain rather than cut headcount)
- Davos / Anthropic · January 2025 · Amodei prediction "50% of entry-level
  white-collar jobs eliminated in 1-5 years" (the reference pessimistic
  pole of the debate)

### Added · 3 timeline milestones
- January 2025: Amodei Davos prediction
- March 2026: Trammell theoretical framework on human-intrinsic goods
- May 2026: Garicano supply-side answer to Amodei

### Added · 3 economists in FR + CH databases
- Philip Trammell (Stanford Digital Economy Lab, ex-GPI Oxford)
- Pieter Garicano (Silicon Continent, forthcoming book "Messy Jobs" with
  Jin Li and Yanhui Wu)
- Dimitris Papanikolaou (Northwestern, Kellogg School)

### Added · CSS components
- `.brief-debate`, `.brief-debate-grid`, `.brief-debate-pos` (3-column position
  cards with bear/mid/bull color accents: signal red, ink, teal)
- `.brief-debate-pos-claim`, `.brief-debate-pos-body` (typography hierarchy)
- `.brief-debate-sector` (sectoral takeaway block with paper gradient and
  signal red left border)
- Mobile breakpoint at 960px (3 columns → 1)

### Notes
- The user's explicit request was to integrate the publications without
  citing passages from them in the dashboard. All new content respects this
  constraint: positions are referenced by author, claims are paraphrased in
  observatory voice, and chains of reasoning are reconstructed independently.
  No quoted passages from the three primary publications.
- The depth of the Dispatches now extends across five distinct analytical
  layers: contextualization, AI Toolkit, ROLES, Debate, TCO, Sovereignty,
  CTA. Each Dispatch reads as a complete sectoral memo of approximately
  18-22 pages equivalent.
- Site totals: 39 verified field reports + 46 timeline milestones + 25 FR
  economists + 29 CH economists.

---

## [0.3.2] · 2026-05-03

### Added · Critical reading section in all 3 Dispatches

This release deepens the editorial weight of the sectoral Dispatches by
adding a "Lecture critique · trois objections au récit alarmiste" section
between LANDSCAPE and BY THE NUMBERS in each of the three published
Dispatches (banque suisse #001, cadres France #002, luxe-horlogerie #003).

The section articulates three convergent objections to the dominant
narrative of imminent massive white-collar job disappearance, each
contextualized to the Dispatch's sector:

- **Objection 01 · Big Tech headcount paradox**. Empirical observation
  that Amazon, Google and Meta employ approximately the same number of
  workers in 2026 as in 2022, despite the four largest tech firms
  committing $700+ billion in AI CapEx for the current fiscal year. R&D
  expenditures normalized against revenue have actually increased at
  Meta, Google and Amazon since 2022. Marc Andreessen and Sam Altman
  themselves acknowledge layoffs primarily reflect pandemic-era
  over-hiring, not AI substitution. Source: Washington Post May 1 2026,
  NYT Opinion May 3 2026.

- **Objection 02 · A job is a bundle of tasks tied to authority**.
  Theoretical argument from Luis Garicano (Silicon Continent, April 22
  2026) responding to Amodei (Anthropic) and Suleyman (Microsoft AI)
  predictions of 50% white-collar disappearance. Labor markets price
  jobs, not tasks. A job is a bundle tied to the exercise of authority
  (resource allocation, conflict arbitration, accountability). AI helps
  on isolated tasks without replacing the person who exercises authority.
  Task-exposure does not predict job disappearance.

- **Objection 03 · Labor as a long-run luxury**. Formal economic
  demonstration from Philip Trammell (Stanford Digital Economy Lab,
  March 27 2026). Under hierarchical consumption preferences, human
  labor becomes a high income-elasticity good. When capital becomes
  abundant, its share in consumption falls and the share of human-
  rendered labor rises. If capital and labor are gross complements,
  infinite capital accumulation does not suffice for growth. Theoretical
  formalization of the income effect (Imas & Comin) applied to AI.

### Changed · Dispatch-specific framing

Each objection is rewritten to fit the sector:
- For banque suisse #001: bundle = case analysis + advisory + risk
  arbitration + authority; long-run scenario = wealth management as
  premium human relationship
- For cadres France #002: bundle = analytical production + coordination +
  priority arbitration + authority; long-run scenario = consulting,
  training, R&D, project direction structurally rising
- For luxe-horlogerie #003: bundle = technical gesture + aesthetic
  judgment + brand signature + authority; long-run scenario = luxury as
  indirect AI beneficiary through household budget reallocation

### Fixed · Timeline duplicate
- Removed redundant timeline entry on Washington Post / NYT (two near-
  identical entries had been added in successive sessions, kept the
  more complete one)

### Added · CSS components
- `.brief-critical`, `.brief-critical-inner`, `.brief-critical-list`,
  `.brief-critical-item`, `.brief-critical-num`, `.brief-critical-h3`,
  `.brief-critical-body`, `.brief-critical-source`
- Numbered list pattern with monospace numerals (parallel to
  `.pt-questions-*` on Partnerships page)
- Mobile responsive at 720px

### Notes
- Veille already had the three Substack/NYT entries from a previous
  session, so no veille additions were needed
- Timeline already had Trammell and Garicano entries (#40, #41), so the
  only change was deduplication
- All 14 pages pass i18n-html audit, em-dash audit, and JS validation
- The new section uses formal-direct French voice, zero em-dashes,
  practitioner tone, no "révolution" or "disruption" vocabulary, with
  inline academic citations and concrete sector applications
- Per user instruction, no passages from the source publications are
  quoted; the section restitutes their argumentative logic rather than
  their exact wording

---

## [0.3.2] · 2026-05-03

### Added · Academic validation of the analytical frame on the homepage

A new editorial footer is added below the 4 analytical cards on the homepage,
synthesizing three independent validations of the observatory's frame from
recent publications. This positions the cartography not as an isolated angle
but as aligned with current academic and journalistic critique of the
Silicon Valley AI-jobs apocalypse narrative.

- **Garicano (Silicon Continent, April 2026)** · the « task is not the job »
  thesis, formalized as the bundles framework. Canonical case: travel agents,
  whose employment fell 60% since 2000 but whose weekly wages rose from 87%
  to 99% of the private sector average. The machine took the weak part of
  the bundle and left them the strong one. This validates the observatory's
  insistence that exposure scores measure technical capability, not job
  pressure.
- **Trammell (Stanford Digital Economy Lab, March 2026)** · theoretical
  formalization of the durable labor share through human-intrinsic goods.
  Even a mild preference for human-intrinsic goods (live concert, direct
  care, performance) keeps labor share high or pushes it to 1, because
  there is at most one human per human while machines can be numerically
  unlimited. This anchors the observatory's dimension 2 (relational sector)
  in academic theory beyond the income effect alone.
- **NYT and Washington Post (May 2026)** · macro data reminder. US unemployment
  at 4.4%, AI capex at $700 billion, but tech overall headcount not
  contracting. The Silicon Valley narrative of job apocalypse does not
  appear in the statistics. Decouples the technology debate from the
  business-press echo chamber.

### Changed · Timeline dedup
- Two pairs of duplicate timeline entries (Trammell × 2, Garicano × 2)
  are merged into single enriched entries. Timeline now has 44 milestones
  (down from 46, but with richer content per entry).

### Added · Veille entry
- Dan Taylor-Watt (Substack, April 2026) · "Why I Disagree With Amodei's AI
  Jobs Prediction" · three structural objections (software is anomalously
  verifiable, hallucinations remain prohibitive, judgment and accountability
  are paid in addition to the formula). Adds the warning: hollow out the
  entry level and you hollow out the pipeline of seniors.

### Notes
- The 5 sources requested by the user (NYT, Garicano, Trammell, plus
  studies they cite) were already largely covered in the existing veille
  (4 of 5 already present from previous sessions). The corpus tracking
  is keeping pace with the public debate.
- The frame-footer block reads as a synthesis paragraph in formal-direct
  French voice, with inline academic citations and concrete figures
  (60% travel agent employment drop, 87% to 99% wage trajectory, 4.4%
  US unemployment, $700B AI capex). No em-dashes, no « révolution »
  vocabulary, practitioner tone.
- All HTML-containing i18n keys properly carry the data-i18n-html flag
  (audit clean across 14 pages).

---

## [0.3.2] · 2026-05-03

### Added · The structuring 2026 debate articulated on the homepage

This release surfaces what has crystallized in 2026 as the structuring
debate on AI and work: AI CEO predictions of imminent mass elimination on
one side, contradictory empirical research and labor data on the other.
Until now both corpora were referenced in our datasets but never explicitly
articulated as a debate. This release places them side by side on the
homepage and enriches the databases with the most recent contributions.

### Added · Homepage debate section
- New "Le débat structurant 2026" section inserted between the warning
  section (TCO + sovereignty) and the field reports. Two-column thesis vs.
  antithesis layout:
  - **Thesis · The jobs apocalypse**: Amodei (Anthropic, Davos January 2026,
    50% of junior white-collar gone in 1-5 years), Suleyman (Microsoft AI,
    « most white collar tasks fully automated within 12-18 months »), Dimon
    (JPMorgan, AI as electricity), Dorsey (Block, 4,000 layoffs February
    2026 explicitly attributed to AI)
  - **Antithesis · The task is not the job**: Garicano bundles framework
    (travel agents -60% employment but earnings 87% → 99% of private-sector
    average), Trammell durable labor share theorization, Washington Post
    May 1 (Big Tech headcount unchanged from 2022 despite $700B AI CapEx),
    Andreessen and Altman acknowledging AI-washing, Oxford Economics
    « patchy at best », Wharton « AI-washing of job losses »
  - **Observatory takeaway** in dark ink card: « Both corpora matter. But
    they are not methodologically equivalent. AI CEO announcements are
    strategic predictions and product communication; the work of Garicano,
    Trammell, Yale Budget Lab, NBER w35110 are peer-reviewable empirical
    analyses. For executive committees, calibrating a transformation plan
    on the first without confronting the second is arbitrage in the noise. »

### Added · 5 new field reports in veille
- NYT Opinion (May 3, 2026): The AI Jobs Apocalypse Is a Silicon Valley
  Story. The Data Says Something Else.
- Silicon Continent · Luis Garicano (April 24, 2026): The Task Is Not
  The Job · supply-side answer to Amodei and Imas
- Philip Trammell · Stanford Digital Economy Lab (March 27, 2026): Is
  Labor a Luxury in the Long Run? · theorization of durable human labor
  share via human-intrinsic goods
- Washington Post technology (May 1, 2026): What Silicon Valley Layoffs
  Hide About the Future of the Job Market
- Fortune · Omar Abbosh, Pearson CEO (April 6, 2026): The AI Job
  Apocalypse Is a Silicon Valley Story · Oxford Economics « patchy »
  evidence, Wharton AI-washing critique

### Added · 3 timeline milestones
- March 2026: Trammell theorization of the durable labor share
- April 2026: Garicano The Task Is Not The Job framework with travel agent
  and accountant canonical cases
- May 2026: Washington Post + NYT documentation of Big Tech headcount
  unchanged from 2022 despite $700B AI CapEx

### Added · 2 new indicators
- FR: « Le décalage entre la rhétorique IA et les données empiriques »
  consolidating Garicano, Trammell, WaPo, NYT, Fortune, Oxford Economics
- CH: « Pour les organisations suisses · l'écart entre annonces Silicon
  Valley et indicateurs nationaux » with Swiss specificities (chômage
  2.4-2.8% vs 4.4% US, formation continue institutionnalisée, structure
  productive horlogerie/pharma/finance dominée par bundles forts)

### Added · CSS components
- `.debate-section`, `.debate-grid`, `.debate-col-thesis`, `.debate-col-antithesis`
- Two-column 1fr 1fr layout collapsing to 1fr at 960px
- Thesis card: paper background with signal red top accent
- Antithesis card: paper-2 background with teal top accent
- Quote blocks with colored left border (signal / teal)
- Bullet list with dot markers in matching colors
- Dark ink takeaway card with signal red left border

### Site totals (after v0.3.2)
33 verified field reports, 43 timeline milestones, 22 FR + 17 CH indicators,
524 occupations mapped, 38 economists referenced. The methodological caveats
documented in v0.2.7 (NBER w35110, Yale Budget Lab) and the 4th blind spot
introduced in v0.3.0 (TCO + sovereignty) remain unchanged. The new debate
section provides the editorial frame that makes them coherent: it is because
exposure scores are unstable AND because TCO blows up the cost-saving narrative
AND because empirical data contradicts CEO predictions that the cartography
matters.

---

## [0.3.2] · 2026-05-03

### Added · Structuring 2026 debate corpus on the future of white-collar work

This release integrates three reference publications and the academic
references they cite, as a unified corpus on the structuring 2026 debate
between dramatic Silicon Valley predictions (Amodei, Suleyman) and their
empirical refutation by Garicano, Trammell, and Imas. The debate dialogues
directly with the analytical frame v0.2.9 (income effect, relational sector)
and reinforces the methodological caveats v0.2.7 (NBER w35110, Yale Budget
Lab) on the instability of exposure scores.

### Added · 5 new field reports
- New York Times Opinion · "AI, jobs, and the unemployment that isn't
  (yet) coming" · May 3, 2026 (the user's source)
- Silicon Continent (Luis Garicano) · "Why desk jobs survive and Amodei
  is wrong" · April 28, 2026 (the user's source)
- Philosopher count (Philip Trammell) · "Is labor a luxury in the long
  run?" · March 27, 2026 (the user's source)
- Trammell & Korinek · "Economic Growth under Transformative AI" ·
  Global Priorities Institute Working Paper · 2020/2023 (foundational
  reference cited by all three sources)
- Washington Post · "What Silicon Valley layoffs hide about the future
  of the job market" · May 1, 2026 (companion empirical piece to the
  NYT op-ed)

### Added · 3 timeline milestones
- March 2026: Trammell · Is labor a luxury (formalization of labor as
  high income-elasticity good)
- April 2026: Garicano · The task is not the job (refutation of Amodei
  and Suleyman predictions)
- May 2026: AI predictions / labor market reality gap (NYT + WaPo)

### Added · 2 new indicators
- FR: "Décalage prédictions Silicon Valley / réalité du marché de
  l'emploi" articulating the convergence between Garicano (LSE),
  Trammell (Oxford GPI), Imas (Stanford) and the empirical evidence
  documented by NYT and WaPo
- CH: "Confondre tâche et métier · le piège analytique pour les
  organisations suisses" connecting the international theoretical
  frame to DemoSCOPE 2026 Swiss data (24% large firms vs 9% SMEs)

### Added · 3 new economists profiles
- Philip Trammell (Oxford GPI · Stanford Digital Economy Lab) ·
  scenario most likely: Transformation majeure
- Anton Korinek (Virginia · NBER · CEPR · Brookings) · scenario most
  likely: Transformation majeure
- Luis Garicano (London School of Economics · Silicon Continent) ·
  scenario most likely: Accélération IA

### Notes
- The "Débat structurant 2026" section on the homepage (added in a
  previous session as thesis vs antithesis layout) now finds its full
  source corpus through the veille additions. Both the thesis side
  (Amodei "50% in 1-5 years", Suleyman "12-18 months") and the
  antithesis side (Garicano, Trammell, Imas, NYT, WaPo) point to
  primary references on the field reports page.
- The radiologist vs journalist canonical example, established in
  v0.2.9, remains the project's entry point for AI-type differentiation.
  The Garicano "task vs job" frame complements it by adding the
  organizational/coordination layer that LLMs do not handle.
- The NYT URL was inaccessible directly (paywall + robots.txt) but the
  Washington Post coverage of May 1, 2026, accessible openly, covers
  the same empirical angle with overlapping sources. Both are linked
  in the veille for cross-verification.

### Site totals
524 occupations (FR + CH) + 23 FR indicators + 18 CH indicators
+ 44 timeline milestones + 48 economists profiles + 34 verified field
reports.

---

## [0.3.1] · 2026-05-02

### Changed · About page rewrite

The About page (a-propos.html) is rewritten to integrate the analytical
acquisitions of v0.2.9 (three-dimension reading frame) and v0.3.0 (TCO and
sovereignty layer), and to fill an editorial gap on the "Three principles"
section that previously had a title and sub but empty cards.

### Added · "The frame · 4 reading angles" section
- New section inserted between "Why this project" and "Who", structured as
  4 method-grid blocks (parallel to the methodology page layout):
  - 01 Demand trajectory: income effect (Imas & Comin 2026), with chef vs.
    credit analyst example
  - 02 Relational sector: indirect AI beneficiaries (care, hospitality,
    craft, training, performance)
  - 03 AI type: generative / specialized / robotic, with the canonical
    radiologist vs. journalist example
  - 04 TCO and sovereignty (4th blind spot): Singh Tomer 2026 TCO framework,
    Gartner $3-per-resolution prediction, 72% CIO breakeven/loss rate,
    European sovereign LLM ecosystem (Mistral, Apertus, Aleph Alpha,
    Minerva, PhariaAI, LightOn)

### Added · Three real principle cards
The "Trois principes" section had a title and intro but never displayed
the principles themselves (the `<div id="princGrid">` was a never-filled
placeholder). Now properly written as three method-grid cards:
- 01 Primary sources: never cite second-hand, traceability to original
  publication, Tier 1-4 source hierarchy
- 02 Explicit biases: documenting limits with as much care as findings,
  citing NBER w35110 (×3.6 LLM divergence) and Yale Budget Lab (variance
  0.03 vs 0.48), 9 structural biases acknowledged
- 03 Open data: 524 occupations + 23 indicators + 40 milestones + 38
  economists + 27 reports under CC BY 4.0, no paywall on Dispatches, code
  on GitHub

### Changed · KPI label refresh
- "Observatories connected in v0.2" → "CH + FR observatories mapped"
  (removes obsolete version reference)

### Notes
- The About page now spans 5 logical sections (Why · Frame · Who ·
  Principles · Contribute) instead of 4 (Why · Who · Principles ·
  Contribute), with the new Frame section providing the missing
  editorial bridge between the project's existence rationale and its
  practitioner.
- All new content uses formal-direct French voice, zero em-dashes,
  practitioner tone, with concrete examples and inline citations
  (Imas & Comin 2026, Singh Tomer 2026, NBER w35110, Yale Budget Lab,
  Mistral, Apertus).
- The existing Disclosure block (Naully + Claude Opus 4.7 production
  process) is preserved unchanged.
- Existing nav and footer links to a-propos.html were already correct.
  No link updates were needed across other pages.

---

## [0.3.0] · 2026-05-02

### Added · 4th analytical blind spot: real TCO and digital sovereignty

This release introduces a new analytical layer to the observatory, complementing
the three-dimension reading frame (demand trajectory, relational sector, AI type)
introduced in v0.2.9 with what the editorial team identifies as the 4th blind spot
that organizations systematically underestimate: the gap between published token
prices and real total cost of ownership, and the question of jurisdictional
sovereignty over data and inference infrastructure.

### Added · Homepage warning section
- New "Mise en garde · 4e angle mort" section inserted between the Cadre
  analytique and the field reports. Two cards:
  - **Coûts cachés**: Gartner's prediction of GenAI cost underestimation by
    500% to 1000%, $3 cost-per-resolution by 2030 exceeding offshore agents,
    72% CIO breakeven/loss rate, 50% PoC abandonment rate, 90% CIO cost-driven
    value limitation.
  - **Souveraineté**: Mistral's $830M debt raise from 7 European banks for
    sovereign Paris data center, Apertus EPFL/ETH/CSCS as the first public
    fully open Swiss LLM compliant with EU AI Act and Swiss FADP, the
    European sovereign ecosystem (Aleph Alpha, PhariaAI, LightOn, H Company,
    Minerva).

### Added · Sovereignty section in all 3 Dispatches
- New `brief-sov` section added to each Dispatch (banking Swiss, executives
  France, premium watchmaking), structured as 3-card pattern with
  context-specific framing:
  - **Banque suisse**: Apertus + Swisscom alignment with FADP/FINMA,
    Mistral for European-zone branches, CLOUD Act extra-territorial risk
    against banking secrecy
  - **Cadres France**: Mistral La Plateforme + Le Chat Pro, broader
    European ecosystem (Aleph Alpha, PhariaAI, LightOn, Apertus), GDPR/NIS2
    /upcoming AI Act compliance cost
  - **Horlogerie premium**: Apertus alignment with Swiss Made narrative,
    Mistral for European boutique markets, narrative inconsistency risk
    when sovereignty is undermined

### Fixed · TCO section bilingual coverage
- A latent bug from a previous session: the brief-tco section existed in HTML
  on all 3 Dispatches but its i18n strings (b1.tco.*, b2.tco.*, b3.tco.*)
  existed only in the English block. In French, the section displayed raw
  i18n keys instead of content. This release restores full FR + EN bilingual
  coverage for the TCO sections on all 3 Dispatches.

### Added · 5 new field reports in veille
- Singh Tomer · "Human Labor Versus AI: A Total Cost of Ownership and
  Task-Suitability Framework" · April 2026 (the central theoretical reference
  on TCO economic framing)
- Gartner · Patrick Quinlan · "GenAI cost per resolution will exceed
  offshore human agents by 2030" · January 2026 (the reference prediction)
- EPFL · ETH Zurich · CSCS · Apertus launch · September 2025 (Switzerland's
  first public fully open LLM)
- Mistral AI · "$830M debt raise from 7 European banks" · March 2026 (the
  largest European AI debt operation, sovereign infrastructure)
- Index.dev · BenchLM · EuropeanStack synthesis · "European LLM ecosystem
  2026" · February 2026 (Mistral, Aleph Alpha, Apertus, Minerva, PhariaAI,
  LightOn mapping)

### Added · 3 timeline milestones
- September 2025: Apertus public release (CHF 20M Swiss federal funding)
- January 2026: Gartner $3-per-resolution prediction
- March 2026: Mistral AI $830M debt round (consortium 6 European + 1 Japanese
  banks, no US bank, 13 800 Nvidia GB300 GPUs)

### Added · 2 new indicators
- France: "Souveraineté numérique IA · l'enjeu européen pour les organisations
  françaises" with Mistral, Aleph Alpha, Apertus, Minerva ecosystem
- Switzerland: "Souveraineté IA helvétique · Apertus et l'écosystème suisse
  de l'IA fully open" with CHF 20M Swiss AI Initiative funding, 1M+
  downloads, Meditron CHUV deployment May 2026

### Added · CSS components
- `.warning-section`, `.warning-card`, `.warning-grid` (homepage gradient
  paper card with red signal accent bar)
- `.brief-sov`, `.brief-sov-inner`, `.brief-sov-grid`, `.brief-sov-card`
  (dark ink card with signal red accent, parallel to `.brief-tco-*`)
- All with mobile breakpoints

### Site totals
571 occupations (FR + CH) + 23 indicators + 40 milestones + 38 economists
+ 27 verified field reports.

### Notes
- The X.com link cited in the user request was blocked by robots.txt and
  could not be fetched. Five primary and secondary web sources were
  collected as substitute and integrated into the corpus.
- The radiologist vs journalist canonical example, established in v0.2.9
  for AI type differentiation, is preserved unchanged. The TCO + sovereignty
  layer enriches the frame without contradicting it.
- All new content uses formal-direct French voice, zero em-dashes,
  practitioner tone, no "révolution" or "disruption" vocabulary, with
  concrete examples and inline academic citations.

---

## [0.3.0] · 2026-05-02

### Added · Total Cost of Ownership dimension fully sourced

This minor release consolidates the economic-cost dimension introduced in
prior versions and grounds it on a substantially expanded source corpus.
The « cost beyond token price » angle is one of the most underweighted by
organizations in 2026 strategic planning. The observatory now treats it
with the same rigor as the other three analytical dimensions (demand
trajectory, relational sector, AI type).

**5 new reports added to veille.json (now 24 total):**
- **Gartner · Will Sommer (March 25, 2026)** · The LLM Cost Paradox:
  by 2030, inference cost on a 1-trillion-parameter LLM will drop by 90%
  for providers, but enterprise inference costs will rise because agentic
  models consume 5-30x more tokens per task and reasoning models hide
  internal consumption. Direct quote: « CPOs should not confuse the
  deflation of commodity tokens with the democratization of frontier
  reasoning. »
- **Gartner · Patrick Quinlan (January 26, 2026)** · GenAI customer
  service cost per resolution will exceed $3 by 2030, more than most B2C
  offshore human agents. Strategic implication: full automation will be
  prohibitively expensive for most organizations.
- **Gartner · Hung LeHong (November 20, 2025)** · Organizations
  underestimate GenAI total cost by 500% to 1000%. 72% of CIOs report
  break-even or losses on AI investments. 50% of GenAI projects abandoned
  after PoC.
- **AISuperior (March 16, 2026)** · LLM Cost Paradox empirically
  documented: per-token price -10x since 2022, but token consumption +100x
  for reasoning workloads. Documented extreme: 600 tokens consumed for
  2 words of output.
- **Roboto (April 10, 2026)** · The French linguistic tax: French
  consumes +60% tokens vs English on the same agent task. Strategic
  consequence for French and Romandie organizations: model selection
  must be even more rigorous than for English-speaking counterparts.

**2 new timeline milestones:**
- January 2026 · Gartner GenAI cost prediction (>$3/resolution by 2030)
- March 2026 · LLM Cost Paradox documented (tokens -90%, consumption +100x)

**1 new indicator FR + 1 new indicator CH:**
- France: « Coût total réel de l'IA · l'angle mort des organisations
  françaises » (4 sources, factor 5-10 underestimation, median 7)
- Switzerland: « Coût total réel de l'IA · vulnérabilité spécifique des
  PME suisses » (5 sources, including DemoSCOPE 9% TPE-PME and Roboto
  linguistic tax, calling for cantonal/SECO support on TCO calculation)

### Changed · home.frame.d4 reinforced

The 4th analytical card on the homepage (« Le prix par token n'est pas
le coût réel ») is enriched with the LLM Cost Paradox documentation and
the French linguistic tax (+60% tokens vs English). The card now stands
as the strongest economic argument on the homepage, complementing the
three existing dimensions (demand trajectory, relational sector, AI type).

### Notes
- The TCO section in methodologie.html (07) and the brief-tco sections
  in all 3 Dispatches were already in place from earlier work on the
  Tomer paper. This release consolidates them with the broader Gartner +
  AISuperior + Roboto corpus.
- All new datasets respect the formatting standards: ai_type tagged,
  tier scoring, CC BY 4.0 license, source URLs verified.
- No em-dashes in new content. JSON validates.
- The X.com URL referenced by the user was blocked by robots.txt, so
  source enrichment was conducted through the broader 2025-2026 web
  corpus, focusing on Gartner, AISuperior, and Roboto as the most
  rigorous sources on the TCO topic.

---

## [0.2.9] · 2026-04-30

### Added · Three-dimension analytical frame surfaced across the site

The observatory's three-dimension analytical frame (demand trajectory,
relational sector, AI type) is now explicitly surfaced on four key pages
of the site. Until now this frame was implicit in the methodology and the
metier datasets but not visible to a first-time visitor.

- **index.html · Hero pitch line**. New short statement between H1 and lede:
  « Les IA ne menacent pas tous les métiers de la même façon. Ce n'est pas la
  même IA qui affecte un radiologue, un journaliste et un chauffeur. Et tous
  les métiers exposés ne sont pas sous pression : certains en bénéficient. »
  Styled in Fraunces italic to read as a manifesto pitch, between the title
  and the more developed lede paragraph.

- **index.html · "Cadre analytique" section**. New section after the manifesto,
  three side-by-side cards with mono icons (↑ → ↓, ⌭, ✦ ◉ ⬡) presenting:
  - 01 Trajectoire de demande (citing Imas & Comin 2026 income effect, with
    chef gastronomique vs analyste crédit example)
  - 02 Secteur relationnel (with social educator example)
  - 03 Type d'IA (with the canonical radiologist vs journalist example,
    linking to Methodology)

- **methodologie.html · Synthesis table**. New three-column synthesis at the
  end of section 03 (Distinguer les types d'IA), with icons ✦ (generative),
  ◉ (specialized), ⬡ (robotic). Each card lists what the family does and
  occupations affected in priority. Complements without contradicting the
  existing four-category breakdown (a/b/c/d).

- **observatoires/comparer.html · Cadre commun block**. New section between
  the institutional context block and the comparison table, presenting the
  three dimensions as the shared reading grid that makes the cross-border
  comparison possible without flattening national specificities.

- **partenariats.html · Three strategic questions**. New section between
  audience cards and delivery formats, translating the three dimensions
  into actionable questions for an executive committee or HR leadership:
  - "Quels sont nos métiers sous pression baissière réelle, et pas
    seulement exposés ?"
  - "Avons-nous des métiers relationnels que nous sous-valorisons dans
    notre stratégie de transformation ?"
  - "Quelle IA affecte réellement chaque fonction, et avec quel calendrier ?"

### Added · CSS components
- `.frame-section`, `.frame-grid`, `.frame-card` (3-column home cards with
  icon, tag, title, body, example)
- `.hero-pitch` (Fraunces italic between H1 and lede)
- `.aitype-summary`, `.aitype-summary-grid`, `.aitype-summary-card` (synthesis
  cards in methodology)
- `.cmp-dim-section`, `.cmp-dim-grid`, `.cmp-dim-card` (3-dim block on
  Comparer page)
- `.pt-questions-section`, `.pt-questions-list`, `.pt-question` (numbered
  list of strategic questions on Partnerships page)
- All with mobile breakpoints (single column at 720px or 960px)

### Notes
- All new content uses the radiologist vs journalist example as canonical
  illustration of AI-type differentiation, per the editorial direction.
- No em-dashes anywhere in the new content. Voice is formal-direct,
  practitioner tone, without the words "révolution" or "disruption".
- Existing content (methodology section 03 a/b/c/d breakdown, manifesto
  three paragraphs, partnership audience cards) is untouched.
- Each new block reads independently. Visitors who skip the manifesto and
  jump to the cadre analytique still get the frame in 30 seconds.

---

## [0.2.8] · 2026-04-30

### Changed · Editorial pivot: from paywall to open access + dual action bridges

This release marks a significant editorial shift in how Le Dispatch·iA is
distributed and monetized. The two-tier model (free HTML edition + paid PDF
"executive edition" at $99/unit or annual subscription) is replaced by a
single integral edition, fully and freely accessible online, with two
contact-driven passerelles for organisations needing customisation or
operational support.

### Added · Dispatch enrichments

- **New ROLES section** added to all three published Dispatches (Banque
  suisse #001, Cadres France #002, Horlogerie premium #003). Each Dispatch
  now articulates **five professional archetypes** (cards with exposure
  score, headcount, narrative shift, and pivot suggestion). The section
  bridges the architectural-strategic level of the Dispatch with the
  individual-professional level addressed by the Pistes de réinvention on
  the country dashboards. Each card links back to the dashboard for the
  full 200-324 occupation map.
- **New ACTION CTA section** at the foot of each Dispatch, replacing the
  former paywall block. Two cards:
  - **Une dépêche dédiée à votre établissement** (custom Dispatch on the
    organisation's exact perimeter, ~12-15 page, calibrated on internal
    constraints, sourced like the public Dispatches)
  - **Du cadrage à l'architecture des workflows** (operational engagement,
    moving from diagnosis to implementation: workflow architecture,
    governance, training paths)
  Both cards link to `contact.html?type=custom&dispatch=00X` and
  `contact.html?type=ops&dispatch=00X` with parameter pre-filling.

### Changed · Le Dispatch·iA hub
- Title: "Rapports sectoriels stratégiques" → "Dépêches sectorielles
  stratégiques"
- Lede rewritten: "Une dépêche par mois en deux éditions" → "Une dépêche
  par mois en intégralité, librement accessible"
- Subscription CTA replaced by Dual CTA (custom Dispatch + operational
  engagement)
- Numbers updated: ~1500 mots → ~2500 mots, 12-18 pages → 12-15 pages

### Changed · Methodology
- Section "Le Dispatch·iA · format" rewritten:
  - "Deux éditions" → "Une dépêche intégrale"
  - Paragraph rewritten to describe the single complete version, the
    absence of paywall or hidden premium tier, and the two action bridges
    described at the foot of every Dispatch.

### Changed · Contact form
- Form options `dispatch-exec` (executive PDF) and `dispatch-sub`
  (subscription) replaced by `dispatch-custom` (custom Dispatch) and
  `dispatch-ops` (operational engagement), aligned with the new Dispatch
  CTA cards.

### Added · CSS components
- `.brief-roles-section`, `.brief-roles-grid`, `.brief-role-card` (with
  num, domain, name, stats, shift, pivot, link)
- `.brief-cta-actions`, `.brief-cta-grid`, `.brief-cta-card` (with tag,
  title, desc, arrow)
- Mobile responsive overrides at 960px

### Notes
- This pivot is consistent with the editorial commons positioning
  reinforced in v0.2.0 (Methodology disclosure, CC BY 4.0 datasets) and
  with the Partenariats page added in v0.2.2. The Dispatch becomes a
  loss leader for the consultative engagement model, rather than a
  standalone paid product.
- All 13 i18n key blocks (FR + EN, 3 Dispatches × 2 langues + hub) updated
  consistently. No orphaned keys, all new keys resolve correctly under
  Node test.
- The methodological caveats added in v0.2.7 (NBER w35110, Yale Budget
  Lab figures) are fully preserved.

---

## [0.2.7] · 2026-04-29

### Added · Methodological reinforcement: AI exposure scores instability

Integration of two major studies that strengthen the methodological backbone
of the cartography on the (in)stability of task-based AI exposure scores.

- **Yin, Vu, Persico · NBER w35110** (April 2026). Empirical demonstration
  that LLM-based self-assessed AI exposure measures are highly fragile.
  Three frontier models applying the same rubric on identical tasks produce
  a 3.6-fold divergence in mean exposure, with agreement as low as 57%.
  Difference-in-differences coefficients vary 2.4-fold across annotators.
  County-level estimates flip from significant negative to insignificant
  positive depending on the model. The paper formalizes this non-classical
  measurement error and warns against treating evolving LLMs as static
  instruments.
- **Gimbel, Kendall, Kulsakdinun · Yale Budget Lab** (February 19, 2026).
  Systematic comparison of 7 dominant AI exposure metrics (Eloundou OpenAI,
  Felten AIOE, Webb, Eisfeldt, Tomlinson Microsoft Copilot, etc.) across
  867 SOC 2018 occupations. Three key takeaways: metrics broadly agree;
  disagreement is about magnitude not whether an occupation is exposed;
  exposure indicates impact zones, not automation predictions. Canonical
  examples: variance 0.03 for plumbers (full consensus on low exposure)
  vs. 0.48 for computer programmers (major disagreement on magnitude).
  Open data XLSX downloadable.

### Changed · Methodology section reinforced

- **Bias block 06.2 "Limits of task-based exposure scores"** rewritten to
  cite both new studies with their precise figures (3.6-fold divergence,
  57% agreement, 2.4-fold DiD variance, variance 0.03 vs 0.48). The block
  now reads as the strongest methodological caveat in the cartography:
  exposure scores are technical capability indicators, not employment
  predictions, and must never be read from a single measure or a single
  annotator model.

### Datasets updated
- veille.json: 13 → 15 reports (+ NBER w35110, Yale Budget Lab)
- timeline-ia-emploi.json: 33 → 35 milestones
- economistes-ia.json: 16 → 17 (+ Yin/Vu/Persico as joint entry)
- economistes-ia-ch.json: 20 → 21 (same, as international anchor)
- indicateurs-ia-fr.json: 17 → 18 (+ "Instabilité des scores d'exposition")
- indicateurs-ia-ch.json: 12 → 13 (+ "Robustesse des prédictions IA appliquées au tissu suisse")

### Site totals
524 occupations (FR + CH) + 31 indicators + 35 milestones + 38 economists.
The methodological caveats now constitute one of the most rigorous critiques
publicly available on AI labor-market exposure scoring.

---

## [0.2.6] · 2026-04-29

### Added · Pre-publication polish pack

Six attractivity improvements applied to the homepage and footer before
official public launch.

- **Homepage `<title>` and meta description rewritten** for SEO. Old:
  "Cartographie indépendante des observatoires emploi & IA · CH/FR" (too long,
  insider jargon). New: "Comprendre l'impact des IA sur le travail · Suisse &
  France" (shorter, search-friendly, contains the keywords people actually
  type). Meta description now mentions concrete numbers (524 métiers, 14
  observatoires) and the editorial postulate (lecture factuelle plutôt
  qu'émotionnelle).
- **Three hero KPI stats refreshed** with April 2026 data:
  - **65%** of UK+US workers have used AI at work (Focaldata × FT Wave 1,
    April 2026), with the L-shaped distribution caveat
  - **24%** of large Swiss firms have introduced AI vs 9% for SMEs
    (DemoSCOPE / Angestellte Schweiz, April 2026), highlighting the Swiss
    asymmetry
  - **524** mapped occupations (200 ROME France + 324 NP 2010 Switzerland),
    promoting the open data dimension
- **Latest field reports section moved from bottom to top** of homepage
  (right after manifesto). Three most recent verified reports now appear
  immediately as clickable cards. The most powerful editorial asset of the
  site is now the most visible.
- **New "Latest dispatch" tease section** added between field reports and
  country teasers. Dark ink card with signal red accent bar, featuring The
  Dispatch·iA #003 (Premium watchmaking and AI governance). Two CTAs: read
  the dispatch + see all dispatches.
- **Third "Compare both" card** added to the country teasers grid. Layout
  expanded from 2 to 3 columns. The Comparer card uses a feature variant
  (paper-2 background, ink hover) to signal it as the project's unique value
  proposition. Mobile collapses to 1 column.
- **Footer entirely rewritten** as 4-column grid:
  1. Brand + tagline
  2. Explore links (Suisse, France, Comparer, Le Dispatch·iA)
  3. About links (Méthodologie, Veille, Partenariats, Contact)
  4. Meta column with **last update date** (29 avril 2026), open data license,
     version
  Plus a bottom row with copyright and "Designed and operated by Naully
  Nicolas" with link to naullynicolas.ch. Mobile collapses to single column.

### Changed
- `country-teasers` grid changed from 2 columns to 3 columns on desktop
- `footer` wrapper: removed redundant padding (now handled by `.foot-inner`
  and `.foot-bottom` to enable the new layered layout)

### Notes
- One Open Graph image (1200×630) and a favicon are still pending. These
  should ideally be designed by a graphic designer rather than auto-generated,
  given they are the first signal of quality when the link is shared on
  LinkedIn, WhatsApp, Slack.

---

## [0.2.5] · 2026-04-29

### Added · Reinvention pathways section

New editorial section "Pistes de réinvention" (Reinvention pathways) added
to both Swiss and France dashboard pages. For each country, five professional
archetypes with a plausible 3-5 year reinvention trajectory, presented as a
clickable accordion menu (drop-down) to avoid page overload.

**Five archetypes selected per country**, spanning a range of AI exposure
levels and economic domains:

1. **Bank advisor** (banking, high exposure) — pivot to wealth advisor with
   strong human relationship
2. **Social educator** (personal services, low exposure) — pivot to
   human-technology mediator in institutions
3. **Accountant** (business support, very high exposure) — pivot to expert
   reviewer & strategic SME partner
4. **Journalist** (communication, high exposure) — pivot to investigative
   journalist & epistemic guardian
5. **Software developer** (digital, very high exposure) — pivot to AI
   architect & systems orchestrator

**Each pathway articulates three elements**:
- **Future role**: what the person would do
- **Transferable skills**: what they already know that becomes valuable
- **Recommended training pathway**: calibrated on national systems

**Training pathways adapted by country**:
- **Switzerland**: CFC, ES, HES, EPF, ETHZ, CAS HES-SO, MAS, federal diplomas
  (Brevet fédéral, Diplôme fédéral), continuing education through professional
  associations (Veb.ch, SAQ, avastp, impressum, SGAICO), CFJM, MAZ
- **France**: DCG/DSCG/DEC for accounting, DEES/CAFERUIS/DEIS for social
  sector, Master 2/CGPC/AMF for banking, CPNEJ-recognized journalism schools,
  Polytechnique/Centrale/Mines/Télécom/INSA for engineering, CNAM, CPF, OPCO
  Atlas, OPCO Santé

**Each card cites supporting evidence**:
- DemoSCOPE April 2026 (24% large Swiss firms with AI tools)
- Coface OEM April 2026 (16.3% French jobs threatened 2-5 years)
- Indeed UK (-7% junior postings 2025)
- France Stratégie Métiers 2030

**Disclaimer**: explicit caveat that these are projections, not predictions.
Actual trajectories will depend on individual context, region/canton,
industry, and AI adoption pace within the company.

**CTA at the bottom** invites visitors to explore the full dashboard (200
ROME occupations FR, 324 NP 2010 occupations CH) or to see Le Dispatch·iA
sectoral reports.

### Changed
- New CSS components added: `.reinvent-section`, `.reinvent-list`,
  `.reinvent-item`, `.reinvent-trigger` (grid 60px/1fr/auto/auto),
  `.reinvent-content` (display:none by default), `.reinvent-future-role`
  (Fraunces italic 26px), `.reinvent-skills` (teal left border),
  `.reinvent-formation` (signal red left border), `.reinvent-cta-block`
  (dark background, paper text). Mobile breakpoint 720px hides exposure
  chips for compactness.
- New JavaScript handler in both pages for `.reinvent-trigger` clicks
  (toggles `.open` class on parent `.reinvent-item`).

---

## [0.2.4] · 2026-04-28

### Added · Major international research integration

Four new primary sources integrated to strengthen the methodological backbone
of the cartography:

- **Focaldata × Financial Times Workforce AI Tracker · Wave 1** (April 2026,
  n=4,119 UK+US). Monthly tracker. Key findings: 65% of workers used AI at
  least once, fewer than 1/5 daily, L-shaped adoption distribution. Aggregate
  productivity gain +3.5% (Tech +7.8%, Finance +5.1%). Training effect +37
  points daily usage but only 14% formally trained. UK managers pessimistic
  vs US optimistic on hiring expectations. ABC scenarios (Augmentation,
  Bifurcation, Crash) with Bifurcation as most likely near-term outcome.
- **Burn-Murdoch & O'Connor · FT** (26 February 2026). Methodological
  critique of seven task-based AI exposure scores. Yale Budget Lab finding
  cited: measures agree on low-exposure occupations but diverge sharply on
  the most exposed. Three factors typically missed: worker autonomy
  (Autor 2003), institutional regulation (radiology, therapy), second-order
  demand effects (Bessen).
- **Burn-Murdoch · FT** (25 April 2026). "What the AI 'jobpocalypse'
  narrative misses". Empirical demonstration via BLS historical data that
  productivity-employment relationship depends on demand elasticity, not
  AI's technical capability alone. Software and pro services: productivity
  ↑ + employment ↑. Manufacturing: productivity ↑ + employment ↓. Spreadsheets
  killed bookkeepers but created financial analysts. Bank tellers: smartphones
  killed them, not ATMs.
- **British Progress · Pedro Serôdio** (April 2026). UK labour market
  evidence synthesis. Conclusion: few signs of massive aggregate effects
  despite 54% UK SMEs using AI. Goldman Sachs and McKinsey predictions rest
  on theoretical full adoption. Anthropic Economic Index (Sep 2025, Jan 2026,
  March 2026): stable gap between predicted exposure and actual usage.

### Changed
- **Methodology page**: new bias block "Limits of task-based exposure scores"
  added to section 06 (recognized biases). Citing Yale Budget Lab,
  Burn-Murdoch/O'Connor, David Autor 2003, James Bessen.
- **Swiss dashboard**: new "International perspective" block after the three
  KPIs, contextualizing DemoSCOPE 2026 with Focaldata UK+US findings. Three
  new key facts: +37 pts training effect, 14% formally trained, +3.5%
  aggregate productivity gain.
- **Veille (Field Reports)**: 4 new reports at top of list. 13 reports total.
- **Timeline**: 4 new milestones. 33 events total.
- **Datasets**:
  - indicateurs-ia-fr.json: 15 → 17 indicators (added aggregate productivity
    and AI training gap)
  - indicateurs-ia-ch.json: 10 → 12 indicators (Swiss-adapted versions)
  - economistes-ia.json: 12 → 16 economists (added Autor, Bessen, Gimbel,
    Serôdio)
  - economistes-ia-ch.json: 18 → 20 (added Gimbel and Serôdio as
    international anchors)

### Notes
- All Focaldata and FT figures verified against the source PDFs and FT
  articles. The methodological critique (Burn-Murdoch/O'Connor + Yale Budget
  Lab) is now central to how the cartography frames its own exposure scores.
- The site now totals: 524 occupations (FR + CH) + 29 prospective indicators
  + 33 timeline milestones + 36 economists. Editorial commons keeps growing
  while methodological caveats become more rigorous.

---

## [0.2.2] · 2026-04-28

### Added
- **New page · Partenariats** (`partenariats.html`) targeting professional
  associations, sectoral federations, public institutions, and educational
  organizations who want tailored sectoral reports, memo series, conferences,
  workshops or territorial mappings. Includes a dedicated mailto-driven form
  with organization type and format selectors. All deliverables published
  under CC BY 4.0 like the rest of the editorial commons.
- **Three new nav entries**: Accueil (Home), Méthodologie (Methodology),
  and Partenariats (Partnerships). Total nav now 10 items.
- **Intermediate responsive breakpoint at 1100px** so the mobile menu kicks
  in before the 10-item nav becomes too crowded.

### Changed
- `nav-links` gap reduced from 28px to 22px and font-size from 14px to 13.5px
  to accommodate 10 items on desktop.
- Sitemap.xml updated to 14 URLs (was 12).

---

## [0.2.1] · 2026-04-28

### Added
- **Editorial disclosure section** on About page (block 02 in "Le qui"):
  three-paragraph statement explaining that the site is produced with AI
  assistance (Claude Opus 4.7) under factual verification against primary
  sources. Frames the disclosure as consistency with the methodological
  rigor required of indexed observatories.
- **Le Dispatch·iA #003 · Horlogerie premium et gouvernance IA** (3rd example
  dispatch in magazine format). Verified figures: -1.7% Swiss watch exports
  2025 (FH), +7% Richemont specialist watchmakers Q3 fiscal 2026 (Le Temps),
  +16.2%/year AI investment in luxury (Kearney 2026). Full Sources &
  traceability section with 3 primary URLs.
- **Swiss data integration · Angestellte Schweiz / DemoSCOPE study (April 2026)**.
  First nationally representative Swiss survey on AI/employment perception
  (n=1,028, three language regions, 23-30 March 2026). Integrated at 4 points:
  Swiss dashboard KPIs (17% / 24% / 22%), Veille (top of list), Timeline (29th
  milestone), economist references. AI cited as #1 individual cause of
  insecurity, formation continue rated most effective measure (M=3.27/4).
- **Static fallback logo link** on every page (`<a href="index.html">` or
  `../index.html`) inside the `<nav>` tag, ensuring the logo remains clickable
  even when JavaScript is disabled or delayed.
- **Methodology section 09 · Socle de données** (data foundation): full
  documentation of the 9 open datasets with descriptions and direct download
  links. Migrated from the Le Dispatch·iA hub to its proper home as a
  reference page for researchers and journalists.

### Changed
- **Top-of-page eyebrows removed** across all 10 affected pages
  (home, comparer, methodology, about, contact, suisse, france, veille,
  briefings, donnees). Pages now open directly with their main title without
  the small mono context line. Cleaner editorial entry into each page.
- **Comparer page main title** updated from "ce qui rapproche, ce qui sépare"
  to "deux modèles, une même question" (more direct and assertive).
- **Le Dispatch·iA hub data section**: replaced 9 dataset cards with a short
  CTA inviting readers to the Methodology page where the full data foundation
  is documented. Reinforces editorial architecture (commercial product page
  vs technical reference page).
- **Methodology page numbering bumped**: section 09 is now Socle de données,
  10 is Disclosure éditoriale, 11 is Contribuer.

### Fixed
- Various editorial em-dash residuals cleaned in dataset citations.

### Notes
- The "Presidential Daily Briefings" reference visible in earlier versions
  has been completely removed in favor of the Renaissance diplomatic
  dispatches metaphor.
- The transitions-ia.ch reference remains in the observatories cartography
  (assets/data/observatoires.json) as it is one of the 14 indexed
  observatories. No standalone link button to it on the About page.

---

## [0.2.0] · 2026-04-27

### Added
- **Le Dispatch·iA** product line (rebranded from Brief·iA) — sectoral strategic
  intelligence dispatches inspired by Renaissance diplomatic dispatches.
  Two editions: free HTML digest and paid executive PDF.
- **2 example dispatches** (#001 Swiss banks, #002 French executives) with
  magazine-style format, paywall, and Sources & traceability section.
- **Editorial disclosure** section (methodology #08) + per-dispatch micro-block
  acknowledging AI-assisted production with Claude Opus 4.7 (Research + Web Search)
  followed by manual fact-checking against primary sources.
- **9 open datasets** in `assets/data/` (CC BY 4.0):
  - `metiers-ia-fr.json` — 200 ROME occupations with AI exposure scoring
  - `metiers-ia-ch.json` — 324 NP 2010 Swiss occupations
  - `indicateurs-ia-fr.json` — 15 prospective indicators (FR)
  - `indicateurs-ia-ch.json` — 10 prospective indicators (CH)
  - `scenarios-ia-fr.json` & `scenarios-ia-ch.json` — 5 productivity scenarios each
  - `economistes-ia.json` & `economistes-ia-ch.json` — 12 + 18 referenced economists
  - `timeline-ia-emploi.json` — 28 milestones 2019-2026
- **`ai_type` field** on every source (generative/agentic/automation_broad/unspecified)
  to disambiguate which family of AI a study refers to.
- **Methodology section 03 · Distinguer les types d'IA** — explains discriminative,
  generative, agentic, and specialized scientific AI with affected occupations.
- **Methodology section 06 · Biais reconnus** — 8 acknowledged biases including
  the structural American bias (Stanford HAI, Felten-Brynjolfsson, Goldman 300M,
  MIT/Brookings/Pew domination).
- **Contact page** with mailto-driven form, URL params support
  (`?type=exec&dispatch=001`), and bidirectional links to Le Dispatch·iA.
- **Veille page** rebuilt with 8 verified report URLs (Stanford HAI, Coface/OEM,
  France Stratégie, APEC, Swiss AI Center, OFS, PwC, DARES/LaborIA).
- **Google Analytics 4** (`G-Q52TZ7QT84`) auto-injected on all 12 pages.
- **Canonical URL + Open Graph + Twitter Card** auto-injected per page.
- **`sitemap.xml` and `robots.txt`** auto-generated by `scripts/build.py`.
- **Responsive completion** : 4 breakpoints (480/720/960/touch), iOS zoom
  prevention, 44px min touch targets, horizontal scroll guards.
- **GitHub Actions workflow** for automatic deployment on every push to main.

### Changed
- Rebrand from `Brief·iA` to `Le Dispatch·iA` (FR) / `The Dispatch·iA` (EN)
  across nav, hub, examples, paywalls, mailto subjects.
- About page restructured with three sections: why · who · how to contribute.
  Bio condensed to single block with mention of *Guérill-IA* and *Darwinisme
  numérique*. Added LinkedIn and X to contact buttons.
- Veille reports now clickable cards opening primary sources in new tab,
  with `ai_type` badge in signal red mono.

### Fixed
- Nav rendered untranslated keys (`nav.suisse`, `nav.france`...) on contact page.
  Caused by local `t()` function shadowing the global one. Removed local function,
  routed all calls to `window.t()`.

### Removed
- Old `Brief·iA` branding completely purged from source and bundled output.

---

## [0.1.0] · 2026-04 (initial release)

### Added
- Bilingual FR/EN cartography with shared nav and footer via `components.js`
- Dashboard pages for Switzerland and France with KPIs + filterable cards
- Methodology page with 7 sections (criteria, calculation methods, taxonomies,
  triangulation, biases, frequency, contributing)
- Open data page with `observatoires.json` (14 entries) and download buttons
- Field Report (Veille) page with country filter
- Editorial design system: Fraunces + Instrument Sans + JetBrains Mono,
  paper/ink/signal red palette, no em-dashes, no emojis
- Standalone bundling pipeline (`build.py`) for `file://` and GitHub Pages
  compatibility

---

[0.2.0]: https://github.com/otakuch/observatoires-ia/releases/tag/v0.2.0
[0.1.0]: https://github.com/otakuch/observatoires-ia/releases/tag/v0.1.0
