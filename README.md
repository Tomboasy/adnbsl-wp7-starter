# ADNB SL WP7 Starter

Thème de départ WordPress natif pour des sites clients sur mesure. Blocs Core,
Site Editor, compositions et `theme.json` : le contenu des pages reste dans
**Pages**, l’identité visuelle dans le thème. Aucun constructeur de pages,
aucun CPT, aucune taxonomie métier, aucune dépendance frontend externe.

Version **1.2.0**. [Changements et recette 1.2](docs/rapport-recette-1.2.md). WordPress 7.0 minimum, PHP 8.1 minimum. Recette exécutée sur
WordPress 7.0.4 / PHP 8.4.13. Aucun build npm ni plugin n’est nécessaire pour
installer ou utiliser le thème. Les outils de développement sont facultatifs.

## Démarrage en cinq minutes

1. Installer le dossier `adnbsl-wp7-starter` dans `wp-content/themes/`, ou
   téléverser le ZIP dans Apparence → Thèmes. Activer le thème.
2. Créer une page **Accueil**. Choisir le modèle **Page sans titre (sections)**.
3. Dans les compositions du thème, choisir **Page — Accueil** ou
   **Page — Accueil protégé (contenu seulement)**. WordPress peut aussi proposer
   ces compositions à la création d’une page.
4. Remplacer les textes et les images, puis renseigner les liens des boutons.
5. Dans Réglages → Lecture, choisir cette page comme **page d’accueil statique**.
6. Dans Apparence → Éditeur, personnaliser l’en-tête, le pied de page, les styles
   et les blocs Navigation. Choisir les menus dans ces blocs.

Aucune page, menu, option ou donnée n’est créée automatiquement à l’activation.
Si l’affichage de l’accueil reste « derniers articles », `home.html` présente
le journal. Il n’y a plus d’accueil de démonstration caché dans un modèle.

## Éditeur et site public

`theme.json` définit les mêmes polices, couleurs, espacements et largeurs pour
les deux rendus. Les feuilles de base, utilitaires et composants sont également
chargées dans le canevas via `add_editor_style()`. `editor.css` ne contient que
les exceptions propres à l’édition ; il n’impose aucune largeur au canevas.

- Largeur de contenu : **45rem** ; grande largeur : **80rem** ; lecture : **42rem**.
- Corps : **1rem**, stable. Titres : gamme fluide bornée entre 320px et 1440px.
- Gouttière : un seul token `settings.custom.container.padding`.
- Boutons : padding et épaisseur de bordure partagés, y compris en contraste renforcé.
- Modèles : `.site-main` désigne la même zone flexible dans le Site Editor et sur le site.
- Alignements normal / large / pleine largeur et centrage : gérés par Core.
- Images décoratives : aucun contour de diagnostic sur le site public.

Une iframe de 850px et un site de 1440px sont deux viewports différents : les
valeurs fluides et les retours à la ligne peuvent donc varier. Comparer à largeur
égale, avec la même variation de style et le même contenu. Le titre de la page
et les interfaces d’édition peuvent ajouter des zones qui ne font pas partie du
contenu publié. Voir le [protocole de recette](docs/recette.md).

## Modèles et compositions

| Choix | Usage |
| --- | --- |
| Page (défaut) | Titre, image mise en avant facultative et contenu de lecture |
| Page sans titre (sections) | Page composée de sections, avec son propre H1 |
| Page pleine largeur | Contenu sans titre automatique ; paragraphes toujours contraints |
| Page campagne (en-tête minimal) | Navigation et pied de page simplifiés |
| Article / journal / archives / recherche / 404 | Modèles natifs et Query Loop |

Les deux modèles sans titre et pleine largeur ont aujourd’hui la même structure.
Leurs noms sont conservés pour les usages et les pages existantes.

27 compositions sont fournies, dont quatre pages complètes : accueil,
présentation, contact et accueil protégé. Les compositions de services et projets
sont des assemblages visuels de blocs, sans modèle de données métier.
**Référence — Typographie et composants** sert de page témoin lors d’un projet.
Les compositions `hidden-*` servent uniquement aux modèles.

Chaque insertion crée du contenu indépendant. Changer un fichier de composition
ne réécrit jamais les pages déjà enregistrées. Utiliser une composition
synchronisée WordPress si un contenu doit vraiment être partagé.

## Édition pour les clients

La composition d’accueil protégée utilise `templateLock: contentOnly` : textes,
images et liens peuvent être édités en préservant la structure. Les autres
compositions restent libres pour construire un nouveau design.

Les utilisateurs ayant `edit_theme_options` conservent les contrôles de
verrouillage et l’éditeur de code. Les autres utilisateurs travaillent avec les
contrôles de contenu. Le filtre `adnbsl_can_design` permet d’adapter ce choix aux
rôles d’un projet. Ce réglage facilite l’édition ; ce n’est pas une protection de
sécurité ou une interdiction serveur de modifier du HTML.

[Guide client](docs/guide-client.md) · [Créer un projet client](docs/demarrer-un-client.md)

## Design system

