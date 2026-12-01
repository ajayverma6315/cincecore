import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {convertImagesToWebp} from './scripts/convert-to-webp.mjs';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Automatically converts newly added .png/.jpg/.jpeg images in
      // public/images and src/assets/images into .webp during dev and build.
      {
        name: 'auto-convert-webp',
        async buildStart() {
          await convertImagesToWebp(__dirname);
        },
        configureServer(server) {
          const watchDirs = [
            path.resolve(__dirname, 'public', 'images'),
            path.resolve(__dirname, 'src', 'assets', 'images'),
          ];
          const watchers: fs.FSWatcher[] = [];
          for (const dir of watchDirs) {
            if (fs.existsSync(dir)) {
              const watcher = fs.watch(dir, (_event, filename) => {
                if (filename && /\.(png|jpe?g)$/i.test(filename)) {
                  void convertImagesToWebp(__dirname);
                }
              });
              watchers.push(watcher);
            }
          }
          server.httpServer?.once('close', () => {
            for (const watcher of watchers) watcher.close();
          });
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
