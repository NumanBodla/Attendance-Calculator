import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Lock,
  Mail,
  PenLine,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CalculatorPageSpec, CALCULATOR_MAP, CALCULATOR_PAGES } from '../data/calculators';
import { BLOG_META_MAP } from '../data/blogMeta';
import { SITE_CONFIG } from '../data/siteConfig';
import { HeroCalculatorWidget } from '../components/HeroCalculatorWidget';
import { usePageHead } from '../components/SchemaHead';
import { trackEvent } from '../utils/analytics';

export function buildCalculatorJsonLd(spec: CalculatorPageSpec): Record<string, unknown>[] {
  const fullUrl = `${SITE_CONFIG.domain}${spec.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebApplication',
      '@id': `${fullUrl}#app`,
      name: spec.shortName,
      url: fullUrl,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      datePublished: '2026-12-01',
      dateModified: spec.dateModified || SITE_CONFIG.lastUpdated,
      author: { '@id': `${SITE_CONFIG.domain}/#founder` },
      publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: spec.benefits.map((b) => b.title),
    },
    {
      '@type': 'HowTo',
      name: `How to Use ${spec.shortName}`,
      step: spec.guideSteps.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: s.name,
        text: s.text,
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: spec.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    },
  ];

  if (spec.slug !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: spec.siloName,
          item: `${SITE_CONFIG.domain}${spec.siloSlug}`,
        },
        { '@type': 'ListItem', position: 3, name: spec.shortName, item: fullUrl },
      ],
    });
  }

  return graph;
}

