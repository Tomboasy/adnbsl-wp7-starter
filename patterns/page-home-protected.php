<?php
/**
 * Title: Page — Accueil protégé (contenu seulement)
 * Slug: adnbsl-wp7-starter/page-home-protected
 * Categories: adnbsl-pages
 * Description: Même accueil avec une structure protégée. Textes, liens et images restent éditables. Modèle Page sans titre.
 * Block Types: core/post-content
 * Post Types: page
 * Viewport Width: 1440
 *
 * @package Adnbsl_Wp7_Starter
 */
defined( 'ABSPATH' ) || exit;
?>
<!-- wp:group {"align":"full","templateLock":"contentOnly","metadata":{"name":"Accueil — modifier les contenus"},"layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull">
<?php
require __DIR__ . '/hero-centered.php';
require __DIR__ . '/feature-grid.php';
require __DIR__ . '/cta-centered.php';
?>
</div>
<!-- /wp:group -->
