import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// SPA fallback alias: some _redirects validators reject `/* /index.html 200`
// as an infinite loop, so the catch-all targets /200.html instead. This plugin
// clones index.html to 200.html after every build so the redirect has a real file.
function spaFallbackAlias() {
  const config = {
    name: 'spa-fallback-alias',
    closeBundle() {
      const src = path.join(process.cwd(), 'dist', 'index.html');
      const dst = path.join(process.cwd(), 'dist', '200.html');
      fs.copyFileSync(src, dst);
      // eslint-disable-next-line no-console
      console.log('[spa-fallback-alias] dist/200.html written from index.html');
    },
  };
  return config;
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), spaFallbackAlias()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        // Keep the framework and the animation library in their own long-lived
        // chunks so a copy change never invalidates them.
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) {
              return 'motion';
            }
            if (id.includes('react-router')) return 'router';
            if (id.includes('react') || id.includes('scheduler')) return 'react';
            if (id.includes('lucide-react')) return 'icons';
            return 'vendor';
          }
          return undefined;
        },
      },
    },
  },
});
