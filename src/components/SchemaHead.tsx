import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface HeadMetaProps {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLdGraph?: Record<string, unknown>[];
}

/**
 * Updates document metadata on client route transitions and supplies SSR head context.
 */
export function usePageHead({ title, description, canonicalPath, jsonLdGraph }: HeadMetaProps): void {
  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${SITE_CONFIG.domain}${cleanPath}`;

  useEffect(() => {
    document.title = title;
    let descEl = document.querySelector('meta[name="description"]');
    if (!descEl) {
      descEl = document.createElement('meta');
      descEl.setAttribute('name', 'description');
      document.head.appendChild(descEl);
    }
    descEl.setAttribute('content', description);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const existingScript = document.getElementById('ld-json-graph');
    if (existingScript) {
      existingScript.remove();
    }
    if (jsonLdGraph && jsonLdGraph.length > 0) {
      const script = document.createElement('script');
      script.id = 'ld-json-graph';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': jsonLdGraph,
      });
      document.head.appendChild(script);
    }
  }, [title, description, canonicalUrl, jsonLdGraph]);
}

export function buildHeadHtmlString({ title, description, canonicalPath, jsonLdGraph }: HeadMetaProps): string {
  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${SITE_CONFIG.domain}${cleanPath}`;
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const ld =
    jsonLdGraph && jsonLdGraph.length > 0
      ? `<script id="ld-json-graph" type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': jsonLdGraph,
        })}</script>`
      : '';

  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${esc(canonicalUrl)}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${esc(canonicalUrl)}" />
<meta property="og:type" content="website" />
${ld}`;
}
