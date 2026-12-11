<?php
/**
 * Title: Page — Contact
 * Slug: adnbsl-wp7-starter/page-contact
 * Categories: adnbsl-pages
 * Description: Coordonnées et FAQ, sans formulaire factice. Choisir le modèle Page sans titre.
 * Block Types: core/post-content
 * Post Types: page
 * Viewport Width: 1440
 *
 * @package Adnbsl_Wp7_Starter
 */
defined( 'ABSPATH' ) || exit;
?>
<!-- wp:group {"align":"full","metadata":{"name":"Introduction contact"},"style":{"spacing":{"padding":{"top":"var:preset|spacing|xl","bottom":"var:preset|spacing|md"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull" style="padding-top:var(--wp--preset--spacing--xl);padding-bottom:var(--wp--preset--spacing--md)">
	<!-- wp:heading {"level":1,"textAlign":"center"} -->
	<h1 class="wp-block-heading has-text-align-center"><?php esc_html_e( 'Parlons de votre projet', 'adnbsl-wp7-starter' ); ?></h1>
	<!-- /wp:heading -->
	<!-- wp:paragraph {"align":"center","className":"is-style-lead"} -->
	<p class="has-text-align-center is-style-lead"><?php esc_html_e( 'Présentez votre besoin et la meilleure façon de vous joindre.', 'adnbsl-wp7-starter' ); ?></p>
	<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
<?php
require __DIR__ . '/contact.php';
require __DIR__ . '/faq.php';
