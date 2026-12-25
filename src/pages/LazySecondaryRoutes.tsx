import React, { useEffect, useState } from 'react';
import type { BlogHubPage } from './BlogHubPage';
import type { WriteForUsPage } from './WriteForUsPage';
import type { HtmlSitemapPage } from './HtmlSitemapPage';
import type { TrustPage } from './TrustPages';
import type { NotFoundPage } from './NotFoundPage';

type SecondaryModules = {
  BlogHubPage: typeof BlogHubPage;
  WriteForUsPage: typeof WriteForUsPage;
  HtmlSitemapPage: typeof HtmlSitemapPage;
  TrustPage: typeof TrustPage;
  NotFoundPage: typeof NotFoundPage;
};

let cachedSecondary: Partial<SecondaryModules> = {};

export function setSecondaryModulesSync(mods: SecondaryModules): void {
  cachedSecondary = mods;
}

export async function preloadSecondaryForPath(pathname: string): Promise<void> {
  const clean = pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (clean === '/blog/' && !cachedSecondary.BlogHubPage) {
    const m = await import('./BlogHubPage');
    cachedSecondary.BlogHubPage = m.BlogHubPage;
  } else if (clean === '/write-for-us/' && !cachedSecondary.WriteForUsPage) {
    const m = await import('./WriteForUsPage');
    cachedSecondary.WriteForUsPage = m.WriteForUsPage;
  } else if (clean === '/sitemap/' && !cachedSecondary.HtmlSitemapPage) {
    const m = await import('./HtmlSitemapPage');
    cachedSecondary.HtmlSitemapPage = m.HtmlSitemapPage;
  } else if (
    ['/about/', '/methodology/', '/contact/', '/privacy-policy/', '/terms/', '/disclaimer/'].includes(clean) &&
    !cachedSecondary.TrustPage
  ) {
    const m = await import('./TrustPages');
    cachedSecondary.TrustPage = m.TrustPage;
  } else if (!cachedSecondary.NotFoundPage) {
    const m = await import('./NotFoundPage');
    cachedSecondary.NotFoundPage = m.NotFoundPage;
  }
}

function useDynamicComponent<K extends keyof SecondaryModules>(
  key: K,
  loader: () => Promise<SecondaryModules[K]>
): SecondaryModules[K] | null {
  const [Comp, setComp] = useState<SecondaryModules[K] | null>(
    () => cachedSecondary[key] || null
  );
  useEffect(() => {
    if (!Comp) {
      loader().then((Loaded) => {
        cachedSecondary[key] = Loaded;
        setComp(() => Loaded);
      });
    }
  }, [Comp, key, loader]);
  return Comp;
}

export const LazyBlogHubRoute: React.FC = () => {
  const Comp = useDynamicComponent('BlogHubPage', async () => (await import('./BlogHubPage')).BlogHubPage);
  return Comp ? <Comp /> : <div style={{ minHeight: 320 }} />;
};

export const LazyWriteForUsRoute: React.FC = () => {
  const Comp = useDynamicComponent('WriteForUsPage', async () => (await import('./WriteForUsPage')).WriteForUsPage);
  return Comp ? <Comp /> : <div style={{ minHeight: 320 }} />;
};

export const LazySitemapRoute: React.FC = () => {
  const Comp = useDynamicComponent('HtmlSitemapPage', async () => (await import('./HtmlSitemapPage')).HtmlSitemapPage);
  return Comp ? <Comp /> : <div style={{ minHeight: 320 }} />;
};

export const LazyTrustRoute: React.FC<{
  kind: 'about' | 'methodology' | 'contact' | 'privacy' | 'terms' | 'disclaimer';
}> = ({ kind }) => {
  const Comp = useDynamicComponent('TrustPage', async () => (await import('./TrustPages')).TrustPage);
  return Comp ? <Comp kind={kind} /> : <div style={{ minHeight: 320 }} />;
};

export const LazyNotFoundRoute: React.FC = () => {
  const Comp = useDynamicComponent('NotFoundPage', async () => (await import('./NotFoundPage')).NotFoundPage);
  return Comp ? <Comp /> : <div style={{ minHeight: 320 }} />;
};
