import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import astro from 'eslint-plugin-astro';
import jsdoc from 'eslint-plugin-jsdoc';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', '.astro', '.wrangler', 'node_modules', 'coverage', '**/*.js'] },
  js.configs.recommended,
  {
    files: ['**/*.ts', '**/*.mts'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/dot-notation': [
        'error',
        { allowIndexSignaturePropertyAccess: true },
      ],
    },
  },
  astro.configs.recommended,
  astro.configs['jsx-a11y-recommended'],
  prettier,
  {
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      camelcase: [
        'error',
        { properties: 'always', ignoreDestructuring: false, ignoreImports: false },
      ],
      'vars-on-top': 'error',
      'no-console': 'warn',
      'no-await-in-loop': 'error',
      curly: ['error', 'all'],
    },
  },
  {
    files: ['src/**/*.ts', 'src/**/*.astro'],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ['src/**/*.ts'],
    plugins: { jsdoc },
    rules: {
      'jsdoc/require-jsdoc': [
        'error',
        {
          require: { FunctionDeclaration: true },
          contexts: [
            'TSInterfaceDeclaration',
            'TSTypeAliasDeclaration',
            'TSEnumDeclaration',
            'TSPropertySignature:not(TSTypeParameterInstantiation TSPropertySignature)',
            'TSMethodSignature',
          ],
        },
      ],
    },
  },
  {
    files: ['tests/**/*.ts'],
    rules: { camelcase: 'off' },
  },
);
