import react from '@vitejs/plugin-react';
import { fa } from '@sofreh/i18n/fa';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/sofreh/',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/') || id.includes('/node_modules/react-router')) return 'react-vendor';
          if (id.includes('/node_modules/dexie')) return 'storage-vendor';
          if (id.includes('/node_modules/zod/') || id.includes('/node_modules/react-hook-form/') || id.includes('/node_modules/@hookform/')) return 'forms-vendor';
          return undefined;
        },
      },
    },
  },
  define: {
    __APP_VARIANT__: JSON.stringify('personal'),
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'brand/sofreh-symbol.svg', 'brand/sofreh-logo-horizontal.svg'],
      manifest: {
        id: 'https://aminhatesprogramming.github.io/sofreh/',
        name: fa.brand.personalTitle,
        short_name: fa.brand.name,
        description: fa.brand.tagline,
        lang: 'fa',
        dir: 'rtl',
        start_url: '/sofreh/',
        scope: '/sofreh/',
        display: 'standalone',
        theme_color: '#0f4c3a',
        background_color: '#fbf7ed',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        cleanupOutdatedCaches: true,
        navigateFallback: 'index.html',
        navigateFallbackDenylist: [/^\/api\//],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    exclude: ['e2e/**', 'node_modules/**', 'dist/**'],
    coverage: { reporter: ['text', 'html'] },
  },
});
