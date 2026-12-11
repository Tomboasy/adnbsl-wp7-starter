/** Apparitions facultatives : le contenu reste visible sans JavaScript. */
(function () {
	'use strict';
	var nodes = document.querySelectorAll('[data-animate]');
	if (!nodes.length || !('IntersectionObserver' in window)) {
		return;
	}
	var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
	if (reduce.matches) {
		return;
	}
	function reveal(el) {
		el.classList.remove('is-animation-pending');
		el.classList.add('is-inview');
	}
	var observer = new IntersectionObserver(function (entries) {
		entries.forEach(function (entry) {
			if (entry.isIntersecting) {
				reveal(entry.target);
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.01 });
	nodes.forEach(function (el) {
		// Les apparitions hors écran sont les seules à être masquées.
		if (!/^(fade-up|fade-in|scale)$/.test(el.dataset.animate)) {
			return;
		}
		var delay = Math.min(2000, Math.max(0, Number(el.dataset.delay) || 0));
		var duration = Math.min(2000, Math.max(0, Number(el.dataset.duration) || 400));
		el.style.setProperty('--animate-delay', delay + 'ms');
		el.style.setProperty('--animate-duration', duration + 'ms');
		if (el.getBoundingClientRect().top >= window.innerHeight) {
			el.classList.add('is-animation-pending');
		}
		observer.observe(el);
	});
	reduce.addEventListener('change', function (event) {
		if (event.matches) {
			observer.disconnect();
			nodes.forEach(reveal);
		}
	});
})();
