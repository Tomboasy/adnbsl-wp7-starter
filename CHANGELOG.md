# Changelog

## 1.2.0 — 2026-12-10

- Parité mesurée dans le Post Editor complet : 14 éléments à 375, 768 et 1440px ;
  mêmes dimensions, positions relatives et styles dans les trois palettes.
- Padding et épaisseur des bordures des boutons centralisés, y compris pour
  Contour et Secondaire en contraste renforcé.
- Le compteur hérite la taille et la graisse choisies dans les contrôles natifs ;
  sa valeur par défaut est définie dans theme.json.
- Prévisualisation du dialogue avec la même structure, la même typographie et
  les mêmes espacements que sa fenêtre publique.
- Héritage du verrouillage parent respecté par le dialogue.
- Classe site-main commune aux modèles et maintien du flex dans le Site Editor ;
  pied de page en bas du canevas sur un modèle court.
- Retrait du dequeue global de Dashicons, pour préserver les dépendances des plugins.
- Validation PHP/JS/JSON hors ligne via npm run check, schémas officiels inclus ;
  tests de contraste des rôles de texte et contrôle complet des registres métier.
- Parcours client testé : édition et enregistrement d’un texte dans la composition
  protégée, avec l’éditeur de code désactivé pour le rôle Éditeur.

## 1.1.0 — 2026-11-25

- Suppression de la contrainte de 42rem sur les wrappers du canevas Gutenberg.
- Conservation des ajustements locaux : largeurs 45rem / 80rem, lecture 42rem,
  gamme de titres modérée. Corps stabilisé à 1rem.
- Schéma theme.json 7.0 corrigé, gouttières partagées, spacing `2-xl` normalisé
  avec alias pour l’ancien token.
- Quatre compositions de page et une composition de référence ajoutées.
- Accueil éditable dans Pages ; retrait du modèle d’accueil à contenu figé.
- Modèles sans titre et campagne ajoutés, styles de blocs natifs ajoutés.
- Contrôles de verrouillage et d’édition de code adaptés aux capacités du rôle.
- Correction de la sérialisation du CTA scindé ; 401 blocs de compositions,
  templates et template parts validés par Gutenberg lors de la recette.
- Slider : progression d’une carte, RTL, respect du clavier enfant et du
  réglage reduced motion ; piste éditable proche du rendu public.
- Dialog : nom accessible configurable et contenu disponible sans JavaScript.
- Compteurs : HTML final lisible sans JavaScript, décimales conservées.
- Animations en amélioration progressive ; retrait du parallax et de deux scripts
  globaux sans effet visuel par défaut.
- Retrait du contour sur les images décoratives et du reset SVG global.
- Priorités de chargement des images rendues à Core.
- Guides client, développement, migration et recette ; tests d’intégration et JS.
