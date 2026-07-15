import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/') || id.includes('/node_modules/react-router')) return 'react-vendor';
          if (id.includes('/node_modules/dexie')) return 'storage-vendor';
          if (id.includes('/node_modules/zod/') || id.includes('/node_modules/react-hook-form/')) return 'forms-vendor';
          return undefined;
        },
      },
    },
  },
  define: { __APP_VARIANT__: JSON.stringify('public') },
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    exclude: ['node_modules/**', 'dist/**', 'android/**'],
  },
});
