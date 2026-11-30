import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react()],
  build: {
    // Lets scripts/prerender-seo.mjs find the app's start-up files to preload them
    manifest: !isSsrBuild,
    rollupOptions: {
      // Browser build: split big libraries into separately cached files.
      // (The server build used to pre-draw pages leaves them out, so no split there.)
      output: isSsrBuild
        ? {}
        : {
            manualChunks: {
              react: ['react', 'react-dom', 'react-router-dom'],
              motion: ['framer-motion'],
              supabase: ['@supabase/supabase-js'],
            },
          },
    },
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
}));
