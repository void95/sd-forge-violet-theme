import { consola } from 'consola';
import { createRoot } from 'react-dom/client';

import Page from './app/page';

if (window.global === undefined) window.global = window;

// `?nolobe` (or upstream's `?dev`) starts plain Forge, e.g. to compare performance
const query = new URLSearchParams(window.location.search);
const skipLoad = query.has('nolobe') || (query.has('dev') && process.env.NODE_ENV === 'production');

const mount = () => {
  if (document.querySelector('#root')) return;
  consola.start(`🤯 Violet Theme load in ${process.env.NODE_ENV}`);
  const root = document.createElement('div');
  root.setAttribute('id', 'root');
  try {
    gradioApp()?.append(root);
  } catch {
    document.querySelector('gradio-app')?.append(root);
  }
  const client = createRoot(root);
  client.render(<Page />);
};

if (!skipLoad) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
}
