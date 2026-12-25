import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { CALCULATOR_MAP } from './data/calculators';
import { BLOG_MAP } from './data/blogs';
import { SITE_CONFIG } from './data/siteConfig';
import { buildHeadHtmlString } from './components/SchemaHead';
import { buildCalculatorJsonLd } from './pages/CalculatorLandingPage';
import { buildBlogJsonLd } from './pages/BlogPostPage';

export function getHeadForRoute(routePath: string): string {
  const normalized = routePath === '/' ? '/' : routePath.endsWith('/') ? routePath : `${routePath}/`;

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
      jsonLdGraph: buildBlogJsonLd(blog),
    });
  }

  if (normalized === '/blog/') {
    return buildHeadHtmlString({
      title: 'Attendance Guides & Blog Hub — 22+ Rule, Excel & University Articles',
      description:
        'Browse 22+ practical guides covering 75% attendance rules, safe bunk formulas, Saveetha/SRM/VIT/KLU/LPU policies, Excel COUNTIF formulas, and HR payroll.',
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
      title: 'Write For Us — Contribute Academic, Excel & HR Guides | AttendancePulse',
      description: `Submit guest articles on college attendance rules, CBSE/ICSE school policies, Excel/Google Sheets formulas, or HR payroll operations. Contact ${SITE_CONFIG.editorialEmail}.`,
      canonicalPath: '/write-for-us/',
      jsonLdGraph: [
        { '@type': 'WebPage', name: 'Write For Us', url: `${SITE_CONFIG.domain}/write-for-us/` },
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
      title: 'HTML Sitemap — All Attendance Calculators, Guides & XML Sitemaps',
      description:
        'Complete crawlable HTML sitemap linking to all 15 attendance calculators, 22+ SEO guides, trust pages, Write For Us, and XML Sitemap Index.',
      canonicalPath: '/sitemap/',
      jsonLdGraph: [
        { '@type': 'WebPage', name: 'HTML Sitemap', url: `${SITE_CONFIG.domain}/sitemap/` },
      ],
    });
  }

  const trustMeta: Record<string, { title: string; desc: string }> = {
    '/about/': {
      title: 'About AttendancePulse — Mission, Editorial Standards & Tools',
      desc: 'Learn about AttendancePulse, our mission to help students, teachers, Excel builders, and HR teams calculate attendance accurately.',
    },
    '/methodology/': {
      title: 'Formula & Rounding Methodology — How We Calculate Exact Attendance',
      desc: 'Transparent documentation of AttendancePulse rounding rules (Math.ceil for recovery, Math.floor for safe bunks).',
    },
    '/contact/': {
      title: 'Contact Us — Corrections, University Presets & Partnerships',
      desc: `Contact the AttendancePulse team at ${SITE_CONFIG.editorialEmail} for university rule updates or guest posts.`,
    },
    '/privacy-policy/': {
      title: 'Privacy Policy — 100% Client-Side Attendance Calculator',
      desc: 'AttendancePulse runs all calculations 100% client-side in your browser memory and localStorage.',
    },
    '/disclaimer/': {
      title: 'Academic & Policy Disclaimer — AttendancePulse',
      desc: 'Educational disclaimer: verify official detention, condonation, and payroll figures against your institution ERP.',
    },
  };

  const tm = trustMeta[normalized] || {
    title: 'AttendancePulse — Online Attendance Calculator Suite',
    desc: 'Free online attendance calculator, 75% rule planner, and guides.',
  };

  return buildHeadHtmlString({
    title: tm.title,
    description: tm.desc,
    canonicalPath: normalized,
    jsonLdGraph: [{ '@type': 'WebPage', name: tm.title, url: `${SITE_CONFIG.domain}${normalized}` }],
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
