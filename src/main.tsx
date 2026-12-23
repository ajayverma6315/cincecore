import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}

// Activate the preloaded Google Fonts stylesheet immediately without an
// artificial macrotask delay; metric-matched @font-face fallbacks prevent CLS.
const fontStylesheet = document.querySelector<HTMLLinkElement>(
  'link[data-font-stylesheet]',
);
if (fontStylesheet) {
  fontStylesheet.rel = 'stylesheet';
}

