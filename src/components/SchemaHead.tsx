import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface HeadMetaProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLdGraph?: Record<string, unknown>[];
}

export function getOgImageForPath(cleanPath: string): string {
  if (
    cleanPath === '/75-attendance-calculator/' ||
    cleanPath === '/bunk-calculator/' ||
    cleanPath === '/attendance-percentage-kaise-nikale/'
  ) {
    return '/og/og-75-rule.png';
  }
  if (
    cleanPath.includes('saveetha') ||
    cleanPath.includes('srm') ||
    cleanPath.includes('vit') ||
    cleanPath.includes('kl-university') ||
    cleanPath.includes('lpu') ||
    cleanPath.includes('university-attendance')
  ) {
    return '/og/og-university.png';
  }
  if (cleanPath.includes('excel') || cleanPath.includes('employee-hr')) {
    return '/og/og-excel-hr.png';
  }
  if (cleanPath.startsWith('/blog')) {
    return '/og/og-blog.png';
  }
  if (
    cleanPath === '/about/' ||
    cleanPath === '/methodology/' ||
    cleanPath === '/contact/' ||
    cleanPath === '/privacy-policy/' ||
    cleanPath === '/terms/' ||
    cleanPath === '/disclaimer/' ||
    cleanPath === '/write-for-us/' ||
    cleanPath === '/sitemap/'
  ) {
    return '/og/og-trust.png';
  }
  return '/og/og-calculator.png';
}

export function buildGlobalEntityNodes(): Record<string, unknown>[] {
  const base = SITE_CONFIG.domain;
  return [
    {
      '@type': 'Organization',
      '@id': `${base}/#organization`,
      name: SITE_CONFIG.brandName,
      url: `${base}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${base}/favicon.svg`,
      },
      founder: {
        '@type': 'Person',
        '@id': `${base}/#founder`,
        name: SITE_CONFIG.authorName,
        jobTitle: SITE_CONFIG.authorRole,
        url: `${base}/about/`,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        email: SITE_CONFIG.editorialEmail,
        contactType: 'customer support',
        availableLanguage: ['English', 'Hindi'],
      },
      sameAs: [`${base}/about/`, `${base}/write-for-us/`],
    },
    {
      '@type': 'WebSite',
      '@id': `${base}/#website`,
      url: `${base}/`,
      name: SITE_CONFIG.brandName,
      publisher: { '@id': `${base}/#organization` },
      inLanguage: 'en',
    },
  ];
}

function setMetaTag(attrName: 'name' | 'property', key: string, value: string): void {
  let el = document.querySelector(`meta[${attrName}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

/**
 * Updates document metadata on client route transitions and supplies SSR head context.
 */
export function usePageHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage,
  jsonLdGraph,
}: HeadMetaProps): void {
  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${SITE_CONFIG.domain}${cleanPath}`;
  const resolvedOgImage = `${SITE_CONFIG.domain}${ogImage || getOgImageForPath(cleanPath)}`;

  useEffect(() => {
    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:site_name', SITE_CONFIG.brandName);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:image', resolvedOgImage);
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:image:alt', title);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', resolvedOgImage);
    setMetaTag('name', 'twitter:image:alt', title);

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
    const combinedGraph = [...buildGlobalEntityNodes(), ...(jsonLdGraph || [])];
    const script = document.createElement('script');
    script.id = 'ld-json-graph';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': combinedGraph,
    });
    document.head.appendChild(script);
  }, [title, description, canonicalUrl, ogType, resolvedOgImage, jsonLdGraph]);
}

export function buildHeadHtmlString({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage,
  jsonLdGraph,
}: HeadMetaProps): string {
  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${SITE_CONFIG.domain}${cleanPath}`;
  const resolvedOgImage = `${SITE_CONFIG.domain}${ogImage || getOgImageForPath(cleanPath)}`;
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const combinedGraph = [...buildGlobalEntityNodes(), ...(jsonLdGraph || [])];
  const ld = `<script id="ld-json-graph" type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': combinedGraph,
  })}</script>`;

  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${esc(canonicalUrl)}" />
<meta property="og:site_name" content="${esc(SITE_CONFIG.brandName)}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${esc(canonicalUrl)}" />
<meta property="og:type" content="${ogType}" />
<meta property="og:image" content="${esc(resolvedOgImage)}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(title)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${esc(resolvedOgImage)}" />
<meta name="twitter:image:alt" content="${esc(title)}" />
${ld}`;
}
