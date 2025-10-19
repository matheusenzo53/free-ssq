import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Este bloco foi alterado para uma regra mais ampla para teste.
  server: {
    headers: {
      'Content-Security-Policy': "frame-src 'self' *;"
    }
  },
  build: {
    minify: false,
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  esbuild: {
    jsxDev: true,
    keepNames: true,
    minifyIdentifiers: false,
  },
  define: {
    'process.env.NODE_ENV': '"development"',
    '_DEV_': 'true',
  },
  resolve: {
    alias: {
      '@/': '/src/',
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});