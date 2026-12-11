const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function load(relativePath, globals) {
	const source = fs.readFileSync(path.join(__dirname, '..', relativePath), 'utf8')
		.replace(/^import .* from '@wordpress\/interactivity';\n/m, '');
	let definition;
	vm.runInNewContext(source, { ...globals, store: (_name, value) => { definition = value; } });
	return definition;
}

function slider({ rtl = false, reduced = false } = {}) {
	let scroll = 0;
	let last;
	const track = {
		getBoundingClientRect: () => ({ left: 0, right: 1000 }),
		scrollBy: (options) => { last = options; scroll += options.left; },
	};
	track.children = Array.from({ length: 4 }, (_, i) => ({
		getBoundingClientRect: () => rtl
			? { right: 1000 - i * 512 - scroll }
			: { left: i * 512 - scroll },
	}));
	const event = { target: { closest: () => ({ querySelector: () => track }) } };
	const api = load('blocks/slider/view.js', {
		getElement: () => ({ ref: track }),
		getComputedStyle: () => ({ direction: rtl ? 'rtl' : 'ltr' }),
		window: { matchMedia: () => ({ matches: reduced }) },
	});
	return { api, event, track, scroll: () => scroll, last: () => last };
}

test('le carrousel avance d’une carte, puis revient à la précédente', () => {
	const s = slider();
	s.api.actions.next(s.event);
	assert.equal(s.scroll(), 512);
	s.api.actions.next(s.event);
	assert.equal(s.scroll(), 1024);
	s.api.actions.prev(s.event);
	assert.equal(s.scroll(), 512);
});

test('le carrousel respecte reduced motion et la direction RTL', () => {
	const s = slider({ rtl: true, reduced: true });
	s.api.actions.next(s.event);
	assert.equal(s.scroll(), -512);
	assert.equal(s.last().behavior, 'instant');
});

test('les touches dans un champ enfant ne sont pas interceptées', () => {
	const s = slider();
	let prevented = false;
	s.api.actions.onKey({ key: 'ArrowRight', target: {}, preventDefault: () => { prevented = true; } });
	assert.equal(prevented, false);
	assert.equal(s.scroll(), 0);
	s.api.actions.onKey({ key: 'ArrowRight', target: s.track, preventDefault: () => { prevented = true; } });
	assert.equal(prevented, true);
	assert.equal(s.scroll(), 512);
});

test('le compteur conserve ses décimales à la fin de l’animation', () => {
	let callback;
	const frames = [];
	const context = { animate: true, value: 42.5, display: 42.5 };
	class Observer {
		constructor(cb) { callback = cb; }
		observe() {}
		disconnect() {}
	}
	const api = load('blocks/stats/view.js', {
		getContext: () => context,
		getElement: () => ({ ref: {} }),
		window: { matchMedia: () => ({ matches: false }), IntersectionObserver: Observer },
		IntersectionObserver: Observer,
		performance: { now: () => 0 },
		requestAnimationFrame: cb => frames.push(cb),
	});
	api.callbacks.init();
	callback([{ isIntersecting: true }]);
	frames.shift()(400);
	assert.equal(context.display, 21.3);
	frames.shift()(800);
	assert.equal(context.display, 42.5);
});

test('le compteur reste final lorsque les animations sont désactivées', () => {
	const context = { animate: true, value: 19.75, display: 0 };
	const api = load('blocks/stats/view.js', {
		getContext: () => context,
		getElement: () => ({ ref: {} }),
		window: { matchMedia: () => ({ matches: true }) },
	});
	api.callbacks.init();
	assert.equal(context.display, 19.75);
});
