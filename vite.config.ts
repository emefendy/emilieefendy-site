import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { PATHS } from './src/routes';

/**
 * GitHub Pages has no rewrites, so write a copy of index.html at every page's path
 * (/projects/alsf/index.html and so on) and one as 404.html for everything else.
 * A preview build with VITE_HASH_ROUTER=1 only needs the one index.html.
 */
function staticPages(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      if (process.env.VITE_HASH_ROUTER === '1') return;
      const index = join(outDir, 'index.html');
      for (const path of PATHS) {
        if (path === '/') continue;
        const dir = join(outDir, path);
        mkdirSync(dir, { recursive: true });
        copyFileSync(index, join(dir, 'index.html'));
      }
      copyFileSync(index, join(outDir, '404.html'));
    },
  };
}

export default defineConfig({
  plugins: [react(), staticPages()],
  // keep component names through minification so React DevTools shows Home, not Gh
  esbuild: { keepNames: true },
  // source maps are public on purpose: the code is meant to be read
  build: { target: 'es2022', sourcemap: true },
});