export const CalculatorLandingPage: React.FC<{ spec: CalculatorPageSpec }> = ({ spec }) => {
  const jsonLdGraph = useMemo(() => buildCalculatorJsonLd(spec), [spec]);

  usePageHead({
    title: spec.metaTitle,
    description: spec.metaDescription,
    canonicalPath: spec.slug,
    jsonLdGraph,
  });

  const relatedCalcItems = spec.relatedCalculators
    .map((slug) => CALCULATOR_MAP[slug])
    .filter(Boolean);
  const relatedBlogItems = spec.relatedBlogs.map((slug) => BLOG_META_MAP[slug]).filter(Boolean);

  return (
    <main>
      {/* 1. HERO SECTION (Mandatory Hero-First Calculator + Pattern Graph BG) */}
      <section id="hero" className="hero-section pattern-graph-hero">
        <div className="container">
          {spec.slug !== '/' && (
            <nav aria-label="Breadcrumb" className="breadcrumb-nav">
              <ol className="breadcrumb-list">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to={spec.siloSlug}>{spec.siloName}</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" style={{ fontWeight: 700, color: 'var(--text-ink)' }}>
                  {spec.shortName}
                </li>
              </ol>
            </nav>
          )}

          <div className="hero-header-copy">
            <h1>{spec.h1}</h1>
            <p className="hero-subtitle">{spec.heroSubtitle}</p>
          </div>

          <HeroCalculatorWidget spec={spec} />

          <div className="eeat-bar" style={{ marginTop: 14 }}>
            <span className="eeat-pill">
              <CheckCircle2 size={14} color="#059669" />
              Reviewed by {SITE_CONFIG.authorName}
            </span>
            <span className="eeat-pill">Last Updated: {spec.dateModified || SITE_CONFIG.lastUpdated}</span>
            <Link to="/methodology/" className="eeat-pill" style={{ textDecoration: 'none' }}>
              Verify Formula Methodology →
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW (Answer-First BLUF 40–60 Word Block) */}
      <section id="overview" className="content-section">
        <div className="container">
          <span className="section-eyebrow">Overview</span>
          <h2>What Is {spec.shortName} &amp; How Does It Work?</h2>
          <div className="bluf-box">
            <p style={{ margin: 0 }}>{spec.overviewBluf}</p>
          </div>
        </div>
      </section>

      {/* 3. BENEFITS */}
      <section id="benefits" className="content-section section-alt">
        <div className="container">
          <span className="section-eyebrow coral">Benefits</span>
          <h2>Key Benefits of Using {spec.shortName}</h2>
          <div className="cards-grid-3" style={{ marginTop: 18 }}>
            {spec.benefits.map((b) => (
              <article key={b.title} className="ui-card">
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: 'var(--bg-mint-soft)',
                    color: 'var(--brand-primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                  }}
                >
                  <Sparkles size={20} />
                </div>
                <h3>{b.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-body)' }}>{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GUIDE (Step-by-Step HowTo) */}
      <section id="guide" className="content-section pattern-graph-subtle">
        <div className="container">
          <span className="section-eyebrow">Step-by-Step Guide</span>
          <h2>How to Use {spec.shortName} Step-by-Step</h2>
          <div className="cards-grid-3" style={{ marginTop: 18 }}>
            {spec.guideSteps.map((step, index) => (
              <div key={step.name} className="ui-card">
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    background: 'var(--brand-coral)',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    marginBottom: 10,
                  }}
                >
                  {index + 1}
                </div>
                <h3>{step.name}</h3>
                <p style={{ margin: 0, color: 'var(--text-body)' }}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FORMULA (With Transparent Formula Illustration) */}
      <section id="formula" className="content-section section-alt">
        <div className="container two-col-split">
          <div>
            <span className="section-eyebrow">Formula</span>
            <h2>Exact Attendance Calculation Formula</h2>
            <div className="formula-box" style={{ margin: '14px 0' }}>
              <div className="formula-highlight">{spec.formula.equation}</div>
            </div>
            <ul style={{ paddingLeft: 20, margin: '12px 0', color: 'var(--text-body)' }}>
              {spec.formula.variables.map((v) => (
                <li key={v} style={{ marginBottom: 4 }}>
                  <code>{v}</code>
                </li>
              ))}
            </ul>
            <p style={{ color: 'var(--text-body)' }}>{spec.formula.explanation}</p>
            <Link to="/attendance-percentage-formula/" className="btn btn-outline btn-sm">
              Explore All 5 Formulas &amp; Code Snippets <ArrowRight size={15} />
            </Link>
          </div>
          <figure style={{ margin: 0, textAlign: 'center' }}>
            <img
              src={spec.illustrationFormula}
              alt={spec.illustrationFormulaAlt}
              width={700}
              height={380}
              loading="lazy"
              style={{ margin: '0 auto' }}
            />
          </figure>
        </div>
      </section>

      {/* 6. SIMPLE FORMULA */}
      <section id="simple-formula" className="content-section">
        <div className="container">
          <span className="section-eyebrow coral">Simple Formula</span>
          <h2>Simple Mental-Math Rule of Thumb</h2>
          <div
            className="ui-card pattern-graph-coral"
            style={{ borderColor: '#FDBA74', marginTop: 14 }}
          >
            <p style={{ fontSize: '1.08rem', fontWeight: 700, marginTop: 0 }}>
              {spec.simpleFormula.ruleOfThumb}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {spec.simpleFormula.quickExamples.map((ex) => (
                <span
                  key={ex}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #FED7AA',
                    padding: '8px 14px',
                    borderRadius: 12,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. EXAMPLES + QUICK REFERENCE TABLE */}
      <section id="examples" className="content-section section-alt">
        <div className="container">
          <span className="section-eyebrow">Examples &amp; Reference Chart</span>
          <h2>Worked Numerical Examples &amp; Quick Lookup Table</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 18,
              margin: '18px 0 28px',
            }}
          >
            {spec.examples.map((ex) => (
              <article key={ex.title} className="ui-card">
                <h3>{ex.title}</h3>
                <p style={{ fontWeight: 700, color: 'var(--brand-primary)', margin: '6px 0' }}>
                  {ex.inputSummary}
                </p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', margin: '6px 0' }}>
                  {ex.mathSteps}
                </p>
                <p style={{ margin: '8px 0 0', fontWeight: 700, color: 'var(--brand-coral-dark)' }}>
                  Result: {ex.outcome}
                </p>
              </article>
            ))}
          </div>

          <h3>{spec.referenceTable.title}</h3>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  {spec.referenceTable.headers.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {spec.referenceTable.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} style={{ fontWeight: cIdx === 0 ? 700 : 500 }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. ACCURACY */}
      <section id="accuracy" className="content-section pattern-graph-subtle">
        <div className="container">
          <span className="section-eyebrow">Accuracy</span>
          <h2>Rounding Rules &amp; Edge-Case Accuracy</h2>
          <div className="ui-card" style={{ marginTop: 14 }}>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 10 }}>
              {spec.accuracyNotes.map((note) => (
                <li key={note} style={{ color: 'var(--text-body)' }}>
                  {note}
                </li>
              ))}
            </ul>
            <p style={{ margin: '14px 0 0' }}>
              Read our complete verification rules on the{' '}
              <Link to="/methodology/">Formula &amp; Rounding Methodology</Link> page.
            </p>
          </div>
        </div>
      </section>

      {/* 9. DETAILS (With Transparent Illustration) */}
      <section id="details" className="content-section section-alt">
        <div className="container two-col-split">
          <div>
            <span className="section-eyebrow coral">Details</span>
            <h2>Policy Details, Condonation &amp; Practical Nuances</h2>
            <div style={{ display: 'grid', gap: 14, marginTop: 14 }}>
              {spec.detailsList.map((d) => (
                <div key={d.heading} className="ui-card">
                  <h3>{d.heading}</h3>
                  <p style={{ margin: 0, color: 'var(--text-body)' }}>{d.body}</p>
                </div>
              ))}
            </div>
          </div>
          <figure style={{ margin: 0, textAlign: 'center' }}>
            <img
              src={spec.illustrationDetails}
              alt={spec.illustrationDetailsAlt}
              width={760}
              height={400}
              loading="lazy"
              style={{ margin: '0 auto' }}
            />
          </figure>
        </div>
      </section>

      {/* 10. RELATIONSHIPS (Contextual Cross-Silo Internal Links) */}
      <section id="relationships" className="content-section">
        <div className="container">
          <span className="section-eyebrow">Relationships</span>
          <h2>How This Connects to Other Attendance Metrics &amp; Tools</h2>
          <div className="cards-grid-3" style={{ marginTop: 16 }}>
            {spec.relationships.map((rel) => (
              <div key={rel.label} className="ui-card">
                <h3>{rel.label}</h3>
                <p style={{ color: 'var(--text-body)', margin: '6px 0 12px' }}>{rel.summary}</p>
                <Link to={rel.targetSlug} style={{ fontWeight: 700 }}>
                  Explore {rel.anchorText} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. APPLICATIONS (Use Cases Matrix) */}
      <section id="applications" className="content-section section-alt">
        <div className="container">
          <span className="section-eyebrow coral">Applications</span>
          <h2>Who Uses {spec.shortName}?</h2>
          <div className="cards-grid-3" style={{ marginTop: 16 }}>
            {spec.applications.map((app) => (
              <article key={app.role} className="ui-card">
                <h3>{app.role}</h3>
                <p style={{ color: 'var(--text-body)', margin: '6px 0 12px' }}>{app.desc}</p>
                <Link to={app.linkSlug} style={{ fontWeight: 700 }}>
                  Open Dedicated Resource →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. MORE CALCULATORS & GUIDES (Zone D Internal Linking Hub) */}
      <section id="more-calculators" className="content-section pattern-graph-subtle">
        <div className="container">
          <span className="section-eyebrow">More Calculators</span>
          <h2>Related Attendance Calculators &amp; Guides</h2>

          <div className="cards-grid-4" style={{ marginTop: 16 }}>
            {relatedCalcItems.map((rc) => (
              <Link
                key={rc.slug}
                to={rc.slug}
                className="ui-card"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--brand-primary)', marginBottom: 8 }}>
                  <Calculator size={18} />
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase' }}>
                    {rc.siloName}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.04rem' }}>{rc.shortName}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '4px 0 0' }}>
                  {rc.heroSubtitle.slice(0, 82)}...
                </p>
              </Link>
            ))}
          </div>

          <h3 style={{ marginTop: 30 }}>Recommended Guides From Our Blog</h3>
          <div className="cards-grid-3" style={{ marginTop: 12 }}>
            {relatedBlogItems.map((rb) => (
              <Link
                key={rb.slug}
                to={rb.slug}
                className="ui-card"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--brand-coral)', marginBottom: 8 }}>
                  <BookOpen size={17} />
                  <span style={{ fontSize: '0.78rem', fontWeight: 800 }}>{rb.category}</span>
                </div>
                <h3 style={{ fontSize: '1rem' }}>{rb.title}</h3>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-primary)' }}>
                  Read Guide ({rb.readTime}) →
                </span>
              </Link>
            ))}
          </div>

          {/* On Homepage Hub: link to all 15 calculators for crawl depth <= 2 */}
          {spec.slug === '/' && (
            <div className="ui-card" style={{ marginTop: 28 }}>
              <h3>All 15 Specialized Attendance Calculators Directory</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: 10,
                  marginTop: 12,
                }}
              >
                {CALCULATOR_PAGES.map((spoke) => (
                  <Link
                    key={spoke.slug}
                    to={spoke.slug}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: 'var(--bg-mint-soft)',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                    }}
                  >
                    {spoke.slug === '/' ? 'Main Attendance Calculator (Home)' : spoke.shortName} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 13. FAQ'S (Visible SSR Native <details> + Transparent FAQ Illustration) */}
      <section id="faqs" className="content-section section-alt">
        <div className="container two-col-split">
          <div>
            <span className="section-eyebrow">FAQs</span>
            <h2>Frequently Asked Questions</h2>
            <div className="faq-list" style={{ marginTop: 16 }}>
              {spec.faqs.map((faq, idx) => (
                <details
                  key={faq.q}
                  className="faq-item"
                  open={idx === 0}
                  onToggle={(e) => {
                    if ((e.target as HTMLDetailsElement).open) {
                      trackEvent('faq_toggle', { question: faq.q, page: spec.slug });
                    }
                  }}
                >
                  <summary>
                    <span>{faq.q}</span>
                    <ChevronDown size={18} />
                  </summary>
                  <div className="faq-answer">
                    <p style={{ margin: 0 }}>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
          <figure style={{ margin: 0, textAlign: 'center' }}>
            <img
              src="/illustrations/attendance-calculator-faq-illustration.svg"
              alt="Frequently asked questions about calculating attendance percentage"
              width={500}
              height={320}
              loading="lazy"
              style={{ margin: '0 auto' }}
            />
          </figure>
        </div>
      </section>

      {/* 14. SECURITY */}
      <section id="security" className="content-section">
        <div className="container two-col-split">
          <div>
            <span className="section-eyebrow">Security &amp; Privacy</span>
            <h2>100% Client-Side Computation &amp; Privacy Guarantee</h2>
            <p style={{ color: 'var(--text-body)' }}>{spec.securityNote}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12 }}>
              <span className="eeat-pill" style={{ background: 'var(--bg-mint-soft)' }}>
                <ShieldCheck size={16} color="#059669" /> Zero Personal Data Stored on Servers
              </span>
              <span className="eeat-pill" style={{ background: 'var(--bg-mint-soft)' }}>
                <Lock size={16} color="#0B5D51" /> Local Browser Memory Only
              </span>
            </div>
            <p style={{ marginTop: 14 }}>
              Review our full <Link to="/privacy-policy/">Privacy Policy</Link> and{' '}
              <Link to="/disclaimer/">Academic Disclaimer</Link>.
            </p>
          </div>
          <figure style={{ margin: 0, textAlign: 'center' }}>
            <img
              src="/illustrations/security-privacy-illustration.svg"
              alt="Client-side browser security shield illustration"
              width={560}
              height={320}
              loading="lazy"
              style={{ margin: '0 auto' }}
            />
          </figure>
        </div>
      </section>

      {/* 15. GET IN TOUCH */}
      <section id="get-in-touch" className="content-section section-alt">
        <div className="container">
          <div
            className="ui-card pattern-graph-coral"
            style={{
              padding: '28px 26px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 20,
              borderColor: '#FDBA74',
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <span className="section-eyebrow coral">Get in Touch</span>
              <h2>Have a Campus Policy Update or Want to Write For Us?</h2>
              <p style={{ margin: '6px 0 0', color: 'var(--text-body)' }}>
                Request a new university preset, report an updated academic calendar rule, or pitch a
                student/HR guide directly to{' '}
                <a href={`mailto:${SITE_CONFIG.editorialEmail}`} style={{ fontWeight: 700 }}>
                  {SITE_CONFIG.editorialEmail}
                </a>
                .
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/write-for-us/" className="btn btn-primary">
                <PenLine size={17} /> Write For Us
              </Link>
              <Link to="/contact/" className="btn btn-emerald">
                <Mail size={17} /> Contact Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
