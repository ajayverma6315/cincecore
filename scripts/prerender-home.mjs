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

try {
  const {default: App} = await vite.ssrLoadModule('/src/App.tsx');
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
      const rootPattern = /<div id="root"><\/div>/;
      if (!rootPattern.test(html)) {
        throw new Error('Could not find an empty app root in ' + path.relative(distDir, htmlPath));
      }
      await fs.writeFile(
        htmlPath,
        html.replace(rootPattern, '<div id="root">' + markup + '</div>'),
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
