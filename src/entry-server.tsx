import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { CALCULATOR_MAP } from './data/calculators';
import { BLOG_MAP } from './data/blogs';
import { SITE_CONFIG } from './data/siteConfig';
import { setBlogBundleSync } from './pages/BlogPostRoute';
import { setSecondaryModulesSync } from './pages/LazySecondaryRoutes';
import { BlogHubPage } from './pages/BlogHubPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { WriteForUsPage } from './pages/WriteForUsPage';
import { HtmlSitemapPage } from './pages/HtmlSitemapPage';
import { TrustPage } from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { buildHeadHtmlString } from './components/SchemaHead';
import { buildCalculatorJsonLd } from './pages/CalculatorLandingPage';
import { buildBlogJsonLd } from './pages/BlogPostPage';

// Supply full blog data and secondary pages synchronously during SSR/SSG pre-rendering
setBlogBundleSync({
  blogMap: BLOG_MAP,
  BlogPostPage,
  NotFoundPage,
});
setSecondaryModulesSync({
  BlogHubPage,
  WriteForUsPage,
  HtmlSitemapPage,
  TrustPage,
  NotFoundPage,
});

export function getHeadForRoute(routePath: string): string {
  const normalized = routePath === '/' ? '/' : routePath.endsWith('/') ? routePath : `${routePath}/`;

  if (normalized === '/404/' || normalized === '/404.html/') {
    const baseHead = buildHeadHtmlString({
      title: 'Page Not Found (404) — AttendancePulse',
      description:
        'The page you requested could not be found. Open our interactive Attendance Calculator, 75% Rule tool, University Calculators, or HTML Sitemap.',
      canonicalPath: '/404.html',
      jsonLdGraph: [{ '@type': 'WebPage', name: '404 Page Not Found', url: `${SITE_CONFIG.domain}/404.html` }],
    });
    return `<meta name="robots" content="noindex, follow" />\n${baseHead}`;
  }

  const calc = CALCULATOR_MAP[normalized];
  if (calc) {
    return buildHeadHtmlString({
      title: calc.metaTitle,
      description: calc.metaDescription,
      canonicalPath: calc.slug,
      jsonLdGraph: buildCalculatorJsonLd(calc),
    });
  }

  const blog = BLOG_MAP[normalized];
  if (blog) {
    return buildHeadHtmlString({
      title: blog.metaTitle,
      description: blog.metaDescription,
      canonicalPath: blog.slug,
      ogType: 'article',
      jsonLdGraph: buildBlogJsonLd(blog),
    });
  }

  if (normalized === '/blog/') {
    return buildHeadHtmlString({
      title: 'Attendance Guides & Blog — 22+ Rule & Excel Articles',
      description:
        'Browse 22+ guides covering 75% attendance rules, safe bunk formulas, Saveetha, SRM, VIT, KLU, LPU policies, Excel COUNTIF formulas, and HR payroll.',
      canonicalPath: '/blog/',
      jsonLdGraph: [
        { '@type': 'CollectionPage', name: 'Attendance Guides & Blog Hub', url: `${SITE_CONFIG.domain}/blog/` },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog Guides', item: `${SITE_CONFIG.domain}/blog/` },
          ],
        },
      ],
    });
  }

  if (normalized === '/write-for-us/') {
    return buildHeadHtmlString({
      title: 'Write For Us — Contribute Guides | AttendancePulse',
      description: `Submit guest articles on college attendance rules, CBSE/ICSE school registers, Excel formulas, or HR payroll operations. Pitch ${SITE_CONFIG.editorialEmail}.`,
      canonicalPath: '/write-for-us/',
      jsonLdGraph: [
        {
          '@type': 'WebPage',
          name: 'Write For Us',
          url: `${SITE_CONFIG.domain}/write-for-us/`,
          datePublished: '2026-12-01',
          dateModified: '2026-12-24',
          author: { '@id': `${SITE_CONFIG.domain}/#founder` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Write For Us', item: `${SITE_CONFIG.domain}/write-for-us/` },
          ],
        },
      ],
    });
  }

  if (normalized === '/sitemap/') {
    return buildHeadHtmlString({
      title: 'HTML Sitemap — All Calculators, Guides & XML Sitemaps',
      description:
        'Complete crawlable HTML sitemap linking to all 15 attendance calculators, 22+ SEO guides, trust pages, Write For Us, Terms, and XML Sitemaps.',
      canonicalPath: '/sitemap/',
      jsonLdGraph: [
        { '@type': 'WebPage', name: 'HTML Sitemap', url: `${SITE_CONFIG.domain}/sitemap/` },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'HTML Sitemap', item: `${SITE_CONFIG.domain}/sitemap/` },
          ],
        },
      ],
    });
  }

  const trustMeta: Record<string, { title: string; desc: string; name: string; updated: string }> = {
    '/about/': {
      title: 'About AttendancePulse — Mission, Team & Standards',
      desc: 'Meet Numan Shah and learn how AttendancePulse builds verified, privacy-first attendance calculators for schools, universities, Excel, and HR teams.',
      name: 'About Us',
      updated: '2026-12-25',
    },
    '/methodology/': {
      title: 'Formula & Rounding Methodology — Exact Math Explained',
      desc: 'Transparent documentation of AttendancePulse calculation formulas, Math.ceil recovery rounding, Math.floor bunk limits, and edge-case rules.',
      name: 'Methodology',
      updated: '2026-12-25',
    },
    '/contact/': {
      title: 'Contact AttendancePulse — Support & Campus Rules',
      desc: 'Contact founder Numan Shah at mnumanbodla786@gmail.com to request university presets, report formula issues, or submit educational guides.',
      name: 'Contact Us',
      updated: '2026-12-24',
    },
    '/privacy-policy/': {
      title: 'Privacy Policy — Zero Server Data | AttendancePulse',
      desc: 'Read the AttendancePulse Privacy Policy: all calculator inputs stay 100% client-side in your browser, plus transparent disclosure of analytics tags.',
      name: 'Privacy Policy',
      updated: '2026-12-25',
    },
    '/terms/': {
      title: 'Terms of Service — Usage Rules & Disclaimers',
      desc: 'Review the Terms of Service for AttendancePulse (www.attendancecalculators.online): acceptable use, educational nature, and liability limits.',
      name: 'Terms of Service',
      updated: '2026-12-25',
    },
    '/disclaimer/': {
      title: 'Academic & Policy Disclaimer — AttendancePulse',
      desc: 'Important educational disclaimer: university, CBSE/ICSE board, and corporate HR attendance policies vary by semester circular and official ERP logs.',
      name: 'Disclaimer',
      updated: '2026-12-23',
    },
  };

  const tm = trustMeta[normalized] || {
    title: 'AttendancePulse — Online Attendance Calculator Suite',
    desc: 'Free online attendance calculator, 75% rule planner, and guides for students, teachers, Excel users, and HR payroll teams.',
    name: 'Page',
    updated: '2026-12-25',
  };

  return buildHeadHtmlString({
    title: tm.title,
    description: tm.desc,
    canonicalPath: normalized,
    jsonLdGraph: [
      {
        '@type': 'WebPage',
        name: tm.title,
        url: `${SITE_CONFIG.domain}${normalized}`,
        datePublished: '2026-12-01',
        dateModified: tm.updated,
        author: { '@id': `${SITE_CONFIG.domain}/#founder` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
          { '@type': 'ListItem', position: 2, name: tm.name, item: `${SITE_CONFIG.domain}${normalized}` },
        ],
      },
    ],
  });
}

export function render(url: string): { html: string; head: string } {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
  const head = getHeadForRoute(url);
  return { html, head };
}
