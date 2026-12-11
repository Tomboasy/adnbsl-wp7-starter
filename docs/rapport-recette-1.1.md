# Rapport de recette — Starter 1.1.0

Date : 25 novembre 2026. Base : commit GitHub `4a09e72`, avec les ajustements
locaux de `theme.json` conservés. Travail réalisé dans la copie du chat ; le
répertoire source SSD et les sites clients ne sont pas modifiés.

## Résultats automatisés

| Contrôle | Résultat |
| --- | --- |
| WordPress | 7.0.4, PHP 8.4.13, installation indépendante |
| Intégration WordPress | 543 vérifications, aucune erreur |
| Sérialisation Gutenberg | 401 blocs dans les compositions, templates et template parts ; aucune erreur après correction |
| Interactions JS | 5 tests réussis : progression, RTL, reduced motion, clavier enfant, décimales |
| Schémas officiels 7.0 | Tous les JSON de thème, variations et blocs valides |
| Syntaxe | PHP et JavaScript valides |
| Diff Git | Pas d’erreur d’espacement |

La base de recette utilise SQLite Database Integration comme infrastructure
locale. Ce plugin n’est pas inclus dans le thème et n’est pas requis par lui.
Les sources, bases et comptes de test ne figurent pas dans l’archive livrée.

## Comparaison des mêmes titres à 847px

Le site public et un canevas natif `BlockEditorProvider` / `BlockList` ont été
alimentés avec le même contenu et les styles de Core et du thème. Les cinq titres
témoins donnent exactement les mêmes mesures de police, hauteur de ligne,
largeur et position horizontale dans les deux rendus.

| Élément | Police | Hauteur de ligne | Largeur | Position gauche |
| --- | --- | --- | --- | --- |
| Titre principal | 46.4689px | 50.1864px | 720px | 63.5px |
| Titre de section | 28.8247px | 33.1484px | 720px | 63.5px |
| Titre de colonne 1 | 18.9433px | 22.732px | 242.8125px | 33.875px |
| Titre de colonne 2 | 18.9433px | 22.732px | 242.8125px | 302.09375px |
| Titre de colonne 3 | 18.9433px | 22.732px | 242.8125px | 570.3125px |

Cette mesure valide les titres témoins et leurs colonnes ; elle ne constitue pas
une certification de toutes les compositions ou des espacements verticaux.

## Responsive et interactions observés

- À 375px : aucun débordement horizontal ; H1 de 38.8839px ; piste de slider
  335px, une carte de 335px ; menu mobile ouvert puis fermé par Échap avec
  retour du focus au bouton.
- À 768px : aucun débordement horizontal ; H1 de 45.1994px ; piste de 707px,
  deux cartes de 341.28125px séparées par leur espace.
- À 1440px : aucun débordement horizontal ; H1 d’environ 56px ; piste de
  1280px, cartes de 628px ; un clic Suivant décale la piste de 652px.
- Dialog : ouverture, focus sur Fermer, fermeture par Échap, retour du focus
  au déclencheur. Nom accessible « Informations » configurable.
- Accordéon Core : état développé et réponse visibles après activation.
- Carte : padding 24px et fond surface sur le frontend.
- Bouton contour : fond transparent sur le frontend.
- Page témoin sans balises script : compteur final 42.5 %, dialog visible en
  ligne, déclencheur et boutons de slider masqués, quatre diapositives présentes.

## Limites à conserver dans la recette du projet client

Le navigateur intégré ne charge pas l’URL `blob:` de l’iframe de l’éditeur complet
sur cet environnement. Un canevas Gutenberg natif séparé a permis les mesures
ci-dessus. La comparaison visuelle finale dans l’iframe normale du Post Editor
et du Site Editor reste à effectuer sur le WordPress cible, notamment pour les
variations de blocs et les espaces verticaux. Les rendus de carte et de bouton
contour ont été contrôlés sur le frontend, pas certifiés dans cette iframe.

Les trois variations globales passent la validation de schéma ; une recette
visuelle complète de chaque variation reste nécessaire. Les tests n’incluent pas
une campagne de lecteurs d’écran, un audit Lighthouse, ni l’envoi d’un formulaire
ou les combinaisons de plugins propres aux clients. Le RTL et reduced motion du
slider sont vérifiés par tests JavaScript, sans simulation navigateur de ces modes.

Le thème ne migre pas automatiquement un ancien accueil construit entièrement
dans le modèle. Consulter `docs/migration-1.1.md` avant une mise à jour de site.
Aucun déploiement ni push GitHub n’a été effectué.
