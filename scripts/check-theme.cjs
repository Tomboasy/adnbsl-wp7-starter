/** Vérifications hors ligne ; npm ci ne sert qu’aux outils de développement. */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const Ajv = require('ajv');
const root = path.resolve(__dirname, '..');
const ajv = new Ajv({ allErrors: true, strict: false });
const readJSON = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const themeSchema = ajv.compile(readJSON('tests/schemas/theme-7.0.json'));
const blockSchema = ajv.compile(readJSON('tests/schemas/block-7.0.json'));
let failures = 0;
let jsonCount = 0;
let phpCount = 0;
let jsCount = 0;

function files(directory) {
	return fs.readdirSync(path.join(root, directory), { withFileTypes: true }).flatMap(entry => {
		const relative = path.join(directory, entry.name);
		return entry.isDirectory() ? files(relative) : [relative];
	});
}

const sourceFiles = ['functions.php', ...['inc', 'patterns', 'blocks', 'assets', 'styles', 'tests', 'scripts'].flatMap(files)];
const jsonFiles = ['theme.json', ...sourceFiles.filter(file => file.startsWith('styles' + path.sep) && file.endsWith('.json')),
	...sourceFiles.filter(file => path.basename(file) === 'block.json')];

for (const file of jsonFiles) {
	const validate = path.basename(file) === 'block.json' ? blockSchema : themeSchema;
	jsonCount++;
	if (!validate(readJSON(file))) {
		failures++;
		process.stderr.write(`${file}: ${ajv.errorsText(validate.errors, { separator: '\n' })}\n`);
	}
}

for (const file of sourceFiles) {
	let command;
	let args;
	let input;
	if (file.endsWith('.php')) {
		phpCount++;
		command = 'php';
		args = ['-l', path.join(root, file)];
	} else if (file.endsWith('.js') || file.endsWith('.cjs')) {
		jsCount++;
		command = process.execPath;
		args = file.endsWith('.cjs') ? ['--check', path.join(root, file)] : ['--input-type=module', '--check'];
		if (file.endsWith('.js')) input = fs.readFileSync(path.join(root, file), 'utf8');
	} else continue;
	const result = spawnSync(command, args, { input, encoding: 'utf8' });
	if (result.error || result.status !== 0) {
		failures++;
		process.stderr.write(`${file}: ${result.error?.message || result.stdout + result.stderr}\n`);
	}
}

process.stdout.write(JSON.stringify({ json: jsonCount, php: phpCount, javascript: jsCount, failures }, null, 2) + '\n');
process.exitCode = failures ? 1 : 0;
