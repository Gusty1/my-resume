import nextPlugin from '@next/eslint-plugin-next';
import mantine from 'eslint-config-mantine';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

// @ts-check
export default defineConfig(
  tseslint.configs.recommended,
  ...mantine,
  // 不用 eslint-config-next：它和 eslint-config-mantine 會重複註冊 jsx-a11y 而衝突
  nextPlugin.configs['core-web-vitals'],
  reactHooks.configs.flat.recommended,
  { ignores: ['.next/**', '**/*.{mjs,cjs,js,d.ts}'] },
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: process.cwd(),
        project: ['./tsconfig.json'],
      },
    },
  }
);
