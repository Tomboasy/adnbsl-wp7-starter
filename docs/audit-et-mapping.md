# Audit du starter — 25 novembre 2026

## Sources et périmètre

Base GitHub `4a09e72`, avec les ajustements locaux de `theme.json` conservés :
contenu 45rem, largeur large 80rem, lecture 42rem, titres plus mesurés.
Le dossier SSD et les contenus des sites clients ne sont pas modifiés.
WordPress 7.0.4 est installé séparément pour la recette ; aucune API 7.x
n’est présumée à partir du seul nom du starter.

## Constats

- `editor.css` contraint tout le canevas et chaque bloc Contenu à 42rem,
  sans respecter les alignements natifs. Supprimer cette contrainte ; Core
  doit appliquer `contentSize`, `wideSize` et les marges racine.
- Les tailles fluides doivent être comparées à largeur de viewport identique.
  Une iframe plus petite est un autre viewport, pas une raison pour créer
  une deuxième échelle typographique propre à l’administration.
- Le schéma officiel 7.0 rejette `backgroundPosition`, `backgroundRepeat`,
  `settings.blocks.core/navigation.typography.fontSize` et le `:hover`
  directement dans la variation outline. Employer des propriétés reconnues.
- Le modèle `page-no-title` est déclaré sans fichier correspondant.
- L’accueil contient ses sections dans le modèle : le client qui édite sa
  page ne retrouve pas son contenu. Revenir à la hiérarchie native des pages
  et proposer une composition d’accueil dans le contenu de la page.
- Les sections répètent un padding horizontal fixe de 1.5rem alors que
  le thème définit un autre token de gouttière. Partager ce token.
- Des presets de spacing commencent par un chiffre ; normaliser `2-xl`.
- Le reset dessine un contour sur les images décoratives `alt=""` et
  redimensionne tous les SVG : retirer ces effets globaux indésirables.
- Trois scripts globaux sont chargés, dont deux n’apportent aucun comportement
  visuel par défaut. Garder seulement les interactions réellement utilisées.
- Sans JS, les animations cachent du contenu et les compteurs affichent zéro.
  Le HTML initial doit rester utile et visible.
- Le slider calcule sa progression à la largeur de la piste malgré deux cartes
  visibles sur ordinateur ; utiliser la position réelle des diapositives.

## Design system

Conserver la palette sémantique et les polices système, les trois variations,
45rem / 80rem, une lecture à 42rem et la gamme typographique locale. Le corps
reste à 1rem ; les grands titres restent fluides dans des bornes explicites.
Conserver les slugs existants sauf le spacing `2xl`, avec alias CSS pour
les contenus antérieurs. Les rayons et ombres restent des tokens WordPress.

## Mapping et contenu

| Besoin | Implémentation native |
| --- | --- |
| Fidélité de mise en page et de typographie | `theme.json`, CSS partagé, ajustements éditeur minimaux |
| Cartes, sections et introduction | Variations de blocs dans `styles/blocks/` |
| Accueil et page de présentation | Patterns de page proposés à la création, Core Blocks uniquement |
| Contenu protégé pour la livraison client | Pattern facultatif `templateLock: contentOnly` |
| Pages de lecture, sections et landing | Templates + bloc Contenu avec layout constrained |
| Navigation, accordéon et recherche | Blocs Core ; pas de doublon JavaScript |
| Fenêtre, carrousel, compteur | Blocs existants améliorés, assets conditionnels |
| Edition client | Réglages selon capacités natives ; administrateurs libres de configurer |

Aucune création automatique de page, aucun CPT, aucune taxonomie métier,
aucun plugin obligatoire, aucune réécriture des contenus existants.

## Recette

Valider JSON contre le schéma officiel, PHP et JS, puis le parsing et la
sérialisation de chaque pattern dans Gutenberg. Comparer les styles calculés
et le rendu de la page témoin dans l’éditeur et le frontend à largeur égale.
Vérifier mobile, tablette, desktop, navigation clavier, variations de couleurs,
mode sans JavaScript, reduced motion et interactions des blocs personnalisés.
Les résultats et limites constatés seront consignés dans le rapport de recette.
