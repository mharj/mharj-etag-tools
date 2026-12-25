import {defineConfig} from 'oxlint';

export default defineConfig({
	categories: {
		correctness: 'warn',
		nursery: 'warn',
		pedantic: 'warn',
		perf: 'warn',
		restriction: 'warn',
		style: 'warn',
		suspicious: 'warn',
	},
	options: {
		typeAware: true,
		typeCheck: true,
		reportUnusedDisableDirectives: 'warn',
	},
	env: {
		node: true,
	},
	rules: {
		'default-case': 'off',
		'eslint/no-inline-comments': 'off',
		'eslint/one-var': 'off',
		'eslint/sort-imports': 'off', // Disabled because import sorting is handled by oxfmt
		'func-style': ['error', 'declaration'],
		'id-length': ['warn', {checkGeneric: false}],
		'new-cap': ['error', {capIsNewExceptions: ['Ok', 'Err']}],
		'no-magic-numbers': 'off',
		'no-undefined': 'off',
		'no-unnecessary-type-parameters': 'off',
		'prefer-arrow-callback': 'off',
		'prefer-named-capture-group': 'off',
		'sort-keys': 'off',
		'typescript/no-unnecessary-condition': 'off',
		'typescript/prefer-readonly-parameter-types': 'off',
		'unicorn/filename-case': 'off',
		'unicorn/no-array-reduce': 'off',
		'unicorn/no-array-reverse': 'off',
		'unicorn/no-null': 'off',
		'unicorn/prefer-spread': 'off',
		'unicorn/switch-case-braces': 'off',
	},
	overrides: [
		{
			files: ['**/*.test.ts', '**/*.test-d.ts'],
			rules: {
				'typescript/no-explicit-any': 'off',
				'no-useless-undefined': 'off',
				'no-inferrable-types': 'off',
				'typescript/no-unsafe-type-assertion': 'off',
				'typescript/no-unsafe-argument': 'off',
				'typescript/no-unsafe-assignment': 'off',
				'func-names': 'off',
				'max-lines-per-function': 'off',
				'typescript/no-deprecated': 'off',
				'typescript/explicit-function-return-type': 'off',
			},
		},
	],
});
