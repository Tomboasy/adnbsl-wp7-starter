<?php
/**
 * Title: Référence — Typographie et composants
 * Slug: adnbsl-wp7-starter/style-guide
 * Categories: adnbsl-content
 * Description: À insérer dans une page de recette pour contrôler le design system dans l’éditeur et sur le site.
 * Viewport Width: 1440
 *
 * @package Adnbsl_Wp7_Starter
 */
defined( 'ABSPATH' ) || exit;
?>
<!-- wp:group {"align":"full","metadata":{"name":"Référence du design system"},"style":{"spacing":{"padding":{"top":"var:preset|spacing|xl","bottom":"var:preset|spacing|xl"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull" style="padding-top:var(--wp--preset--spacing--xl);padding-bottom:var(--wp--preset--spacing--xl)">
	<!-- wp:heading -->
	<h2 class="wp-block-heading"><?php esc_html_e( 'Typographie et composants', 'adnbsl-wp7-starter' ); ?></h2>
	<!-- /wp:heading -->
	<!-- wp:paragraph {"className":"is-style-lead"} -->
	<p class="is-style-lead"><?php esc_html_e( 'Une introduction lisible et des styles partagés entre l’éditeur et le site.', 'adnbsl-wp7-starter' ); ?></p>
	<!-- /wp:paragraph -->
	<!-- wp:paragraph -->
	<p><?php esc_html_e( 'Texte courant : vérifiez sa taille, sa hauteur de ligne et sa largeur de lecture.', 'adnbsl-wp7-starter' ); ?></p>
	<!-- /wp:paragraph -->
	<!-- wp:group {"align":"wide","className":"is-style-card","layout":{"type":"constrained"}} -->
	<div class="wp-block-group alignwide is-style-card">
		<!-- wp:heading {"level":3} -->
		<h3 class="wp-block-heading"><?php esc_html_e( 'Carte en largeur large', 'adnbsl-wp7-starter' ); ?></h3>
		<!-- /wp:heading -->
		<!-- wp:paragraph -->
		<p><?php esc_html_e( 'La couleur, le contour, le rayon et les espacements proviennent des styles du thème.', 'adnbsl-wp7-starter' ); ?></p>
		<!-- /wp:paragraph -->
	</div>
	<!-- /wp:group -->
	<!-- wp:quote -->
	<blockquote class="wp-block-quote"><!-- wp:paragraph -->
	<p><?php esc_html_e( 'Une citation pour vérifier le rythme de lecture.', 'adnbsl-wp7-starter' ); ?></p>
	<!-- /wp:paragraph --></blockquote>
	<!-- /wp:quote -->
	<!-- wp:list -->
	<ul class="wp-block-list"><!-- wp:list-item -->
	<li><?php esc_html_e( 'Premier point', 'adnbsl-wp7-starter' ); ?></li>
	<!-- /wp:list-item --><!-- wp:list-item -->
	<li><?php esc_html_e( 'Deuxième point', 'adnbsl-wp7-starter' ); ?></li>
	<!-- /wp:list-item --></ul>
	<!-- /wp:list -->
	<!-- wp:buttons -->
	<div class="wp-block-buttons">
		<!-- wp:button -->
		<div class="wp-block-button"><a class="wp-block-button__link wp-element-button"><?php esc_html_e( 'Principal', 'adnbsl-wp7-starter' ); ?></a></div>
		<!-- /wp:button -->
		<!-- wp:button {"className":"is-style-outline"} -->
		<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button"><?php esc_html_e( 'Contour', 'adnbsl-wp7-starter' ); ?></a></div>
		<!-- /wp:button -->
		<!-- wp:button {"className":"is-style-secondary"} -->
		<div class="wp-block-button is-style-secondary"><a class="wp-block-button__link wp-element-button"><?php esc_html_e( 'Secondaire', 'adnbsl-wp7-starter' ); ?></a></div>
		<!-- /wp:button -->
	</div>
	<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
