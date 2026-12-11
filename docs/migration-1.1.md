# Passer de 1.0 à 1.1

Effectuer la mise à jour sur une copie de recette et conserver une sauvegarde des
fichiers et de la base. Aucun script du thème ne modifie les pages, les styles
globaux ou les modèles enregistrés.

## Accueil

`templates/front-page.html` est retiré : les pages statiques utilisent maintenant
leur modèle de page et le bloc Contenu. Les nouveaux sites choisissent une
composition d’accueil dans Pages, puis cette page dans Réglages → Lecture.

Sur un site existant, l’ancien accueil peut n’avoir aucun contenu dans sa page,
car tout résidait dans le modèle. Préparer sa page d’accueil avant le remplacement,
en reprenant ses contenus autorisés. Le thème ne fait pas cette migration à votre
place. Si la page d’accueil reste « derniers articles », `home.html` est utilisé.

Si vous recopiez les fichiers par FTP au lieu de remplacer le dossier du thème,
retirer aussi l’ancien `templates/front-page.html` dans la copie de recette : un
fichier supprimé du dépôt peut sinon rester présent sur le serveur.

## Priorité des personnalisations WordPress

Les templates et les styles globaux enregistrés en base prennent priorité sur
les fichiers du thème. Une ancienne personnalisation peut donc conserver un écart
visuel après mise à jour. Examiner ces personnalisations dans Apparence → Éditeur,
les exporter et décider au cas par cas de conserver ou réinitialiser une version.
Ne pas supprimer globalement les personnalisations d’un site client.

## Contenus déjà insérés

Une composition est copiée lors de son insertion. Les corrections de padding,
de couleurs ou de verrouillage dans ses fichiers ne réécrivent pas les blocs
présents dans des pages existantes. Les ajuster explicitement dans le projet client.

La palette et les slugs typographiques restent stables. Le spacing `2xl` devient
`2-xl` ; un alias CSS couvre les anciennes références aux variables. Il ne recrée
pas une entrée de l’ancienne taille dans les menus de l’éditeur.

## Interactions

`main.js` et `navigation.js` ne sont plus chargés. Si un thème dérivé utilise
`.js` ou `.is-scrolled` pour son propre design, conserver son implémentation locale.
L’effet `parallax` n’est plus implémenté par le starter. Les trois apparitions
légères restent disponibles et le contenu reste visible sans JS.

Les blocs existants conservent leurs noms et leur sérialisation. Le dialog ajoute
un libellé accessible configurable. Le compteur affiche sa valeur finale dans le
HTML initial et le slider utilise les dimensions réelles des cartes.
