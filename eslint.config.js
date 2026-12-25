import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import ts from 'typescript-eslint';

/**
 * Which folders the code in a folder can't import from, so imports only go one way: components, state, then encoding and
 * storage, domain, data. See docs/development.md#project-structure.
 */
const boundary = (files, folders) => ({
  files,
  // Tests may use any code to set themselves up.
  ignores: ['**/*.test.ts', '**/*.test.tsx'],
  rules: {
    'no-restricted-imports': [
      'error',
      { patterns: [{ group: folders.map((f) => `**/${f}/**`), message: 'This folder is off limits from here.' }] },
    ],
  },
});

export default ts.config(
  { ignores: ['dist/', 'dist-server/', 'coverage/', 'screenshots/', 'source/', 'public/'] },
  js.configs.recommended,
  ...ts.configs.recommended,
  prettier,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  {
    // Test edits of raw JSON don't need types.
    files: ['**/*.test.ts', '**/*.test.tsx'],
    rules: { '@typescript-eslint/no-explicit-any': 'off' },
  },
  boundary(['src/lib/utils/**'], ['data', 'domain', 'encoding', 'storage', 'state', 'components', 'server']),
  boundary(['src/lib/data/**'], ['domain', 'encoding', 'storage', 'state', 'components', 'server']),
  boundary(['src/lib/domain/**'], ['encoding', 'storage', 'state', 'components', 'server']),
  boundary(['src/lib/encoding/**'], ['storage', 'state', 'components', 'server']),
  boundary(['src/lib/storage/**'], ['state', 'components', 'server']),
  boundary(['src/lib/state/**', 'src/lib/*.ts'], ['components', 'server']),
  boundary(['src/components/**', 'src/*.tsx'], ['storage', 'server']),
  // The common components only show what they are given.
  boundary(
    ['src/components/common/**'],
    ['encoding', 'storage', 'state', 'server', 'collection', 'combined', 'gear', 'hero', 'mods', 'layout'],
  ),
  boundary(['src/server/**'], ['storage', 'state', 'components']),
);
