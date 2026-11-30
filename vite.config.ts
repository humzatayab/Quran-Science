import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';
import fs from 'fs';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'serve-apk-attachment',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const rawUrl = req.url ? req.url.split('?')[0] : '';
          if (rawUrl === '/aafaq.apk' || rawUrl === '/public/aafaq.apk') {
            const apkPath = path.resolve(__dirname, 'public/aafaq.apk');
            if (fs.existsSync(apkPath)) {
              const stat = fs.statSync(apkPath);
              if (req.method === 'HEAD') {
                res.writeHead(200, {
                  'Content-Type': 'application/vnd.android.package-archive',
                  'Content-Disposition': 'attachment; filename="aafaq.apk"',
                  'Content-Length': stat.size,
                });
                res.end();
                return;
              }
              res.writeHead(200, {
                'Content-Type': 'application/vnd.android.package-archive',
                'Content-Disposition': 'attachment; filename="aafaq.apk"',
                'Content-Length': stat.size,
                'Cache-Control': 'no-cache, no-store, must-revalidate',
              });
              fs.createReadStream(apkPath).pipe(res);
              return;
            }
          }
          next();
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const rawUrl = req.url ? req.url.split('?')[0] : '';
          if (rawUrl === '/aafaq.apk' || rawUrl === '/public/aafaq.apk') {
            const apkPath = path.resolve(__dirname, 'dist/aafaq.apk');
            if (fs.existsSync(apkPath)) {
              const stat = fs.statSync(apkPath);
              if (req.method === 'HEAD') {
                res.writeHead(200, {
                  'Content-Type': 'application/vnd.android.package-archive',
                  'Content-Disposition': 'attachment; filename="aafaq.apk"',
                  'Content-Length': stat.size,
                });
                res.end();
                return;
              }
              res.writeHead(200, {
                'Content-Type': 'application/vnd.android.package-archive',
                'Content-Disposition': 'attachment; filename="aafaq.apk"',
                'Content-Length': stat.size,
                'Cache-Control': 'no-cache, no-store, must-revalidate',
              });
              fs.createReadStream(apkPath).pipe(res);
              return;
            }
          }
          next();
        });
      },
    },
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'fonts/*.woff2',
        'icons/*.png',
        'sitemap.xml',
        'robots.txt',
      ],
      manifest: {
        name: 'Aafaq (آفاق) — Quran and Science',
        short_name: 'Aafaq',
        description: 'Quran and Science at a glance. An offline-first reference mapping scientific topics to verified Quran ayat and authentic Hadith.',
        theme_color: '#1F5C4D',
        background_color: '#FAFAF8',
        display: 'standalone',
        orientation: 'any',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable any',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,json}'],
        maximumFileSizeToCacheInBytes: 15 * 1024 * 1024, // 15MB to precache all fonts and full Quran data
        navigateFallback: 'index.html',
        navigateFallbackDenylist: [/aafaq\.apk/i, /\.apk/i],
        runtimeCaching: [
          {
            urlPattern: /.*\.apk(\?.*)?$/i,
            handler: 'NetworkOnly',
          },
        ],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom') || id.includes('zustand')) {
              return 'vendor';
            }
            if (id.includes('lucide-react')) {
              return 'ui-icons';
            }
          }
          if (id.includes('src/data/quran/quran-') || id.includes('src/data/quran/surahs.json')) {
            return 'quran-text';
          }
          if (id.includes('src/data/hadith/')) {
            return 'hadith-data';
          }
        },
      },
    },
  },
  base: '/',
  server: {
    port: 3000,
    open: false,
  },
});
