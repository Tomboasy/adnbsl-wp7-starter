# Démarrer un projet client

## 1. Cadrer

Conserver une copie du starter indépendante du site client. Lire `AGENTS.md`,
auditer les références et établir le design system avant de composer les pages.
Renommer le thème dans `style.css`, mettre à jour les URI et le domaine de
traduction si le projet change de slug. Les identifiants de blocs `adnbsl/*` et de
compositions doivent rester cohérents : une modification de namespace exige une
migration des contenus déjà enregistrés.

## 2. Définir la charte

Modifier `theme.json` : palette sémantique, familles locales, tailles de titres,
largeurs et espacements. Conserver des slugs stables. Ne pas commencer un slug
par un chiffre collé à des lettres : `2-xl`, pas `2xl`. Mettre à jour à la fois
`settings.layout` et les tokens `settings.custom.layout` s’ils changent.

Installer les polices locales avec les déclarations `fontFace` natives de
WordPress. Éviter les téléchargements distants. Garder un choix de tailles et de
couleurs limité et compréhensible ; adapter leurs noms au vocabulaire du client.

## 3. Construire avec les blocs

Commencer par les éléments Core et les compositions. Les templates contiennent
le squelette et un bloc Contenu ; les textes de page appartiennent à la page.
Ne pas stocker tout le contenu d’accueil dans `front-page.html`.

Pour une nouvelle composition, ajouter un PHP dans `patterns/` avec les en-têtes
Title / Slug / Categories et une sortie de blocs sérialisés valides. Ajouter
`Block Types: core/post-content` et `Post Types: page` pour une page de départ.
Ajouter des noms de sections dans `metadata.name` pour aider la Vue en liste.
Éviter un H1 dans une section destinée à être répétée au milieu d’une page.

Une nouvelle variation de bloc va dans `styles/blocks/` : `version: 3`, `slug`,
`title`, `blockTypes` et `styles`. WordPress la propose dans les deux éditeurs et
génère le CSS correspondant. Utiliser les presets plutôt que des valeurs recopiées.

## 4. Préparer l’édition client

Construire librement le design, puis définir les zones de contenu qui doivent
préserver leur structure avec `templateLock: contentOnly`. La composition
**Accueil protégé** en fournit un exemple facultatif. Une composition insérée
avant cette évolution ne reçoit pas automatiquement ce verrouillage.

Utiliser les rôles WordPress adaptés. `adnbsl_can_design` est une aide aux
contrôles de verrouillage et de code, pas une gestion des autorisations serveur.
Exemple, dans un module du thème client :

```php
add_filter( 'adnbsl_can_design', function ( $can_design ) {
    return $can_design || current_user_can( 'manage_options' );
} );
```

Ne pas filtrer aveuglément la liste des blocs autorisés : les plugins choisis
pour le projet peuvent ajouter des blocs utiles. Les CPT et taxonomies métier
relèvent d’une décision propre au client, idéalement dans un plugin de projet.

## 5. Livrer

Créer une page de recette avec la composition **Référence — Typographie et
composants**. Comparer le même contenu, la même variation et la même largeur dans
l’éditeur et sur le site. Tester aussi un compte client, pas seulement admin.

Contrôler les liens des boutons, les médias, les formulaires réels, les menus,
les mentions et les éventuels services connectés. Choisir explicitement la page
d’accueil et la page des articles dans Réglages → Lecture. Fournir le guide client.

Les personnalisations enregistrées dans le Site Editor peuvent être exportées
pour le thème client. Éviter de laisser la seule version de référence du design
dans la base d’un site de développement.