| Élément | Source |
| --- | --- |
| Couleurs | `settings.color.palette` : primary, secondary, accent, foreground, background, surface, muted, border, success, warning, error |
| Typographie | `settings.typography` : xs, sm, base, md, lg, xl, 2-xl, 3-xl, display |
| Espacements | `settings.spacing.spacingSizes` : xs, sm, md, lg, xl, 2-xl, section |
| Largeurs et gouttière | `settings.layout` et `settings.custom` |
| Rayons, ombres | Presets natifs border-radius et shadow |
| Variations globales | `styles/light.json`, `dark.json`, `high-contrast.json` |
| Styles de blocs | `styles/blocks/` : Carte, Section douce, Introduction, Secondaire |

Polices système par défaut ; polices locales possibles dans `assets/fonts/`.
Pas de requête Google Fonts. Les couleurs et tailles arbitraires sont limitées,
les blocs Core restent disponibles. Pas de liste blanche susceptible de masquer
les blocs d’un plugin de formulaires ou d’un autre outil client.

Les styles de blocs sont des fichiers JSON natifs découverts par WordPress ;
ils restent modifiables dans le Site Editor. Changer les tokens avant d’ajouter
une règle CSS. Un alias CSS conserve l’ancien spacing `--wp--preset--spacing--2xl`
pour les contenus enregistrés avant la normalisation vers `2-xl`.

## Architecture

- `functions.php` charge les modules de `inc/`.
- `theme.json` : design system et réglages disponibles dans l’éditeur.
- `templates/`, `parts/` : mise en page et zones globales, en blocs.
- `patterns/` : compositions de blocs insérables et pages de départ.
- `styles/` : variations globales et styles de blocs.
- `assets/css/` : base partagée, utilitaires, composants, animations et exceptions éditeur.
- `blocks/` : trois blocs spécifiques avec `block.json`, rendu PHP et scripts conditionnels.
- `tests/` : contrôles d’intégration et de sérialisation Gutenberg.
- `docs/` : audit, guide de développement, guide client et recette.

Conventions : `.site-*`, `.c-*`, `.u-*`, `.is-*`. Pas de framework CSS parallèle.
Les contraintes et la procédure de travail sont dans [AGENTS.md](AGENTS.md).

## Interactions et performance

| Bloc | Comportement |
| --- | --- |
| `adnbsl/modal` | Dialog natif, nom accessible configurable, Échap, retour du focus ; contenu en ligne sans JS |
| `adnbsl/slider` | Scroll-snap, une carte sur mobile et deux sur ordinateur, boutons et flèches clavier, reduced motion |
| `adnbsl/stats` | Valeur finale disponible dans le HTML ; taille et graisse natives, animation facultative, décimales conservées |
| Accordéon | `core/accordion`, sans doublon personnalisé |

Les blocs spécifiques chargent leurs assets via `block.json`. Aucun React de
thème sur le frontend. Les contrôles d’édition utilisent les packages Gutenberg
fournis par WordPress et ne nécessitent pas de compilation.

Un seul petit script global, différé, sert aux apparitions facultatives :

```html
<div data-animate="fade-up" data-delay="150" data-duration="400">…</div>
```

Types : `fade-up`, `fade-in`, `scale`. Le contenu reste visible sans JavaScript,
le mode reduced motion désactive les effets. L’ancien attribut `parallax` reste
sans effet : une animation complexe appartient à un projet client justifié.
Les scripts globaux sans effet visuel (`main.js`, `navigation.js`) ont été retirés.
La navigation mobile reste celle de Core. Core gère aussi le lazy-loading et la
priorité des images, sans promotion forcée de toutes les images mises en avant.

Les dossiers Marquee et Timeline documentent des pistes ; ils n’enregistrent pas
de blocs incomplets. GSAP n’est pas une dépendance du starter.

## Mise à jour et validation

Consulter [les notes de migration](docs/migration-1.1.md) avant de remplacer un
thème déjà installé. Les styles et modèles enregistrés en base dans WordPress
prennent priorité sur les fichiers ; la mise à jour ne les efface pas.

Tests sur un site de recette avec le thème actif :

```sh
wp eval-file /chemin/du/theme/tests/integration.php --path=/chemin/wordpress
npm ci
npm run check
npm test
```

Le script PHP ne crée et ne modifie aucun contenu. Exécuter la recette sur un
WordPress isolé sans plugin métier : tout CPT ou taxonomie non natif est signalé.
Les outils npm sont facultatifs et ne produisent aucun bundle frontend. Les
schémas officiels inclus permettent à `npm run check` de fonctionner hors ligne
après installation des dépendances de développement. Le contrôle Gutenberg doit
être exécuté dans une page de recette ayant enregistré les blocs Core et leurs
métadonnées serveur ; voir `tests/gutenberg-validation.js` et `docs/recette.md`.
Le thème reste utilisable sans ces outils.

Les plugins de formulaires, SEO, commerce ou cache sont facultatifs. Leurs hooks
restent disponibles ; chaque combinaison de plugins doit être testée dans le
projet client. Le starter n’invente pas de formulaire qui enverrait un message.

Licence : GPL-2.0-or-later.

La recette 1.2 compare 14 éléments témoins dans le Post Editor complet et sur le
site à trois largeurs, puis dans les trois variations de style. Le rapport détaille
le transport HTTP de recette de l’iframe, le contrôle du Site Editor et les limites.

Pour générer une archive installable depuis la copie Git :

```sh
python3 scripts/package-theme.py
```

L’archive est créée dans `outputs/`. Les environnements locaux de recette,
les dépendances npm et les données de test sont exclus.
