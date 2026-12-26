import fs from 'node:fs/promises';
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import {Writable} from 'node:stream';
import React from 'react';
import {renderToPipeableStream, renderToString} from 'react-dom/server';
import react from '@vitejs/plugin-react';
import {createServer} from 'vite';

const projectRoot = process.cwd();
const distDir = path.join(projectRoot, 'dist');
const vite = await createServer({
  configFile: false,
  plugins: [react()],
  resolve: {alias: {'@': projectRoot}},
  server: {middlewareMode: true},
  appType: 'custom',
  logLevel: 'error',
});

async function findHtmlFiles(directory) {
  const entries = await fs.readdir(directory, {withFileTypes: true});
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await findHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }
  return files;
}

function renderAppToHtml(App, nonce) {
  return new Promise((resolve, reject) => {
    let settled = false;
    let didError = false;
    let stream;
    const timeout = setTimeout(() => {
      if (settled) return;
      settled = true;
      stream?.abort();
      reject(new Error('Timed out while waiting for a page, including lazy-loaded content, to render.'));
    }, 30000);

    const fail = (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      reject(error);
    };

    stream = renderToPipeableStream(React.createElement(App), {
      nonce,
      onAllReady() {
        const chunks = [];
        const output = new Writable({
          write(chunk, _encoding, callback) {
            chunks.push(Buffer.from(chunk));
            callback();
          },
        });
        output.on('error', fail);
        output.on('finish', () => {
          if (settled) return;
          settled = true;
          clearTimeout(timeout);
          if (didError) {
            reject(new Error('A page failed during server rendering. See the build log for the rendering error.'));
            return;
          }
          resolve(Buffer.concat(chunks).toString('utf8'));
        });
        stream.pipe(output);
      },
      onShellError: fail,
      onError(error) {
        didError = true;
        console.error('Static render error:', error);
      },
    });
  });
}

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function upsertHeadScript(html, id, data) {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<script\\s+type="application/ld\\+json"\\s+id="${escapedId}">[\\s\\S]*?<\\/script>`, 'i');
  html = html.replace(pattern, '');
  if (!data) return html;
  const tag = `<script type="application/ld+json" id="${id}">${serializeJsonLd(data)}</script>`;
  return html.replace('</head>', `${tag}</head>`);
}

function upsertHeadMetaProperty(html, property, content) {
  const escapedProp = property.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`\\s*<meta\\s+property="${escapedProp}"\\s+content="[^"]*"\\s*\\/?>`, 'gi');
  html = html.replace(pattern, '');
  if (!content) return html;
  const tag = `\n    <meta property="${property}" content="${escapeHtmlAttr(content)}" />`;
  return html.replace('</head>', `${tag}\n  </head>`);
}

