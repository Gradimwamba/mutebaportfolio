# Portfolio — Gradi Mwamba

Portfolio professionnel statique de **Gradi Mwamba**, IT Engineer, Full Stack Web Developer, Cybersecurity Enthusiast et Digital Operations Specialist. Le contenu est exclusivement issu du CV fourni dans le dossier du projet.

## Objectifs

- Présenter un profil IT transversal, sobre et crédible.
- Fournir une expérience responsive, accessible et rapide sans framework ni bibliothèque.
- Ne publier aucun projet, chiffre, visuel publicitaire ou expérience non documenté.

## Démarrage

Le site ne requiert aucune installation : ouvrir `index.html` dans un navigateur, ou le servir depuis un serveur statique local. Le CV et la photo placés à la racine doivent rester présents pour que le téléchargement et les visuels fonctionnent.

## Architecture

```
.
├── index.html                 # Structure sémantique et contenu
├── README.md
├── assets/                    # Réservé aux futurs médias, icônes et polices locales
├── css/
│   ├── variables.css           # Tokens visuels
│   ├── base.css                # Fondations
│   ├── layout.css              # Grilles et sections
│   ├── components.css          # Composants
│   ├── animations.css          # Mouvements courts
│   └── responsive.css          # Adaptation mobile
└── js/
    ├── app.js                 # Initialisation
    ├── navigation.js           # Menu mobile
    ├── animation.js            # Apparitions au défilement
    ├── counter.js              # Compteurs factuels
    ├── theme.js                # Point d’extension thème
    └── filter.js               # Validation du formulaire
```

## Responsive, animations et performance

La mise en page adopte une grille fluide puis une colonne sur mobile. Les animations CSS et JavaScript durent au plus 500 ms pour le compteur et 240 ms pour les interactions visuelles ; elles sont désactivées si `prefers-reduced-motion` est demandé. Les images hors hero utilisent `loading="lazy"` et aucun script externe n’est chargé.

## SEO et accessibilité

Le document utilise un titre et une description uniques, une structure sémantique (`header`, `main`, `section`, `footer`), un lien d’évitement, des libellés de formulaire, des alternatives textuelles et des états ARIA pour le menu mobile.

## Personnalisation

- Modifier les couleurs dans `css/variables.css`.
- Remplacer la photo en gardant le même nom de fichier, ou mettre à jour ses références dans `index.html`.
- Ajouter une expérience dans la timeline de `index.html` seulement à partir d’une source vérifiée.
- Pour ajouter un projet réel, remplacer une carte « en cours » par : contexte, rôle, technologies réellement utilisées, résultat et capture optimisée.

## Déploiement

### GitHub Pages

Créer un dépôt, y envoyer ces fichiers, puis choisir **Settings → Pages → Deploy from a branch** et sélectionner `main` / `/ (root)`.

### Netlify

Importer le dépôt ou déposer le dossier du projet. Aucun réglage de build n’est nécessaire ; le dossier de publication est la racine.

### Vercel

Importer le dépôt et choisir un déploiement statique sans commande de build. La racine contient directement `index.html`.

## Maintenance et roadmap

Avant chaque ajout, vérifier qu’il est documenté par le CV ou une réalisation publiable. Priorités : ajouter des projets réels, créations IA autorisées à la publication, articles techniques et notes de veille.

## Conventions et versioning

Utiliser des noms explicites, HTML sémantique, CSS par responsabilité et modules JavaScript courts. Le versioning recommandé suit Semantic Versioning (`MAJOR.MINOR.PATCH`).

## Licence

Tous droits réservés à Gradi Mwamba. Ne pas réutiliser la photo, le CV ou les contenus sans autorisation.
