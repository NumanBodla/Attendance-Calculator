import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FileCode2, Calculator, BookOpen, ShieldCheck } from 'lucide-react';
import { CALCULATOR_PAGES } from '../data/calculators';
import { BLOG_META } from '../data/blogMeta';
import { SITE_CONFIG, TRUST_PAGES } from '../data/siteConfig';
import { usePageHead } from '../components/SchemaHead';

export const HtmlSitemapPage: React.FC = () => {
  const jsonLdGraph = useMemo(
    () => [
      {
        '@type': 'WebPage',
        name: 'HTML Sitemap — All Attendance Calculators & Guides',
        url: `${SITE_CONFIG.domain}/sitemap/`,
        datePublished: '2026-12-01',
        dateModified: '2026-12-25',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'HTML Sitemap', item: `${SITE_CONFIG.domain}/sitemap/` },
        ],
      },
    ],
    []
  );

  usePageHead({
    title: 'HTML Sitemap — All Calculators, Guides & XML Sitemaps',
    description:
      'Complete crawlable HTML sitemap linking to all 15 attendance calculators, 22+ SEO guides, trust pages, Write For Us, Terms, and XML Sitemaps.',
    canonicalPath: '/sitemap/',
    jsonLdGraph,
  });

  const coreAndGoal = CALCULATOR_PAGES.slice(0, 5);
  const uniExcelHr = CALCULATOR_PAGES.slice(5);

  return (
    <main>
      <section id="hero" className="hero-section pattern-graph-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb-nav">
            <ol className="breadcrumb-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" style={{ fontWeight: 700 }}>
                HTML Sitemap
              </li>
            </ol>
          </nav>

          <h1>HTML Sitemap — All Attendance Calculators &amp; Guides</h1>
          <p className="hero-subtitle">
            Browse every calculator, university tool, spreadsheet generator, blog guide, and policy
            page across {SITE_CONFIG.brandName}.
          </p>

          {/* Prominent XML Sitemap Banner inside top hero */}
          <div
            className="ui-card"
            style={{
              marginTop: 18,
              borderColor: 'var(--brand-primary)',
              background: '#FFFFFF',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: 'var(--brand-primary)' }}>
                  <FileCode2 size={19} />
                  <span>Search Engines, Crawlers &amp; AI Agents</span>
                </div>
                <p style={{ margin: '4px 0 0', color: 'var(--text-body)', fontSize: '0.93rem' }}>
                  Inspect our structured XML Sitemap Index, image sitemap, and LLM markdown directory:
                </p>
              </div>
              <a href="/sitemap.xml" className="btn btn-primary btn-sm">
                View XML Sitemap Index (sitemap.xml)
              </a>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
              <a href="/sitemap.xml" className="eeat-pill" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                /sitemap.xml
              </a>
              <a href="/sitemap-pages.xml" className="eeat-pill" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                /sitemap-pages.xml
              </a>
              <a href="/sitemap-calculators.xml" className="eeat-pill" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                /sitemap-calculators.xml
              </a>
              <a href="/sitemap-blog.xml" className="eeat-pill" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                /sitemap-blog.xml
              </a>
              <a href="/sitemap-images.xml" className="eeat-pill" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                /sitemap-images.xml
              </a>
              <a href="/llms.txt" className="eeat-pill" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                /llms.txt
              </a>
              <a href="/llms-full.txt" className="eeat-pill" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                /llms-full.txt
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="cards-grid-3">
            {/* Column 1: Core & Goal Calculators */}
            <div className="ui-card" id="calculators">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--brand-primary)', marginBottom: 10 }}>
                <Calculator size={19} />
                <h2 style={{ margin: 0, fontSize: '1.22rem' }}>Core &amp; Goal Calculators</h2>
              </div>
              <ul style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 8 }}>
                {coreAndGoal.map((c) => (
                  <li key={c.slug}>
                    <Link to={c.slug} style={{ fontWeight: 700 }}>
                      {c.shortName}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 style={{ marginTop: 22 }}>Trust, Contributor &amp; Legal Pages</h3>
              <ul style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 8 }}>
                {TRUST_PAGES.map((t) => (
                  <li key={t.to}>
                    <Link to={t.to} style={{ fontWeight: 600 }}>
                      {t.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: University, Excel & HR Tools */}
            <div className="ui-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--brand-coral)', marginBottom: 10 }}>
                <ShieldCheck size={19} />
                <h2 style={{ margin: 0, fontSize: '1.22rem' }}>University, Excel &amp; HR Tools</h2>
              </div>
              <ul style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 8 }}>
                {uniExcelHr.map((c) => (
                  <li key={c.slug}>
                    <Link to={c.slug} style={{ fontWeight: 700 }}>
                      {c.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: All 22+ Blog Guides */}
            <div className="ui-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--brand-primary)', marginBottom: 10 }}>
                <BookOpen size={19} />
                <h2 style={{ margin: 0, fontSize: '1.22rem' }}>Blog Guides ({BLOG_META.length})</h2>
              </div>
              <ul style={{ paddingLeft: 18, margin: 0, display: 'grid', gap: 8 }}>
                <li>
                  <Link to="/blog/" style={{ fontWeight: 800, color: 'var(--brand-coral)' }}>
                    Blog Hub &amp; Category Filters
                  </Link>
                </li>
                {BLOG_META.map((b) => (
                  <li key={b.slug}>
                    <Link to={b.slug}>{b.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
