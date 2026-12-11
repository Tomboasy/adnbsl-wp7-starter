const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const theme = read('theme.json');

function luminance(hex) {
	const rgb = hex.replace('#', '').match(/../g).map(value => {
		const channel = parseInt(value, 16) / 255;
		return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
	});
	return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}

for (const variant of [null, 'light', 'dark', 'high-contrast']) {
	test(`contraste des rôles de texte : ${variant || 'défaut'}`, () => {
		const palette = Object.fromEntries(theme.settings.color.palette.map(color => [color.slug, color.color]));
		if (variant) {
			for (const color of read(`styles/${variant}.json`).settings.color.palette) palette[color.slug] = color.color;
		}
		for (const [text, background] of [
			['foreground', 'background'], ['foreground', 'surface'],
			['muted', 'background'], ['muted', 'surface'],
			['accent', 'background'], ['background', 'primary'],
		]) {
			const a = luminance(palette[text]);
			const b = luminance(palette[background]);
			const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
			assert.ok(ratio >= 4.5, `${text}/${background}: ${ratio.toFixed(2)}:1`);
		}
	});
}
