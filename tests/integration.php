<?php
/**
 * Régression à lancer sur un WordPress de recette avec ce thème actif :
 * wp eval-file /chemin/du/theme/tests/integration.php --path=/chemin/wordpress
 * Aucun contenu n’est créé, modifié ou supprimé.
 */
defined( 'ABSPATH' ) || exit;

$failures = array();
$checks   = 0;
$check    = static function ( $condition, string $message ) use ( &$failures, &$checks ): void {
	++$checks;
	if ( ! $condition ) {
		$failures[] = $message;
	}
};

$check( 'adnbsl-wp7-starter' === get_template(), 'Activer le starter avant la recette.' );
$theme = json_decode( file_get_contents( get_template_directory() . '/theme.json' ), true );
foreach ( $theme['customTemplates'] as $template ) {
	$check( is_readable( get_template_directory() . '/templates/' . $template['name'] . '.html' ), 'Template absent : ' . $template['name'] );
}

$registry = WP_Block_Type_Registry::get_instance();
$walk     = static function ( array $blocks, string $source ) use ( &$walk, $check, $registry ): void {
	foreach ( $blocks as $block ) {
		if ( null === $block['blockName'] ) {
			$check( '' === trim( $block['innerHTML'] ), 'HTML hors bloc : ' . $source );
			continue;
		}
		$check( $registry->is_registered( $block['blockName'] ), 'Bloc absent : ' . $block['blockName'] . ' dans ' . $source );
		$walk( $block['innerBlocks'], $source );
	}
};

foreach ( WP_Block_Patterns_Registry::get_instance()->get_all_registered() as $pattern ) {
	if ( ! str_starts_with( $pattern['name'], 'adnbsl-wp7-starter/' ) ) {
		continue;
	}
	$check( ! empty( $pattern['content'] ), 'Composition vide : ' . $pattern['name'] );
	$walk( parse_blocks( $pattern['content'] ), $pattern['name'] );
	$rendered = do_blocks( $pattern['content'] );
	if ( false !== ( $pattern['inserter'] ?? true ) ) {
		$check( '' !== trim( $rendered ), 'Rendu vide : ' . $pattern['name'] );
	}
}

foreach ( array( 'templates', 'parts' ) as $directory ) {
	foreach ( glob( get_template_directory() . '/' . $directory . '/*.html' ) as $file ) {
		$walk( parse_blocks( file_get_contents( $file ) ), basename( $file ) );
	}
}

foreach ( glob( get_template_directory() . '/blocks/*/block.json' ) as $file ) {
	$metadata = json_decode( file_get_contents( $file ), true );
	$check( 3 === $metadata['apiVersion'], 'Version API du bloc : ' . $file );
	foreach ( array( 'editorScript', 'editorStyle', 'style', 'viewScriptModule', 'render' ) as $key ) {
		if ( ! empty( $metadata[ $key ] ) && str_starts_with( $metadata[ $key ], 'file:' ) ) {
			$check( is_readable( dirname( $file ) . '/' . substr( $metadata[ $key ], 5 ) ), 'Asset absent : ' . $metadata[ $key ] );
		}
	}
}

$stats = render_block( array( 'blockName' => 'adnbsl/stats', 'attrs' => array( 'value' => 42.5, 'animate' => true ), 'innerBlocks' => array(), 'innerHTML' => '', 'innerContent' => array() ) );
$check( str_contains( $stats, '>42.5</span>' ), 'Le compteur doit fournir la valeur finale sans JS.' );

$previous_user = get_current_user_id();
wp_set_current_user( 0 );
$settings = adnbsl_editor_permissions( array() );
$check( ! $settings['canLockBlocks'] && ! $settings['codeEditingEnabled'], 'Les outils de structure doivent suivre les capacités.' );
wp_set_current_user( $previous_user );

$check( ! get_post_types( array( '_builtin' => false ) ), 'Recette isolée : aucun type de contenu personnalisé ne doit être enregistré.' );
$check( ! get_taxonomies( array( '_builtin' => false ) ), 'Recette isolée : aucune taxonomie personnalisée ne doit être enregistrée.' );

echo wp_json_encode( array( 'checks' => $checks, 'failures' => $failures ), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE ) . "\n";
if ( $failures ) {
	exit( 1 );
}
