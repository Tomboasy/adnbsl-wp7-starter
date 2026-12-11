# Recette du starter 1.2

## Contrôles reproductibles

Sur un WordPress de recette isolé, sans plugin enregistrant des CPT ou des
taxonomies métier, activer le thème puis lancer :

```sh
wp eval-file /chemin/du/theme/tests/integration.php --path=/chemin/wordpress
npm ci
npm run check
npm test
```

Le premier contrôle vérifie les templates déclarés, les blocs de toutes les
compositions et modèles, leurs rendus PHP, les assets et la valeur HTML des
compteurs. Il n’écrit aucun contenu. Le second vérifie la progression du slider,
le RTL, reduced motion, la préservation du clavier des éléments enfants et les
décimales du compteur. Les tests de design system contrôlent aussi six paires
de couleurs textuelles dans la palette par défaut et chacune des trois variations.
Ils ne remplacent pas l’audit des combinaisons utilisées dans un projet client.

Valider également tous les JSON du thème, des variations et des blocs contre les
schémas officiels WordPress 7.0 ; exécuter le lint PHP et le contrôle syntaxique JS.

## Sérialisation Gutenberg

Un parseur PHP ne garantit pas qu’un bloc passe la validation de la fonction
JavaScript `save()` de Gutenberg. Dans une page de recette séparée :

1. Charger les packages Core `wp-blocks`, `wp-block-library`, `wp-block-editor`.
2. Précharger `get_block_editor_server_block_settings()` avec
   `wp.blocks.unstable__bootstrapServerSideBlockDefinitions(...)`, comme le fait
   WordPress, puis appeler `wp.blockLibrary.registerCoreBlocks()`.
3. Charger les scripts d’édition des trois blocs du thème.
4. Charger `tests/gutenberg-validation.js` et appeler
   `adnbslValidateGutenberg(sources)` avec une liste `{name, content}` contenant
   toutes les compositions enregistrées, les templates et les template parts.

Ces API de préparation sont réservées à la recette et doivent être revérifiées
lors d’une montée de version WordPress. Aucune de ces étapes n’est nécessaire
pour l’utilisation normale du thème. Le script refuse une recette qui n’aurait
chargé aucun bloc.

## Comparaison visuelle

Créer une page de recette sans titre automatique. Insérer la composition de
référence et les sections réellement utilisées par le projet. Prévisualiser à
375px, 768px et 1440px ; tester une grande largeur supplémentaire si le design
client l’utilise. Comparer le même contenu, la même variation et la même largeur
de viewport dans Gutenberg et sur le frontend.

Vérifier les titres H1–H6, le texte courant, les liens, les listes, les tableaux,
les images, les cartes, les boutons, les groupes larges et pleine largeur, les
colonnes et les espaces verticaux. Tester les polices locales et les accents.
Ne pas comparer les positions verticales absolues d’une page complète à celles
d’un éditeur qui ajoute son titre et ses contrôles ; comparer les écarts entre
les éléments de contenu.

## Comportements

- Ouvrir/fermer le menu mobile au clavier, puis Échap et retour du focus.
- Ouvrir le dialog, naviguer au clavier, fermer par Échap et retrouver le bouton.
- Faire avancer/reculer le slider, avec une carte sur mobile et deux sur desktop.
- Utiliser les flèches dans la piste et dans un lien/champ enfant.
- Vérifier les compteurs avec décimales, reduced motion et sans JavaScript.
- Vérifier le contenu visible avec JavaScript désactivé ; un dialog devient un
  contenu en ligne, un slider reste une piste défilante.
- Tester un compte client et la composition protégée ; tester la version libre
  avec les permissions du concepteur.
- Appliquer les trois variations et tester les formulaires réellement installés.

Une recette sans plugin de formulaire ne vaut pas validation d’envoi d’un
formulaire. Les exemples de boutons et coordonnées doivent être remplacés avant
publication. Vérifier les logs PHP, la console et les services tiers retenus.

## Résultat de la reprise 1.2

Voir [le rapport du 10 décembre 2026](rapport-recette-1.2.md). L’iframe du Post
Editor et celle du Site Editor ont été testées avec un adaptateur HTTP local de
recette. Le moteur Core et les fichiers du thème restent ceux de l’installation
standard ; seule l’URL de son document HTML remplace le transport blob bloqué par
le navigateur de test. Cet adaptateur ne fait pas partie de l’archive installable.

Les prévisualisations de palettes sont limitées à leurs requêtes de recette :
aucun style global n’est enregistré en base pour ces comparaisons.
