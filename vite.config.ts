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
      // Converts uploaded raster images in the site image folders to WebP under 3 MiB.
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
          let conversionQueue: Promise<void> = Promise.resolve();

          const queueConversion = () => {
            conversionQueue = conversionQueue
              .then(async () => {
                await convertImagesToWebp(__dirname);
              })
              .catch((error: unknown) => {
                console.error('Image conversion failed:', error);
              });
          };

          const watchTree = (dir: string) => {
            if (!fs.existsSync(dir)) return;
            const watcher = fs.watch(dir, (_event, filename) => {
              const name = filename?.toString();
              if (!name) {
                queueConversion();
                return;
              }

              const changedPath = path.join(dir, name);
              try {
                if (fs.statSync(changedPath).isDirectory()) watchTree(changedPath);
              } catch {
                // The path can disappear between the filesystem event and stat.
              }

              if (/\.(png|jpe?g|gif|avif|tiff?|bmp|webp)$/i.test(name)) {
                queueConversion();
              }
            });
            watchers.push(watcher);

            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
              if (entry.isDirectory()) watchTree(path.join(dir, entry.name));
            }
          };

          for (const dir of watchDirs) watchTree(dir);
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
          const stripGlobalFaqSchema = (html: string) =>
            html.replace(
              /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,
              (fullMatch, rawJson: string) => {
                try {
                  const parsed = JSON.parse(rawJson);
                  if (Array.isArray(parsed['@graph'])) {
                    parsed['@graph'] = parsed['@graph'].filter(
                      (node: { '@type'?: string }) => node['@type'] !== 'FAQPage',
                    );
                    return `<script type="application/ld+json">${JSON.stringify(parsed).replace(/</g, '\\u003c')}</script>`;
                  }
                } catch {
                  // Leave untouched if JSON fails to parse.
                }
                return fullMatch;
              },
            );
          const notFoundHtml = stripGlobalFaqSchema(
            appHtml
              .replace(/<title>[^<]*<\/title>/, '<title>Page not found | Cinecore</title>')
              .replace(/(<meta\s+name="robots"\s+content=")[^"]+(")/, '$1noindex, follow$2')
              .replace(/(<meta\s+name="description"\s+content=")[^"]+(")/, '$1The page you are looking for could not be found.$2')
              .replace(/(<link rel="canonical" href=")[^"]+(" \/>)/, '$1https://cinecoreinteriordesign.in/404.html$2')
              .replace(/(property="og:title"\s+content=")[^"]+(")/, '$1Page not found | Cinecore$2')
              .replace(/(property="og:url" content=")[^"]+(")/, '$1https://cinecoreinteriordesign.in/404.html$2')
              .replace(/(name="twitter:title"\s+content=")[^"]+(")/, '$1Page not found | Cinecore$2'),
          );
          fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
          const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
          const baseOrigin = new URL(sitemapUrls[0] ?? 'https://cinecoreinteriordesign.in/').origin;
          const routeUrls = [...new Set([
            ...sitemapUrls,
            ...['/terms/', '/privacy-policy/', '/disclaimer/', '/cookie-policy/', '/thank-you/'].map((routePath) => `${baseOrigin}${routePath}`),
          ])];
          const routeSeo: Record<string, { title: string; description: string }> = {
            '/about': { title: 'About Cinecore | Interior Design in Jaipur', description: 'Meet Cinecore, an interior design studio planning homes around the needs of the people who live in them in Jaipur.' },
            '/services': { title: 'Interior Design Services in Jaipur | Cinecore', description: 'See home and room interior design services in Jaipur. We plan 1–4 BHK homes, kitchens, bathrooms and bedrooms around your needs.' },
            '/portfolio': { title: 'Interior Design Portfolio | Cinecore Jaipur', description: 'View interior design work by Cinecore, including home interiors, kitchens, bedrooms and bathrooms.' },
            '/contact': { title: 'Book a Free First Home Design Consultation | Cinecore', description: 'Planning a home in Jaipur? Book a free first consultation with Cinecore to discuss your room plans, design needs and what you want to change.' },
            '/blog': { title: 'Interior Design Tips for Jaipur Homes | Cinecore', description: 'Read simple ideas and guidance for planning home interiors, choosing materials and making rooms work better.' },
            '/blog/colour-combination-for-bedroom-15-ideas-for-indian-homes': { title: 'Bedroom Colour Combination Ideas: 15 Designs for Indian Homes', description: 'Explore 15 bedroom colour combination ideas for Indian homes. Discover modern two-colour wall designs, soothing palettes and colour ideas for small and master bedrooms.' },
            '/blog/living-room-curtain-ideas': { title: '7 Living Room Curtain Ideas to Make Your Home Look Stylish', description: 'Discover 7 stylish living room curtain ideas for Indian homes. Explore modern designs, fabric choices and colour combinations to transform your space.' },
            '/blog/5-modern-false-ceiling-designs-for-hall': { title: 'Want a Modern Hall? Try These 5 False Ceiling Designs', description: 'Upgrade your hall with these 5 modern false ceiling designs. Explore stylish gypsum, floating LED, linear profile, wooden and geometric ceiling ideas for contemporary homes.' },
            '/blog/mandir-design-for-home': { title: 'Mandir Design for Home: Simple Ideas & Planning Guide (2027)', description: 'Simple mandir design for home ideas for modern flats covering wall-mounted, living room, wooden and folding units with size, material and diya safety tips.' },
            '/blog/home-interior-mistakes-indian-homes-2027': { title: '7 Home Interior Mistakes Indian Families Regret (2027 Fix Cost)', description: 'Avoid 7 common Indian home interior mistakes—harsh 6500K lights, high TVs, bulky sofas, and more—with exact 2027 fixes, dimensions, and ₹ cost estimates.' },
            '/faq': { title: 'Interior Design FAQs | Cinecore Jaipur', description: 'Answers to common questions about interior design fees, timelines, room design, Vastu and construction in Jaipur.' },
            '/terms': { title: 'Terms & Conditions | Cinecore Interior Design', description: 'Read the terms for interior design services provided by Cinecore.' },
            '/privacy-policy': { title: 'Privacy Policy | Cinecore Interior Design', description: 'Read how Cinecore handles the information you share through this website.' },
            '/disclaimer': { title: 'Disclaimer | Cinecore Interior Design', description: 'Read the website and design information disclaimer for Cinecore Interior Design.' },
            '/cookie-policy': { title: 'Cookie Policy | Cinecore Interior Design', description: 'Read how this website uses cookies and similar browser technologies.' },
            '/thank-you': { title: 'Thank You | Cinecore Interior Design', description: 'Thank you for contacting Cinecore Interior Design. Your enquiry has been received.' },
            '/1-bhk-interior-design': { title: 'Design Your Dream 1BHK Flat with Expert Interior Designers in Jaipur', description: 'Get expert 1 BHK interior design in Jaipur with smart layouts, modular kitchens, custom wardrobes and practical home interiors. Book a free consultation with Cinecore interior design.' },
            '/2-bhk-interior-design': { title: '2 BHK Interior Design in Jaipur | Cinecore', description: 'Plan your 2 BHK interior design in Jaipur with practical room layouts, modular kitchen planning, bedroom storage and personalised design solutions by Cinecore.' },
            '/3-bhk-interior-design': { title: 'Design Your 3 BHK Interior design in Jaipur | Cinecore', description: 'Plan a 3 BHK home in Jaipur with interior design choices suited to your rooms and family needs.' },
            '/4-bhk-interior-design': { title: '4 BHK Home Design in Jaipur | Cinecore', description: 'Plan your 4 BHK home in Jaipur with room layouts, furniture plans and interior design drawings shaped around your family. Ask Cinecore about your design brief.' },
            '/kitchen-interior-design': { title: 'Modular Kitchen Design in Jaipur | Cinecore', description: 'Plan a modular kitchen in Jaipur around your cooking habits, layout and storage needs. Get clear design options and drawings for your contractor.' },
            '/bathroom-interior-design': { title: 'Bathroom Interior Design in Jaipur | Cinecore', description: 'Plan bathroom interiors in Jaipur with a clear wet area, useful vanity storage, lighting and finishes suited to your space. Get drawings for your contractor.' },
            '/bedroom-interior-design': { title: 'Bedroom Interior Design in Jaipur | Cinecore', description: 'Plan bedroom interiors in Jaipur around your routine, with wardrobe storage, furniture layouts, lighting and finishes. Get drawings for your contractor.' },
          };
          const routeTitle = (pathname: string) => routeSeo[pathname]?.title ?? `${pathname.split('/').filter(Boolean).join(' ').replace(/(\d) bhk/i, '$1 BHK').replace(/\b\w/g, (letter) => letter.toUpperCase())} | Interior Design in Jaipur | Cinecore`;
          const breadcrumbLabels: Record<string, string> = {
            '/about': 'About Us',
            '/services': 'Services',
            '/portfolio': 'Portfolio',
            '/contact': 'Contact Us',
            '/blog': 'Blog',
            '/blog/colour-combination-for-bedroom-15-ideas-for-indian-homes': '15 Bedroom Colour Combination Ideas for Modern Indian Homes',
            '/blog/living-room-curtain-ideas': 'Living Room Curtain Ideas: 7 Simple Styles for a Beautiful Home',
            '/blog/5-modern-false-ceiling-designs-for-hall': '5 Modern False Ceiling Designs for Hall: Ideas for Contemporary Homes (2027)',
            '/blog/mandir-design-for-home': 'Mandir Design for Home: Simple Ideas & Planning Guide (2027)',
            '/blog/home-interior-mistakes-indian-homes-2027': '7 Home Interior Mistakes Indian Families Regret — and What They Cost to Fix in 2027',
            '/faq': 'FAQ',
            '/terms': 'Terms & Conditions',
            '/privacy-policy': 'Privacy Policy',
            '/disclaimer': 'Disclaimer',
            '/cookie-policy': 'Cookie Policy',
            '/thank-you': 'Thank You',
            '/1-bhk-interior-design': '1 BHK Interior Design',
            '/2-bhk-interior-design': '2 BHK Interior Design',
            '/3-bhk-interior-design': '3 BHK Interior Design',
            '/4-bhk-interior-design': '4 BHK Interior Design',
            '/kitchen-interior-design': 'Kitchen Interior Design',
            '/bathroom-interior-design': 'Bathroom Interior Design',
            '/bedroom-interior-design': 'Bedroom Interior Design',
          };
          const createBreadcrumbScript = (pathname: string, routeUrl: string) => {
            const origin = new URL(routeUrl).origin;
            const label = breadcrumbLabels[pathname] ?? routeTitle(pathname).split(' | ')[0];
            const isBlogArticle = pathname.startsWith('/blog/') && pathname !== '/blog';
            const breadcrumb = {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: isBlogArticle
                ? [
                    {
                      '@type': 'ListItem',
                      position: 1,
                      name: 'Home',
                      item: `${origin}/`,
                    },
                    {
                      '@type': 'ListItem',
                      position: 2,
                      name: 'Blog',
                      item: `${origin}/blog/`,
                    },
                    {
                      '@type': 'ListItem',
                      position: 3,
                      name: label,
                      item: routeUrl,
                    },
                  ]
                : [
                    {
                      '@type': 'ListItem',
                      position: 1,
                      name: 'Home',
                      item: `${origin}/`,
                    },
                    {
                      '@type': 'ListItem',
                      position: 2,
                      name: label,
                      item: routeUrl,
                    },
                  ],
            };
            const jsonLd = JSON.stringify(breadcrumb).replace(/</g, '\\u003c');
            return `<script type="application/ld+json" id="breadcrumb-schema">${jsonLd}</script>`;
          };

          const articleSeo: Record<
            string,
            {
              headline: string;
              description: string;
              imageUrl: string;
              imageWidth: number;
              imageHeight: number;
              imageAlt: string;
              datePublished: string;
              dateModified: string;
              author: string;
            }
          > = {
            '/blog/colour-combination-for-bedroom-15-ideas-for-indian-homes': {
              headline: '15 Bedroom Colour Combination Ideas for Modern Indian Homes',
              description:
                'Explore 15 bedroom colour combination ideas for Indian homes. Discover modern two-colour wall designs, soothing palettes and colour ideas for small and master bedrooms.',
              imageUrl: `${baseOrigin}/images/bedroom-blog/hero-ivory-sage.webp`,
              imageWidth: 1600,
              imageHeight: 900,
              imageAlt:
                'Bright bedroom with warm ivory side walls, muted sage green headboard wall featuring three botanical leaf prints, upholstered beige bed with olive-green cushions, walnut nightstands, sheer curtains, and warm cove ceiling lighting.',
              datePublished: '2026-12-17',
              dateModified: '2026-12-22',
              author: 'Ajay Verma',
            },
            '/blog/living-room-curtain-ideas': {
              headline: 'Living Room Curtain Ideas: 7 Simple Styles for a Beautiful Home',
              description:
                'Discover 7 stylish living room curtain ideas for Indian homes. Explore modern designs, fabric choices and colour combinations to transform your space.',
              imageUrl: `${baseOrigin}/images/curtain-blog/hero-living-room-curtains.webp`,
              imageWidth: 1600,
              imageHeight: 900,
              imageAlt:
                'Sunlit contemporary living room with floor-to-ceiling sheer white curtains framed by warm taupe drapes, a beige sectional sofa, round walnut coffee table with white hydrangeas, and wooden flooring.',
              datePublished: '2026-12-20',
              dateModified: '2026-12-22',
              author: 'Ajay Verma',
            },
            '/blog/5-modern-false-ceiling-designs-for-hall': {
              headline: '5 Modern False Ceiling Designs for Hall: Ideas for Contemporary Homes (2027)',
              description:
                'Upgrade your hall with these 5 modern false ceiling designs. Explore stylish gypsum, floating LED, linear profile, wooden and geometric ceiling ideas for contemporary homes.',
              imageUrl: `${baseOrigin}/images/false-ceiling-blog/hero-false-ceiling-hall.webp`,
              imageWidth: 1672,
              imageHeight: 941,
              imageAlt:
                'Warm contemporary Indian living room hall featuring a multi-layered geometric tray false ceiling with glowing warm cove lighting, wooden-blade ceiling fan, recessed LED spotlights, beige sectional sofa, metal floral wall art, and marble-clad TV wall.',
              datePublished: '2026-12-22',
              dateModified: '2026-12-22',
              author: 'Ajay Verma',
            },
            '/blog/mandir-design-for-home': {
              headline: 'Mandir Design for Home: Simple Ideas & Planning Guide (2027)',
              description:
                'Simple mandir design for home ideas for modern flats covering wall-mounted, living room, wooden and folding units with size, material and diya safety tips.',
              imageUrl: `${baseOrigin}/images/mandir-blog/hero-floating-mandir.webp`,
              imageWidth: 1600,
              imageHeight: 900,
              imageAlt:
                'Illustrative minimalist floating wooden wall-mounted home mandir with soft warm backlighting, hanging brass bell, three idols, lit diya on a brass plate, and an open storage drawer below.',
              datePublished: '2026-12-29',
              dateModified: '2026-12-29',
              author: 'Ajay Verma',
            },
            '/blog/home-interior-mistakes-indian-homes-2027': {
              headline: '7 Home Interior Mistakes Indian Families Regret — and What They Cost to Fix in 2027',
              description:
                'Avoid 7 common Indian home interior mistakes—harsh 6500K lights, high TVs, bulky sofas, and more—with exact 2027 fixes, dimensions, and ₹ cost estimates.',
              imageUrl: `${baseOrigin}/images/mistakes-blog/indian-living-room-2027-warm-minimal-layout.webp`,
              imageWidth: 1344,
              imageHeight: 756,
              imageAlt:
                'Modern warm-beige Indian living room with a floating walnut TV console, eye-level TV, sheer floor-to-ceiling curtains, and warm 3000K floor lamp',
              datePublished: '2026-12-31',
              dateModified: '2026-12-31',
              author: 'Ajay Verma',
            },
          };

          const createArticleSchemaScript = (pathname: string, routeUrl: string) => {
            const article = articleSeo[pathname];
            if (!article) return '';
            const origin = new URL(routeUrl).origin;
            const blogPosting = {
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              '@id': `${routeUrl}#article`,
              headline: article.headline,
              description: article.description,
              image: {
                '@type': 'ImageObject',
                url: article.imageUrl,
                width: article.imageWidth,
                height: article.imageHeight,
              },
              datePublished: article.datePublished,
              dateModified: article.dateModified,
              author: {
                '@type': 'Person',
                name: article.author,
                url: `${origin}/about/`,
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': routeUrl,
              },
              url: routeUrl,
              publisher: {
                '@type': 'Organization',
                '@id': `${origin}/#organization`,
                name: 'Cinecore Interior Design',
                url: `${origin}/`,
                logo: {
                  '@type': 'ImageObject',
                  url: `${origin}/images/cinecore-secondary.webp`,
                  width: 1100,
                  height: 733,
                },
              },
              inLanguage: 'en-IN',
            };
            const jsonLd = JSON.stringify(blogPosting).replace(/</g, '\\u003c');
            return `<script type="application/ld+json" id="article-schema">${jsonLd}</script>`;
          };

          const serviceSchemaMeta: Record<string, { name: string; serviceType: string }> = {
            '/1-bhk-interior-design': {
              name: '1 BHK Interior Design in Jaipur',
              serviceType: '1 BHK home interior design',
            },
            '/2-bhk-interior-design': {
              name: '2 BHK Interior Design in Jaipur',
              serviceType: '2 BHK home interior design',
            },
            '/3-bhk-interior-design': {
              name: '3 BHK Interior Design in Jaipur',
              serviceType: '3 BHK home interior design',
            },
            '/4-bhk-interior-design': {
              name: '4 BHK Interior Design in Jaipur',
              serviceType: '4 BHK home interior design',
            },
            '/kitchen-interior-design': {
              name: 'Kitchen Interior Design in Jaipur',
              serviceType: 'Kitchen interior design',
            },
            '/bathroom-interior-design': {
              name: 'Bathroom Interior Design in Jaipur',
              serviceType: 'Bathroom design',
            },
            '/bedroom-interior-design': {
              name: 'Bedroom Interior Design in Jaipur',
              serviceType: 'Bedroom interior design',
            },
          };
          const routesWithHomeFaqs = new Set([
            '/',
            '/services',
            '/portfolio',
            '/kitchen-interior-design',
            '/bathroom-interior-design',
            '/bedroom-interior-design',
          ]);
          const createServiceSchemaScript = (pathname: string, routeUrl: string) => {
            const meta = serviceSchemaMeta[pathname];
            if (!meta) return '';
            const origin = new URL(routeUrl).origin;
            const service = {
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': `${routeUrl}#service`,
              name: meta.name,
              serviceType: meta.serviceType,
              description: routeSeo[pathname]?.description ?? '',
              url: routeUrl,
              areaServed: { '@type': 'City', name: 'Jaipur' },
              provider: { '@id': `${origin}/#jaipur-service` },
            };
            const jsonLd = JSON.stringify(service).replace(/</g, '\\u003c');
            return `<script type="application/ld+json" id="service-schema">${jsonLd}</script>`;
          };
          for (const routeUrl of routeUrls) {
            const route = new URL(routeUrl);
            const pathname = route.pathname.replace(/\/$/, '') || '/';
            const canonicalUrl = new URL(pathname === '/' ? '/' : `${pathname}/`, route.origin).href;
            if (pathname === '/') continue;

            const title = routeTitle(pathname);
            const description = routeSeo[pathname]?.description ?? 'Explore Cinecore interior design services for homes in Jaipur.';
            const articleMeta = articleSeo[pathname];
            let routeHtml = appHtml
              .replace(/\s*<link\s+rel="preload"\s+as="image"\s+href="\/images\/homeHeroMain-sm\.webp"[\s\S]*?\/>/i, '')
              .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
              .replace(/(<meta\s+name="description"\s+content=")[^"]+("\s*\/>)/, `$1${description}$2`)
              .replace(/(<link rel="canonical" href=")[^"]+(" \/>)/, `$1${canonicalUrl}$2`)
              .replace(/(property="og:url" content=")[^"]+(")/, `$1${canonicalUrl}$2`)
              .replace(/(property="og:title"\s+content=")[^"]+(")/, `$1${title}$2`)
              .replace(/(property="og:description"\s+content=")[^"]+(")/, `$1${description}$2`)
              .replace(/(name="twitter:title"\s+content=")[^"]+(")/, `$1${title}$2`)
              .replace(/(name="twitter:description"\s+content=")[^"]+(")/, `$1${description}$2`);
            if (pathname === '/thank-you') {
              routeHtml = routeHtml
                .replace(/(<meta\s+name="robots"\s+content=")[^"]+(")/, '$1noindex, follow$2')
                .replace(/(<meta\s+name="googlebot"\s+content=")[^"]+(")/, '$1noindex, follow$2');
            }
            if (!routesWithHomeFaqs.has(pathname)) {
              routeHtml = stripGlobalFaqSchema(routeHtml);
            }
            if (articleMeta) {
              const ogImageExtras = [
                `<meta property="og:image" content="${articleMeta.imageUrl}" />`,
                `<meta property="og:image:width" content="${articleMeta.imageWidth}" />`,
                `<meta property="og:image:height" content="${articleMeta.imageHeight}" />`,
                `<meta property="og:image:alt" content="${articleMeta.imageAlt}" />`,
                `<meta property="article:published_time" content="${articleMeta.datePublished}" />`,
                `<meta property="article:modified_time" content="${articleMeta.dateModified}" />`,
              ].join('\n    ');
              routeHtml = routeHtml
                .replace(/(property="og:type"\s+content=")[^"]+(")/, '$1article$2')
                .replace(/<meta\s+property="og:image"\s+content="[^"]+"\s*\/>/, ogImageExtras)
                .replace(/(name="twitter:image"\s+content=")[^"]+(")/, `$1${articleMeta.imageUrl}$2`);
            }
            const routeDir = path.join(distDir, pathname.slice(1));
            fs.mkdirSync(routeDir, {recursive: true});
            const breadcrumbScript = createBreadcrumbScript(pathname, canonicalUrl);
            const articleScript = createArticleSchemaScript(pathname, canonicalUrl);
            const serviceScript = createServiceSchemaScript(pathname, canonicalUrl);
            const htmlWithStructuredData = routeHtml.replace('</head>', `${breadcrumbScript}${articleScript}${serviceScript}</head>`);
            fs.writeFileSync(path.join(routeDir, 'index.html'), htmlWithStructuredData, 'utf8');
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

