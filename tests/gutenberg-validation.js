/**
 * À charger dans une page de recette avec Core Blocks et les métadonnées
 * serveur enregistrés. Fournir window.adnbslValidationSources = [{name,content}].
 * Vérifie la vraie fonction save() de Gutenberg, et non un parseur maison.
 */
(function () {
	'use strict';
	window.adnbslValidateGutenberg = function (sources) {
		if (!window.wp?.blocks?.getBlockType('core/paragraph')) {
			throw new Error('Charger et enregistrer les blocs Core avant le test.');
		}
		var count = 0;
		var errors = [];
		sources.forEach(function (source) {
			function visit(blocks) {
				blocks.forEach(function (block) {
					count++;
					if (!block.isValid || block.name === 'core/missing') {
						errors.push({source: source.name, block: block.name,
							issues: (block.validationIssues || []).slice(0, 1).map(function (issue) { return issue.args; })});
					}
					visit(block.innerBlocks || []);
				});
			}
			visit(wp.blocks.parse(source.content));
		});
		if (!count) {
			throw new Error('Aucun bloc contrôlé : sources absentes ou non enregistrées.');
		}
		return {sources: sources.length, blocks: count, errors: errors};
	};
})();
