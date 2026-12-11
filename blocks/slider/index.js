( function () {
	'use strict';

	var el = wp.element.createElement;
	var registerBlockType = wp.blocks.registerBlockType;
	var useBlockProps = wp.blockEditor.useBlockProps;
	var InnerBlocks = wp.blockEditor.InnerBlocks;
	var useInnerBlocksProps = wp.blockEditor.useInnerBlocksProps;
	var __ = wp.i18n.__;

	registerBlockType( 'adnbsl/slider', {
		edit: function () {
			var blockProps = useBlockProps( { className: 'c-slider c-slider-editor' } );
			var innerProps = useInnerBlocksProps( { className: 'c-slider__track' }, {
				allowedBlocks: [ 'core/group', 'core/cover', 'core/image', 'core/quote' ],
				template: [ [ 'core/image', {} ], [ 'core/image', {} ] ],
				orientation: 'horizontal',
			} );
			return el( 'div', blockProps,
				el( 'div', { className: 'c-slider__toolbar', 'aria-hidden': true },
					el( 'span', { className: 'c-slider__btn' }, __( 'Précédent', 'adnbsl-wp7-starter' ) ),
					el( 'span', { className: 'c-slider__btn' }, __( 'Suivant', 'adnbsl-wp7-starter' ) )
				),
				el( 'div', innerProps )
			);
		},
		save: function () {
			return el( InnerBlocks.Content );
		},
	} );
}() );
