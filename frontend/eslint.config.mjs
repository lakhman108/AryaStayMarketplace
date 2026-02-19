import { FlatCompat } from '@eslint/eslintrc';
import checkFile from 'eslint-plugin-check-file';

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

const eslintConfig = [
  ...compat.extends(
    'next/core-web-vitals',
    'next/typescript',
    'prettier'
  ),
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts'
    ],
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      'check-file': checkFile,
    },
    rules: {
      'no-console': 'error',
      'react/no-array-index-key': 'error',
      'no-debugger': 'error',
      'check-file/filename-naming-convention': [
        'error',
        { '**/*.{js,jsx,ts,tsx}': 'KEBAB_CASE' },
        { ignoreMiddleExtensions: true }
      ],
    },
  },
];

export default eslintConfig;
