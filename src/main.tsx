import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}

// The display font is preloaded in HTML, then applied after the first render so
// its external stylesheet cannot delay the initial page paint.
const fontStylesheet = document.querySelector<HTMLLinkElement>(
  'link[data-font-stylesheet]',
);
if (fontStylesheet) {
  window.setTimeout(() => {
    fontStylesheet.rel = 'stylesheet';
  }, 0);
}

