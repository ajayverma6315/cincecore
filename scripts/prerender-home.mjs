import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import react from '@vitejs/plugin-react';
import { createServer } from 'vite';

const projectRoot = process.cwd();
const vite = await createServer({
  configFile: false,
  plugins: [react()],
  resolve: { alias: { '@': projectRoot } },
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const markup = renderToString(React.createElement(App));
  const indexPath = path.join(projectRoot, 'dist', 'index.html');
  const html = await fs.readFile(indexPath, 'utf8');

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not find the empty app root in dist/index.html.');
  }

  await fs.writeFile(
    indexPath,
    html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`),
    'utf8',
  );
} finally {
  await vite.close();
}

