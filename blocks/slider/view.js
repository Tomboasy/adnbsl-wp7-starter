import { store, getElement } from '@wordpress/interactivity';

function go( track, direction ) {
	if ( ! track ) {
		return;
	}
	const items = Array.from( track.children );
	if ( ! items.length ) {
		return;
	}
	const rtl = getComputedStyle( track ).direction === 'rtl';
	const edge = rtl ? 'right' : 'left';
	const origin = track.getBoundingClientRect()[ edge ];
	let current = 0;
	let distance = Infinity;
	items.forEach( ( item, index ) => {
		const delta = Math.abs( item.getBoundingClientRect()[ edge ] - origin );
		if ( delta < distance ) {
			current = index;
			distance = delta;
		}
	} );
	const next = Math.min( items.length - 1, Math.max( 0, current + direction ) );
	const behavior = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ? 'instant' : 'smooth';
	// Ne pas faire défiler verticalement toute la page avec scrollIntoView().
	track.scrollBy( { left: items[ next ].getBoundingClientRect()[ edge ] - origin, behavior } );
}

store( 'adnbsl/slider', {
	callbacks: {
		init() {
			getElement().ref.classList.add( 'is-interactive' );
		},
	},
	actions: {
		prev( event ) {
			go( event.target.closest( '.c-slider' )?.querySelector( '.c-slider__track' ), -1 );
		},
		next( event ) {
			go( event.target.closest( '.c-slider' )?.querySelector( '.c-slider__track' ), 1 );
		},
		onKey( event ) {
			const track = getElement().ref;
			// Conserver le comportement des champs et des liens dans les slides.
			if ( event.target !== track || ! [ 'ArrowLeft', 'ArrowRight' ].includes( event.key ) ) {
				return;
			}
			event.preventDefault();
			const rtl = getComputedStyle( track ).direction === 'rtl';
			go( track, ( event.key === 'ArrowRight' ? 1 : -1 ) * ( rtl ? -1 : 1 ) );
		},
	},
} );