try {
  const {default: App} = await vite.ssrLoadModule('/src/App.tsx');
  const {BLOG_POSTS} = await vite.ssrLoadModule('/src/data/blogData.ts');
  const {IMAGE_VARIANTS} = await vite.ssrLoadModule('/src/data/imageVariants.ts');
  const {
    SITE_ORIGIN,
    buildBlogBreadcrumbSchema,
    buildBlogFaqSchema,
    buildBlogPostingSchema,
    getBlogCanonicalUrl,
    getBlogImageUrl,
  } = await vite.ssrLoadModule('/src/lib/blogSeo.ts');
  const {buildAboutFaqSchema} = await vite.ssrLoadModule('/src/data/aboutFaqs.ts');
  const {buildTwoBhkFaqSchema} = await vite.ssrLoadModule('/src/data/twoBhkFaqs.ts');
  const blogPostsBySlug = new Map(BLOG_POSTS.map((post) => [post.id, post]));
  const htmlFiles = (await findHtmlFiles(distDir)).filter(
    (file) => path.resolve(file) !== path.resolve(distDir, '404.html'),
  );

  for (const htmlPath of htmlFiles) {
    const relativeDir = path.relative(distDir, path.dirname(htmlPath));
    const routePath = relativeDir
      ? '/' + relativeDir.split(path.sep).join('/') + '/'
      : '/';
    const previousWindow = globalThis.window;
    globalThis.window = {location: {pathname: routePath, hash: ''}};

    try {
      const nonce = randomBytes(18).toString('base64');
      await renderAppToHtml(App, nonce);
      const markup = renderToString(React.createElement(App));
      if (/<div\s+hidden\s+id="S:/i.test(markup)) {
        throw new Error('Prerendered output still contains a hidden Suspense fallback on ' + routePath);
      }
      const h1Count = (markup.match(/<h1/gi) || []).length;
      if (h1Count !== 1) {
        throw new Error('Expected exactly one H1 on ' + routePath + ', found ' + h1Count);
      }
      const imageTags = [...markup.matchAll(/<img[^>]*>/gi)].map((match) => match[0]);
      const missingAlt = imageTags.filter((tag) => !/alt=/i.test(tag));
      if (missingAlt.length > 0) {
        throw new Error('Found ' + missingAlt.length + ' image(s) without alt attributes on ' + routePath);
      }
      const inlineScriptTags = [...markup.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>/gi)].map((match) => match[0]);
      if (inlineScriptTags.some((tag) => !/\bnonce="/i.test(tag))) {
        throw new Error('Found an inline script without a CSP nonce on ' + routePath);
      }
      let html = await fs.readFile(htmlPath, 'utf8');
      let cspMetaCount = 0;
      html = html.replace(
        /(<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content=")([^"]*)(")/i,
        (_match, before, policy, after) => {
          cspMetaCount += 1;
          const updatedPolicy = policy.replace(
            /script-src\s+([^;]+)/i,
            (_directive, sources) => `script-src ${sources} 'nonce-${nonce}'`,
          );
          if (updatedPolicy === policy) {
            throw new Error('CSP script-src directive was not found on ' + routePath);
          }
          return before + updatedPolicy + after;
        },
      );
      if (cspMetaCount !== 1) {
        throw new Error('Expected exactly one CSP meta tag on ' + routePath);
      }

      // Sync blog article head metadata, hero preload, and schemas from blogData.ts
      const blogSlugMatch = routePath.match(/^\/blog\/([^/]+)\/$/);
      if (routePath === '/blog/' || blogSlugMatch) {
        html = html.replace(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,
          (fullMatch, rawJson) => {
            try {
              const parsed = JSON.parse(rawJson);
              if (Array.isArray(parsed['@graph'])) {
                parsed['@graph'] = parsed['@graph'].filter((node) => node['@type'] !== 'FAQPage');
                return `<script type="application/ld+json">${serializeJsonLd(parsed)}</script>`;
              }
            } catch {
              // Keep original script if parsing fails.
            }
            return fullMatch;
          },
        );
      }
      if (routePath === '/about/') {
        html = upsertHeadScript(html, 'faq-schema', buildAboutFaqSchema());
      }
      if (routePath === '/2-bhk-interior-design/') {
        html = upsertHeadScript(html, 'faq-schema', buildTwoBhkFaqSchema());
      }
      let cleanedMarkup = markup;
      const hoistedHeroSrcSet = new Set();

      if (blogSlugMatch) {
        const post = blogPostsBySlug.get(blogSlugMatch[1]);
        if (post) {
          const canonicalUrl = getBlogCanonicalUrl(post.id, SITE_ORIGIN);
          const imageUrl = getBlogImageUrl(post.image, SITE_ORIGIN);
          const variant = IMAGE_VARIANTS[post.image];
          const heroWidth = variant?.width ?? 1600;
          const heroHeight = variant?.height ?? 900;

          html = upsertHeadMetaProperty(html, 'og:type', 'article');
          html = upsertHeadMetaProperty(html, 'og:image', imageUrl);
          html = upsertHeadMetaProperty(html, 'og:image:width', String(heroWidth));
          html = upsertHeadMetaProperty(html, 'og:image:height', String(heroHeight));
          html = upsertHeadMetaProperty(html, 'og:image:alt', post.imageAlt);
          html = upsertHeadMetaProperty(html, 'article:published_time', post.datePublished ?? null);
          html = upsertHeadMetaProperty(html, 'article:modified_time', post.dateModified ?? null);

          html = html.replace(
            /\s*<link\s+rel="preload"\s+as="image"\s+data-blog-hero[^>]*\/?>/gi,
            '',
          );
          const srcSetValue = variant?.smSrc
            ? `${variant.smSrc} ${variant.smWidth}w, ${post.image} ${heroWidth}w`
            : '';
          if (srcSetValue) hoistedHeroSrcSet.add(srcSetValue);
          const srcSetAttr = srcSetValue
            ? ` imagesrcset="${escapeHtmlAttr(srcSetValue)}" imagesizes="(max-width: 860px) 92vw, 860px"`
            : '';
          const heroPreloadTag = `\n    <link rel="preload" as="image" data-blog-hero href="${escapeHtmlAttr(post.image)}"${srcSetAttr} type="image/webp" fetchpriority="high" referrerpolicy="no-referrer" />`;
          html = html.replace('</head>', `${heroPreloadTag}\n  </head>`);

          html = upsertHeadScript(
            html,
            'breadcrumb-schema',
            buildBlogBreadcrumbSchema(post.title, canonicalUrl, SITE_ORIGIN),
          );
          html = upsertHeadScript(
            html,
            'article-schema',
            buildBlogPostingSchema(post, canonicalUrl, imageUrl, heroWidth, heroHeight, SITE_ORIGIN),
          );
          html = upsertHeadScript(
            html,
            'faq-schema',
            buildBlogFaqSchema(post.faqs),
          );
        }
      }

      // Move React 19 hoisted image preload tags from <div id="root"> into <head>,
      // dropping any duplicate hero preload already emitted via data-blog-hero.
      if (routePath === '/blog/' || blogSlugMatch) {
        const hoistedTags = [];
        cleanedMarkup = cleanedMarkup.replace(
          /<link\s+rel="preload"\s+as="image"[^>]*\/?>/gi,
          (tag) => {
            const srcSetMatch = tag.match(/imageSrcSet="([^"]+)"/i);
            const hrefMatch = tag.match(/href="([^"]+)"/i);
            if (srcSetMatch && hoistedHeroSrcSet.has(srcSetMatch[1])) {
              return '';
            }
            if (hrefMatch && html.includes(`href="${hrefMatch[1]}"`)) {
              return '';
            }
            hoistedTags.push(
              tag
                .replace(/imageSrcSet=/gi, 'imagesrcset=')
                .replace(/imageSizes=/gi, 'imagesizes=')
                .replace(/fetchPriority=/gi, 'fetchpriority=')
                .replace(/referrerPolicy=/gi, 'referrerpolicy=')
                .replace(/\/>$/, ' />'),
            );
            return '';
          },
        );
        if (hoistedTags.length > 0) {
          html = html.replace(
            '</head>',
            `    ${hoistedTags.join('\n    ')}\n  </head>`,
          );
        }
      }

      const rootPattern = /<div id="root"><\/div>/;
      if (!rootPattern.test(html)) {
        throw new Error('Could not find an empty app root in ' + path.relative(distDir, htmlPath));
      }
      await fs.writeFile(
        htmlPath,
        html.replace(rootPattern, '<div id="root">' + cleanedMarkup + '</div>'),
        'utf8',
      );
      console.log('Prerendered ' + routePath);
    } finally {
      if (previousWindow === undefined) delete globalThis.window;
      else globalThis.window = previousWindow;
    }
  }
} finally {
  await vite.close();
}
