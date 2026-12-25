import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/global.css';

const container = document.getElementById('root')!;
const tree = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Only hydrate if SSG actually injected pre-rendered markup (not the <!--app-html--> placeholder)
const hasPreRenderedHtml =
  container.children.length > 0 && !container.innerHTML.includes('<!--app-html-->');

if (hasPreRenderedHtml) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => undefined);
  });
}
