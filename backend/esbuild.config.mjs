import { build } from 'esbuild';

await build({
  absWorkingDir: import.meta.dirname,
  entryPoints: ['src/index.ts'],
  outfile: 'dist/server.mjs',
  bundle: true,
  platform: 'node',
  target: 'node24',
  format: 'esm',
  banner: {
    // Express dependencies use CommonJS require() to load Node built-ins.
    js: 'import { createRequire } from "node:module"; const require = createRequire(import.meta.url);',
  },
});
