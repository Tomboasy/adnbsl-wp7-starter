( function () {
	'use strict';

	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var registerBlockType = wp.blocks.registerBlockType;
	var useBlockProps = wp.blockEditor.useBlockProps;
	var InnerBlocks = wp.blockEditor.InnerBlocks;
	var useInnerBlocksProps = wp.blockEditor.useInnerBlocksProps;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var TextControl = wp.components.TextControl;
	var __ = wp.i18n.__;

	registerBlockType( 'adnbsl/modal', {
		edit: function ( props ) {
			var triggerLabel = props.attributes.triggerLabel;
			var blockProps = useBlockProps( { className: 'c-modal c-modal-editor is-interactive' } );
			var contentProps = useInnerBlocksProps( { className: 'c-modal__content is-layout-flow' }, {
				template: [
					[ 'core/heading', { level: 2, placeholder: __( 'Titre', 'adnbsl-wp7-starter' ) } ],
					[ 'core/paragraph', { placeholder: __( 'Contenu de la fenêtre.', 'adnbsl-wp7-starter' ) } ],
				],
			} );

			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __( 'Fenêtre de dialogue', 'adnbsl-wp7-starter' ) },
						el( TextControl, {
							label: __( 'Nom accessible de la fenêtre', 'adnbsl-wp7-starter' ),
							value: props.attributes.dialogLabel,
							onChange: function ( value ) { props.setAttributes( { dialogLabel: value } ); },
						} ),
						el( TextControl, {
							label: __( 'Libellé du bouton', 'adnbsl-wp7-starter' ),
							value: triggerLabel,
							onChange: function ( value ) {
								props.setAttributes( { triggerLabel: value } );
							},
						} )
					)
				),
				el(
					'div',
					blockProps,
					el( 'span', { className: 'c-modal__trigger wp-element-button', 'aria-hidden': true }, triggerLabel || __( 'Ouvrir', 'adnbsl-wp7-starter' ) ),
					el( 'div', { className: 'c-modal__dialog c-modal-editor__dialog' },
						el( 'span', { className: 'c-modal__close', 'aria-hidden': true }, '\u00d7' ),
						el( 'div', contentProps )
					)
				)
			);
		},
		save: function () {
			return el( InnerBlocks.Content );
		},
	} );
}() );
