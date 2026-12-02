import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import boundaries from 'eslint-plugin-boundaries';
import prettier from 'eslint-config-prettier';

const WEB_SRC = 'apps/web/src';

const layerElements = [
  'constants',
  'types',
  'utils',
  'api',
  'state',
  'components',
  'layout',
  'pages',
].map((layer) => ({ type: layer, pattern: `${WEB_SRC}/${layer}/**` }));

export default tseslint.config(
  { ignores: ['**/dist/**', '**/coverage/**', '**/node_modules/**'] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['apps/api/**/*.ts', 'packages/**/*.ts', '**/*.{js,mjs}'],
    languageOptions: { globals: globals.node },
  },
  {
    files: [`${WEB_SRC}/**/*.{ts,tsx}`],
    plugins: { boundaries },
    settings: { 'boundaries/elements': layerElements },
    rules: {
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            { from: 'constants', allow: [] },
            { from: 'types', allow: ['constants'] },
            { from: 'utils', allow: ['constants', 'types'] },
            { from: 'api', allow: ['utils', 'types', 'constants'] },
            { from: 'state', allow: ['api', 'utils', 'types', 'constants'] },
            { from: 'components', allow: ['utils', 'types', 'constants'] },
            {
              from: 'layout',
              allow: ['components', 'state', 'utils', 'types', 'constants'],
            },
            {
              from: 'pages',
              allow: [
                'components',
                'layout',
                'state',
                'api',
                'utils',
                'types',
                'constants',
                'pages',
              ],
            },
          ],
        },
      ],
    },
  },
  prettier,
);
