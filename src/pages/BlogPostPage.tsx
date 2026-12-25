import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, ChevronDown, PenLine } from 'lucide-react';
import { BlogPostSpec } from '../data/blogs';
import { BLOG_META_MAP } from '../data/blogMeta';
import { CALCULATOR_MAP } from '../data/calculators';
import { SITE_CONFIG } from '../data/siteConfig';
import { calculateAttendance, formatPct } from '../utils/attendanceMath';
import { usePageHead } from '../components/SchemaHead';
import { trackEvent } from '../utils/analytics';

export function buildBlogJsonLd(post: BlogPostSpec): Record<string, unknown>[] {
  const fullUrl = `${SITE_CONFIG.domain}${post.slug}`;
  return [
    {
      '@type': 'BlogPosting',
      headline: post.title,
      image: `${SITE_CONFIG.domain}${post.featuredImage}`,
      author: {
        '@type': 'Person',
        '@id': `${SITE_CONFIG.domain}/#founder`,
        name: SITE_CONFIG.authorName,
        jobTitle: SITE_CONFIG.authorRole,
        url: `${SITE_CONFIG.domain}/about/`,
      },
      publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      mainEntityOfPage: fullUrl,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_CONFIG.domain}/blog/` },
        { '@type': 'ListItem', position: 3, name: post.title, item: fullUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];
}

export const BlogPostPage: React.FC<{ post: BlogPostSpec }> = ({ post }) => {
  const [miniAtt, setMiniAtt] = useState(36);
  const [miniTot, setMiniTot] = useState(48);
  const miniResult = useMemo(() => calculateAttendance(miniAtt, miniTot, 75), [miniAtt, miniTot]);

  const jsonLdGraph = useMemo(() => buildBlogJsonLd(post), [post]);

  usePageHead({
    title: post.metaTitle,
    description: post.metaDescription,
    canonicalPath: post.slug,
    ogType: 'article',
    jsonLdGraph,
  });

  const matchingCalc = CALCULATOR_MAP[post.targetCalculatorSlug];
  const siblingItems = post.siblingBlogs.map((s) => BLOG_META_MAP[s]).filter(Boolean);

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
              <li>
                <Link to="/blog/">Blog Guides</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" style={{ fontWeight: 700 }}>
                {post.category}
              </li>
            </ol>
          </nav>

          <div className="two-col-split">
            <div>
              <span className="section-eyebrow coral">{post.category}</span>
              <h1>{post.title}</h1>
              <div className="eeat-bar">
                <span className="eeat-pill">
                  By <Link to="/about/" style={{ fontWeight: 700, textDecoration: 'none' }}>{SITE_CONFIG.authorName}</Link>
                </span>
                <span className="eeat-pill">Updated: {post.dateModified}</span>
                <span className="eeat-pill">{post.readTime}</span>
              </div>
              <div className="bluf-box" style={{ marginTop: 18 }}>
                <strong style={{ display: 'block', marginBottom: 4, color: 'var(--brand-primary)' }}>
                  Quick Answer:
                </strong>
                <p style={{ margin: 0 }}>{post.blufSummary}</p>
              </div>
              <div style={{ marginTop: 16 }}>
                <Link
                  to={post.targetCalculatorSlug}
                  className="btn btn-primary"
                  onClick={() => trackEvent('blog_to_calc_cta_click', { blog: post.slug, target: post.targetCalculatorSlug })}
                >
                  <Calculator size={17} /> {post.targetCalculatorAnchor}
                </Link>
              </div>
            </div>

            <figure style={{ margin: 0, textAlign: 'center' }}>
              <img
                src={post.featuredImage}
                alt={post.featuredImageAlt}
                width={480}
                height={252}
                className="float-illustration blog-hero-img"
              />
            </figure>
          </div>
        </div>
      </section>

      <article className="content-section">
        <div className="container" style={{ maxWidth: 920 }}>
          {post.sections.map((sec, idx) => (
            <React.Fragment key={sec.heading}>
              <section style={{ marginBottom: 32 }}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} style={{ color: 'var(--text-body)', fontSize: '1.03rem' }}>
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul style={{ color: 'var(--text-body)', paddingLeft: 20 }}>
                    {sec.bullets.map((b) => (
                      <li key={b} style={{ marginBottom: 6 }}>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Embedded Mini Interactive Calculator / CTA Box after 2nd H2 (or 1st if post has 1 section) */}
              {(idx === 1 || (post.sections.length === 1 && idx === 0)) && (
                <aside
                  className="ui-card pattern-graph-subtle"
                  style={{ margin: '28px 0', borderColor: 'var(--brand-emerald)' }}
                >
                  <span className="section-eyebrow">Interactive Mini Check</span>
                  <h3>Test Your Numbers Live</h3>
                  <div className="calc-inputs-grid" style={{ marginTop: 10 }}>
                    <div className="input-group">
                      <label htmlFor="blog-mini-att">Attended</label>
                      <input
                        id="blog-mini-att"
                        type="number"
                        inputMode="numeric"
                        className="text-input"
                        value={miniAtt}
                        onChange={(e) => setMiniAtt(Math.max(0, Number(e.target.value || 0)))}
                      />
                    </div>
                    <div className="input-group">
                      <label htmlFor="blog-mini-tot">Total Held</label>
                      <input
                        id="blog-mini-tot"
                        type="number"
                        inputMode="numeric"
                        className="text-input"
                        value={miniTot}
                        onChange={(e) => setMiniTot(Math.max(0, Number(e.target.value || 0)))}
                      />
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <strong style={{ fontSize: '1.08rem', color: 'var(--brand-primary)' }}>
                      {miniResult.valid
                        ? `${formatPct(miniResult.percentage)} — ${miniResult.summaryText}`
                        : miniResult.error}
                    </strong>
                    <Link
                      to={post.targetCalculatorSlug}
                      className="btn btn-primary btn-sm"
                      onClick={() =>
                        trackEvent('blog_to_calc_cta_click', { blog: post.slug, target: post.targetCalculatorSlug })
                      }
                    >
                      Open {matchingCalc?.shortName || 'Full Calculator'} <ArrowRight size={15} />
                    </Link>
                  </div>
                </aside>
              )}
            </React.Fragment>
          ))}

          {/* Semantic HTML Reference Table */}
          <section style={{ marginBottom: 34 }}>
            <h2>{post.table.title}</h2>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    {post.table.headers.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {post.table.rows.map((r, rIdx) => (
                    <tr key={rIdx}>
                      {r.map((cell, cIdx) => (
                        <td key={cIdx} style={{ fontWeight: cIdx === 0 ? 700 : 500 }}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* FAQs */}
          <section style={{ marginBottom: 34 }}>
            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              {post.faqs.map((f, idx) => (
                <details key={f.q} className="faq-item" open={idx === 0}>
                  <summary>
                    <span>{f.q}</span>
                    <ChevronDown size={18} />
                  </summary>
                  <div className="faq-answer">
                    <p style={{ margin: 0 }}>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* Author Bio Box */}
          <section className="ui-card" style={{ marginBottom: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <span className="section-eyebrow">Author &amp; Verification</span>
              <h3 style={{ margin: '2px 0 4px' }}>{SITE_CONFIG.authorName} — {SITE_CONFIG.authorRole}</h3>
              <p style={{ margin: 0, color: 'var(--text-body)', fontSize: '0.94rem', maxWidth: 680 }}>
                Founder of AttendancePulse. All attendance percentages, rounding formulas (Math.ceil / Math.floor),
                CBSE/AICTE policies, and university handbooks are cross-checked before publication.
              </p>
            </div>
            <Link to="/methodology/" className="btn btn-outline btn-sm">
              Editorial Methodology →
            </Link>
          </section>

          {/* Internal Links: Matching Calculator + 2 Sibling Blogs + Write For Us */}
          <section className="ui-card pattern-graph-coral" style={{ borderColor: '#FDBA74' }}>
            <h2>Next Steps &amp; Related Guides</h2>
            <p style={{ marginTop: 0 }}>
              Ready to run exact numbers?{' '}
              <Link to={post.targetCalculatorSlug} style={{ fontWeight: 700 }}>
                {post.targetCalculatorAnchor} →
              </Link>
            </p>
            <div className="cards-grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
              {siblingItems.map((sb) => (
                <Link key={sb.slug} to={sb.slug} className="ui-card" style={{ textDecoration: 'none' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-coral)' }}>
                    {sb.category}
                  </span>
                  <h3 style={{ fontSize: '0.98rem', margin: '4px 0 0' }}>{sb.title}</h3>
                </Link>
              ))}
              <Link to="/write-for-us/" className="ui-card" style={{ textDecoration: 'none' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-primary)' }}>
                  <PenLine size={13} style={{ display: 'inline', marginRight: 4 }} />
                  Contributors
                </span>
                <h3 style={{ fontSize: '0.98rem', margin: '4px 0 0' }}>
                  Write For Us ({SITE_CONFIG.editorialEmail})
                </h3>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
};
