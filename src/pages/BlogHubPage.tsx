import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, PenLine } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS, BlogCategory } from '../data/blogs';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageHead } from '../components/SchemaHead';

export const BlogHubPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<'All' | BlogCategory>('All');

  const jsonLdGraph = useMemo(
    () => [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog Guides', item: `${SITE_CONFIG.domain}/blog/` },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'Attendance Guides & Blog Hub',
        url: `${SITE_CONFIG.domain}/blog/`,
      },
    ],
    []
  );

  usePageHead({
    title: 'Attendance Guides & Blog Hub — 22+ Rule, Excel & University Articles',
    description:
      'Browse 22+ practical guides covering 75% attendance rules, safe bunk formulas, Saveetha/SRM/VIT/KLU/LPU policies, Excel COUNTIF formulas, and HR payroll.',
    canonicalPath: '/blog/',
    jsonLdGraph,
  });

  const filtered =
    selectedCat === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCat);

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
                Blog Guides Hub
              </li>
            </ol>
          </nav>
          <h1>Attendance Guides &amp; Policy Blog Hub (22+ Complete Guides)</h1>
          <p className="hero-subtitle">
            Actionable tutorials on 75%–85% college rules, university condonation, CBSE/ICSE school
            registers, Excel/Google Sheets formulas, SQL/PHP/Java code, and 21–20 HR payroll cycles.
          </p>

          <div className="mode-pills" style={{ marginTop: 18, marginBottom: 0 }}>
            <button
              type="button"
              className={`mode-pill ${selectedCat === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedCat('All')}
            >
              All ({BLOG_POSTS.length})
            </button>
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`mode-pill ${selectedCat === cat ? 'active' : ''}`}
                onClick={() => setSelectedCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="cards-grid-3">
            {filtered.map((post) => (
              <article key={post.slug} className="ui-card blog-card">
                <Link to={post.slug} className="blog-card-main-link">
                  <div className="blog-thumb-wrap">
                    <img
                      src={post.featuredImage}
                      alt={post.featuredImageAlt}
                      width={400}
                      height={210}
                      className="blog-thumb-img"
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', fontWeight: 800 }}>
                    <span style={{ color: 'var(--brand-coral)' }}>{post.category}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{post.readTime}</span>
                  </div>
                  <h2 style={{ fontSize: '1.12rem', margin: 0 }}>
                    {post.title}
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-body)', flexGrow: 1 }}>
                    {post.blufSummary.slice(0, 128)}...
                  </p>
                </Link>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
                  <Link to={post.slug} style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                    <BookOpen size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
                    Read Full Guide
                  </Link>
                  <Link to={post.targetCalculatorSlug} style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--brand-coral)' }}>
                    Open Tool <ArrowRight size={13} style={{ display: 'inline', verticalAlign: 'middle' }} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div
            className="ui-card pattern-graph-coral"
            style={{
              marginTop: 36,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div>
              <h2 style={{ marginBottom: 4 }}>Contribute an Academic or HR Guide</h2>
              <p style={{ margin: 0, color: 'var(--text-body)' }}>
                Want to publish your university attendance guide or Excel template? Pitch us at{' '}
                <a href={`mailto:${SITE_CONFIG.editorialEmail}`}>{SITE_CONFIG.editorialEmail}</a>.
              </p>
            </div>
            <Link to="/write-for-us/" className="btn btn-primary">
              <PenLine size={16} /> Write For Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
