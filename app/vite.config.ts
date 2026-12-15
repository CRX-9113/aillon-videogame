import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Racine du repo : les assets (PNG, JSON de feuilles) et les données (data/) y vivent,
// on les importe directement sans les copier.
const repoRoot = fileURLToPath(new URL('..', import.meta.url));

export default defineConfig({
  base: './',
  server: { fs: { allow: [repoRoot] } },
  test: { include: ['tests/**/*.test.ts'] },
});
