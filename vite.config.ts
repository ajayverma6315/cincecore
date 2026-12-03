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

          const sitemapPath = path.resolve(__dirname, 'public', 'sitemap.xml');
          const appHtmlPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(sitemapPath) || !fs.existsSync(appHtmlPath)) {
            return;
          }

          const sitemap = fs.readFileSync(sitemapPath, 'utf8');
          const appHtml = fs.readFileSync(appHtmlPath, 'utf8');
          const routeUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
          const routeTitle = (pathname: string) => {
            const titles: Record<string, string> = {
              '/about': 'About Cinecore | Interior Design in Jaipur',
              '/services': 'Interior Design Services in Jaipur | Cinecore',
              '/portfolio': 'Interior Design Portfolio | Cinecore Jaipur',
              '/contact': 'Contact Cinecore | Interior Designer in Jaipur',
              '/blog': 'Interior Design Tips for Jaipur Homes | Cinecore',
              '/faq': 'Interior Design FAQs | Cinecore Jaipur',
            };
            if (titles[pathname]) return titles[pathname];
            const label = pathname
              .split('/')
              .filter(Boolean)
              .join(' ')
              .replace(/(\d) bhk/i, '$1 BHK')
              .replace(/\b\w/g, (letter) => letter.toUpperCase());
            return `${label} | Interior Design in Jaipur | Cinecore`;
          };
          for (const routeUrl of routeUrls) {
            const route = new URL(routeUrl);
            const pathname = route.pathname.replace(/\/$/, '') || '/';
            if (pathname === '/') continue;

            const title = routeTitle(pathname);
            const routeHtml = appHtml
              .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
              .replace(/(<link rel="canonical" href=")[^"]+(" \/>)/, `$1${routeUrl}$2`)
              .replace(/(property="og:url" content=")[^"]+(")/, `$1${routeUrl}$2`)
              .replace(/(property="og:title"\s+content=")[^"]+(")/, `$1${title}$2`)
              .replace(/(name="twitter:title"\s+content=")[^"]+(")/, `$1${title}$2`);
            const routeDir = path.join(distDir, pathname.slice(1));
            fs.mkdirSync(routeDir, {recursive: true});
            fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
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

