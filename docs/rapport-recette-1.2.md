# Rapport de recette — Starter 1.2.0

10 décembre 2026. Copie locale, branche `feat/editor-parity-client-starter`.
WordPress 7.0.4 et PHP 8.4.13. Aucun déploiement ou push GitHub ; le dossier SSD
et les sites clients ne sont pas modifiés.

## Ce qui a été corrigé

- Les boutons Principal, Contour et Secondaire utilisent les mêmes tokens de
  padding et d’épaisseur de bordure. Ils mesurent environ 48.39px de haut dans
  le thème de base et 50.39px en contraste renforcé, dans les deux rendus.
- Le compteur respecte la taille et la graisse du wrapper réglées par Core.
  Son défaut est dans `theme.json` ; son libellé conserve sa propre taille.
- Le dialogue partage ses classes, son contenu en flux, son padding et ses
  espacements entre la prévisualisation éditable et la fenêtre publique.
- Les modèles utilisent `.site-main` pour identifier la zone flexible dans
  le frontend et le Site Editor, où Core utilise des wrappers d’édition.
- La disposition flexible des modèles est préservée dans le Site Editor.
  Le pied de page du modèle court testé touche le bas du canevas : écart 0px.
- Le retrait global de Dashicons est supprimé afin de conserver les dépendances
  éventuellement demandées par des plugins.

## Comparaison Post Editor / frontend

Le même contenu a été affiché dans le Post Editor complet et dans la page
publique, avec la même largeur de viewport et la même palette. L’origine verticale
est le premier titre de contenu : l’interface et le champ Titre de WordPress ne
font pas partie de la page publiée.

14 éléments témoins : titre de section, introduction, texte courant, carte,
titre et texte de carte, citation, trois boutons, section de fond, titre et
texte de section, valeur du compteur réglée sur Introduction.

Les mesures comparent : largeur, hauteur, position horizontale, position verticale
relative, taille de police, hauteur de ligne, padding, couleur du fond, couleur
du texte et rayon de bordure.

| Scénario | Éléments identiques | Écart dimensionnel et de position |
| --- | ---: | ---: |
| Palette de base, 375px | 14/14 | 0px |
| Palette de base, 768px | 14/14 | 0px |
| Palette de base, 1440px | 14/14 | 0px |
| Light, 1440px | 14/14 | 0px |
| Dark, 1440px | 14/14 | 0px |
| High contrast, 1440px | 14/14 | 0px |

Soit 84 comparaisons d’éléments sur six scénarios. Les styles calculés comparés
coïncident aussi. Dans le dialogue ouvert, titre et deux paragraphes ont les
mêmes largeurs, typographies, paddings et distances verticales relatives que
dans sa prévisualisation d’édition à 1440px.

## Compte client

Un compte de recette avec le rôle natif Éditeur a modifié le H1 d’une page créée
à partir de la composition Accueil protégé, puis enregistré cette page dans
Gutenberg. Le message « Page updated » et le nouveau titre ont été vérifiés dans
la page publique. La transformation du titre était désactivée dans la barre
d’outils de contenu ; le menu Code editor était également désactivé.

Le verrouillage est une aide à l’édition, pas un mécanisme de sécurité. Les
possibilités natives de sortie ou de modification d’une composition restent
soumises au comportement de Core et aux capacités de l’utilisateur.

## Site Editor

Ouverture du modèle Page sans titre (sections), puis contrôle du header, de la
Navigation, du bloc Contenu et du footer, sans enregistrer de personnalisation.
À 1440px, les zones larges du header et du footer mesurent 1280px et le header
est positionné à 80px. Après correction, le wrapper est en flex, `.site-main`
grandit avec `flex: 1 0 auto`, et l’écart entre le bas du footer et le bas du
canevas vaut 0px sur le modèle court testé. Aucune erreur de console relevée
sur les écrans de recette contrôlés.

## Vérifications reproductibles

| Contrôle | Résultat |
| --- | --- |
| Intégration PHP dans WordPress isolé | 544 vérifications, aucune erreur |
| Validation Gutenberg des compositions et modèles | 401 blocs, aucune erreur |
| Schémas JSON officiels 7.0 | 11 fichiers valides |
| Syntaxe PHP | 45 fichiers valides |
| Syntaxe JavaScript | 11 fichiers valides |
| Tests JavaScript | 9 tests réussis |
| Contrastes de texte prédéfinis | 6 paires ≥ 4.5:1, dans la base et les 3 variations |

Les tests s’exécutent avec `npm ci`, `npm run check`, `npm test` et le script
`tests/integration.php` chargé par WP-CLI sur un WordPress de recette isolé.
Les schémas sont inclus pour les contrôles hors ligne. Aucun build n’est requis
pour utiliser le thème. `scripts/package-theme.py` génère l’archive installable
depuis la copie Git en excluant les environnements et dépendances de travail.

## Méthode et limites

Le navigateur de recette ne charge pas le document iframe en URL `blob:`.
Un adaptateur local sert par HTTP le même document de démarrage et les mêmes
assets que Core, puis le véritable éditeur y rend ses blocs. Aucun fichier Core
n’a été modifié. Cet adaptateur, la base SQLite et les comptes de test restent
dans `work/` et ne sont pas dans le thème livré.

Les palettes ont été prévisualisées par des filtres limités aux requêtes de
recette ; aucune palette n’a été enregistrée en base. Une commande qui aurait
désactivé les mises à jour automatiques a été rejetée avant exécution et cette
étape a été abandonnée ; les réglages de maintenance n’ont pas été modifiés.

Les mesures portent sur cette page témoin, ces largeurs, ces palettes et ce
modèle. Elles ne couvrent pas chaque combinaison de contenu, les plugins métier,
l’envoi de formulaires, tous les lecteurs d’écran ou tous les navigateurs.
La recette précédente des interactions reste pertinente ; les neuf tests
incluent les cinq tests d’interactions déjà présents. Aucun audit Lighthouse
complet n’est revendiqué. La migration de l’ancien accueil reste décrite dans
`docs/migration-1.1.md`.
