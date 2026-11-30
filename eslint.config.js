import tseslint from 'typescript-eslint'

export default [
  { ignores: ['dist/**', '.ssr/**', '*.local/**', 'node_modules/**', 'qa/**', 'test-results/**', 'playwright-report/**'] },
  ...tseslint.configs.recommended.map(config => ({ ...config, files: ['**/*.ts', '**/*.tsx'] })),
]
