# Reprise de la recette — 10 décembre 2026

## Sources

Version de travail 1.1.0, rapport précédent et WordPress 7.0.4 local. Aucun site
client, fichier Core ou plugin tiers n’est modifié. Le navigateur intégré ne
charge toujours pas les URL blob de Gutenberg. Un adaptateur local de recette
sert le même document iframe Core par HTTP, sans changer le moteur de l’éditeur.
Cet adaptateur n’est pas inclus dans le thème.

## Constats observés avant modification

- Les styles Carte et Contour fonctionnent dans le véritable Post Editor.
- À 707px, le bouton principal mesure environ 48.39px, le bouton Contour 44px :
  la variation Core garde son padding par défaut au lieu du token du thème.
- La taille de police est proposée pour Statistique mais sa valeur impose
  toujours `3-xl`. Le réglage choisi sur le wrapper reste donc sans effet.
- Le dialogue d’édition utilise un encadré et des marges HTML par défaut qui
  diffèrent de celles de sa fenêtre publique. Partager sa structure et son CSS.
- Le module performance retire Dashicons même lorsqu’un plugin l’a demandé.
  Laisser WordPress et les plugins charger leurs dépendances.
- Les tests de non-création de CPT ne contrôlent que deux noms supposés : ce
  contrôle est trop faible. Contrôler tous les types et taxonomies non natifs sur une installation
  de recette isolée.

## Mapping retenu

- Conserver les variations JSON natives ; aucune couche de styles parallèle.
- Poser le padding de Contour et Secondaire à partir du style de bouton global.
- Hériter la taille de la valeur du compteur depuis son wrapper, avec son
  défaut dans `theme.json` afin que l’éditeur et le frontend utilisent Core.
- Utiliser les mêmes classes pour le contenu du dialogue et sa prévisualisation
  éditable ; conserver uniquement les exceptions nécessaires à l’édition.
- Améliorer la recette : Post Editor, styles globaux, compte client et mesures
  relatives des blocs à largeur égale, en plus des tests de syntaxe.

## Complément observé dans le Site Editor

Core applique `display: flow-root` au wrapper des modèles après le CSS partagé.
De plus, le groupe principal utilise un div pendant l’édition. Donner une classe
`site-main` au groupe dans les modèles, puis préserver le flex du wrapper
uniquement dans le Site Editor ; le frontend et l’éditeur ciblent la même zone.
