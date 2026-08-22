import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import markdown from '@eslint/markdown'
import boundaries from 'eslint-plugin-boundaries'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'import/resolver': {
        typescript: true,
      },
      // 'mode: file' has no non-deprecated replacement
      // yet for single-file elements such as App.tsx, main.tsx
      'boundaries/legacy-warnings': false,
      'boundaries/elements': [
        { type: 'app', pattern: 'src/App.tsx', mode: 'file' },
        { type: 'main', pattern: 'src/main.tsx', mode: 'file' },
        { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
        { type: 'api', pattern: 'src/api' },
        { type: 'component', pattern: 'src/components' },
        { type: 'hook', pattern: 'src/hooks' },
        { type: 'util', pattern: 'src/utils' },
      ],
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'allow',
          policies: [
            {
              to: {
                element: {
                  types: { anyOf: ['feature', 'api', 'component', 'hook', 'util'] },
                },
              },
              disallow: { to: { element: { fileInternalPath: '!index.ts' } } },
              message: "Import through the module's index.ts, not an internal file path",
            },
            {
              from: { element: { type: 'feature' } },
              disallow: { to: { element: { type: 'feature' } } },
              message: 'Features must not depend on other features',
            },
            {
              from: { element: { types: { anyOf: ['component', 'hook'] } } },
              disallow: { to: { element: { type: 'feature' } } },
              message: '`components/` and `hooks/` must not import from `features/`',
            },
            {
              from: { element: { type: 'util' } },
              disallow: { to: { element: { types: { anyOf: ['feature', 'component'] } } } },
              message: '`utils/` must not import from `features/` or `components/`',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.md'],
    plugins: { markdown },
    language: 'markdown/gfm',
    extends: ['markdown/recommended'],
    rules: {
      // gitHub alert syntax, not a reference link
      'markdown/no-missing-label-refs': [
        'error',
        { allowLabels: ['!NOTE', '!TIP', '!IMPORTANT', '!WARNING', '!CAUTION'] },
      ],
    },
  },
])
