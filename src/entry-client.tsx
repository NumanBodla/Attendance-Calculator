import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { preloadBlogData } from './pages/BlogPostRoute';
import { preloadSecondaryForPath } from './pages/LazySecondaryRoutes';
import './styles/global.css';

async function bootstrap(): Promise<void> {
  const path = window.location.pathname;
  const isBlogArticle = path.startsWith('/blog/') && path !== '/blog/';

  if (isBlogArticle) {
    await preloadBlogData();
  } else {
    await preloadSecondaryForPath(path);
  }

  const container = document.getElementById('root')!;
  const tree = (
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );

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
}

bootstrap();
