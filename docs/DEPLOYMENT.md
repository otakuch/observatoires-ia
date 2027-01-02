# Guide de déploiement

## Production : `https://observatoire.naullynicolas.ch`

Le site est hébergé chez Infomaniak. Le workflow GitHub Actions « Publier le site »
(`.github/workflows/publier.yml`) contrôle la branche `main`, puis l'envoie en FTP chiffré.

| Étape | Script | Arrête tout si |
|---|---|---|
| Données reliées aux pages | `tools/sync_data.py --check` | un chiffre affiché diffère des données |
| Données de Trajectoires | `tools/verifier_trajectoires.mjs` | libellé inconnu, valeur hors échelle |
| Dossier du site | `tools/preparer_publication.py` | JSON illisible, lien interne cassé |
| Envoi | `tools/envoyer_site.py` | certificat refusé, mauvais dossier, fichier reçu incomplet |
| Site en ligne | cinq fichiers relus | contenu différent de celui envoyé |

Les fichiers de travail (`src/`, `docs/`, `tools/`…) ne partent jamais en ligne, et les fichiers
cachés du serveur, `.htaccess` compris, ne sont pas touchés.

## Réglages à faire une fois

1. **Infomaniak**, Manager, hébergement, FTP / SSH, Ajouter : créer un compte **FTP** (pas FTP + SSH)
   limité au dossier du site, `/observatoire.naullynicolas.ch`.
2. **GitHub**, Settings, Secrets and variables, Actions, onglet Secrets : créer `FTP_HOTE` (le nom du
   serveur seul, sans `ftp://`), `FTP_UTILISATEUR` et `FTP_MOT_DE_PASSE`.
3. Variable facultative `FTP_DOSSIER` (onglet Variables), si le compte n'arrive pas directement dans le
   dossier du site. Par défaut : `/`.

## Publier

Onglet **Actions**, « Publier le site », **Run workflow**, branche `main` :

- `simulation` se connecte, vérifie le dossier distant et n'envoie rien. À faire en premier.
- `publication` envoie le site.
- La case « Supprimer du serveur les anciens fichiers de travail » n'agit qu'avec `publication`.

Quand une publication manuelle a réussi, créer la variable `PUBLICATION_AUTO` avec la valeur `oui` :
chaque modification de `main` part alors en ligne toute seule. Supprimer la variable l'arrête.

## Revenir en arrière

Annuler la modification sur `main` (bouton Revert de la pull request), puis publier de nouveau.

## Google Analytics

Le tag GA4 `G-Q52TZ7QT84` est injecté automatiquement dans le `<head>` de
chaque page par `scripts/build.py`. Pour vérifier que le tracking fonctionne :

1. Ouvrir [analytics.google.com](https://analytics.google.com) → propriété
   correspondante
2. Reports → Realtime
3. Visiter [observatoire.naullynicolas.ch](https://observatoire.naullynicolas.ch)
   dans un navigateur (sans bloqueur de publicité)
4. La visite doit apparaître dans les 30 secondes

## Search Console

Après le premier déploiement réussi :

1. Ajouter la propriété `https://observatoire.naullynicolas.ch` dans
   [Google Search Console](https://search.google.com/search-console)
2. Vérifier la propriété (méthode : balise HTML, déjà préparée pour DNS)
3. Soumettre le sitemap : `https://observatoire.naullynicolas.ch/sitemap.xml`

## Troubleshooting

### La publication échoue

Le site en ligne garde alors ses fichiers précédents, sauf ceux déjà remplacés avant l'arrêt : relancer
« Publier le site ». Le message de l'étape en erreur nomme le réglage, le fichier ou le lien en cause.

### Une page affiche les clés i18n brutes

Bug connu antérieur à v0.2.0. Corrigé dans `scripts/build.py` et
`src/contact.html`. Si vous le voyez réapparaître :

1. Vérifier que la page concernée n'a pas une fonction `t()` locale qui
   ombrage la fonction globale de `components.js`
2. Toutes les pages doivent utiliser `window.t()` plutôt que `t()`

### GA ne tracker pas

- Vérifier que le tag est présent dans le HTML servi : `view-source:` dans Chrome
- Désactiver les bloqueurs (uBlock, Ghostery) le temps du test
- Vérifier le mode debug dans GA4 : Reports → Realtime → Debug View
