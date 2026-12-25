import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, PenLine, CheckCircle2, Copy, Check, Send, UserCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageHead } from '../components/SchemaHead';

export const WriteForUsPage: React.FC = () => {
  const [topic, setTopic] = useState('University Attendance Policy & Slot Calculation Guide');
  const [name, setName] = useState('');
  const [outline, setOutline] = useState('');
  const [copied, setCopied] = useState(false);

  const jsonLdGraph = useMemo(
    () => [
      {
        '@type': 'WebPage',
        name: 'Write For Us — AttendancePulse Contributor Guidelines',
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
    []
  );

  usePageHead({
    title: 'Write For Us — Contribute Guides | AttendancePulse',
    description: `Submit guest articles on college attendance rules, CBSE/ICSE school registers, Excel formulas, or HR payroll operations. Pitch ${SITE_CONFIG.editorialEmail}.`,
    canonicalPath: '/write-for-us/',
    jsonLdGraph,
  });

  const mailtoHref = `mailto:${SITE_CONFIG.editorialEmail}?subject=${encodeURIComponent(
    `[Write For Us Pitch] ${topic}`
  )}&body=${encodeURIComponent(
    `Hi Numan Shah & Editorial Team,\n\nName: ${name || '[Your Name]'}\nProposed Topic: ${topic}\n\nArticle Outline:\n${
      outline || '- Target Audience:\n- Key Takeaways:\n- Worked Example / Formula:'
    }\n\nThanks!`
  )}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.editorialEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // noop
    }
  };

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
                Write For Us
              </li>
            </ol>
          </nav>

          <div className="two-col-split">
            <div>
              <span className="section-eyebrow coral">
                <PenLine size={14} /> Guest Contributors &amp; Educators
              </span>
              <h1>Write For Us — Share Practical Attendance, Excel &amp; HR Guides</h1>
              <p className="hero-subtitle">
                Are you a student mentor, professor, spreadsheet specialist, or HR/payroll lead?
                Publish high-clarity guides alongside our interactive calculators and reach learners
                worldwide.
              </p>

              <div className="eeat-bar" style={{ marginTop: 12 }}>
                <span className="eeat-pill">
                  <UserCheck size={14} color="#0B5D51" />
                  Managing Editor: {SITE_CONFIG.authorName}
                </span>
                <span className="eeat-pill">Updated: 2026-12-24</span>
              </div>

              <div
                className="ui-card"
                style={{
                  marginTop: 16,
                  borderColor: 'var(--brand-emerald)',
                  background: '#FFFFFF',
                }}
              >
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  Direct Editorial Submission Email
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    marginTop: 6,
                  }}
                >
                  <a
                    href={`mailto:${SITE_CONFIG.editorialEmail}`}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.08rem',
                      fontWeight: 700,
                      color: 'var(--brand-primary)',
                    }}
                  >
                    <Mail size={17} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                    {SITE_CONFIG.editorialEmail}
                  </a>
                  <button type="button" className="btn btn-outline btn-sm" onClick={copyEmail}>
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'Copied!' : 'Copy Email'}
                  </button>
                </div>
              </div>
            </div>

            <figure style={{ margin: 0, textAlign: 'center' }}>
              <img
                src="/illustrations/attendance-calculator-use-cases-illustration.svg"
                alt="Educators, students, Excel experts, and HR writers contributing guides"
                width={800}
                height={420}
                className="float-illustration"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container two-col-split" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="ui-card">
              <h2>Topics We Love Publishing</h2>
              <ul style={{ paddingLeft: 20, margin: 0, display: 'grid', gap: 8, color: 'var(--text-body)' }}>
                <li>
                  <strong>University &amp; College Handbooks:</strong> Verified attendance thresholds,
                  condonation rules, and lab/theory math for Indian and global universities.
                </li>
                <li>
                  <strong>Excel, Google Sheets &amp; ERP Code:</strong> Real-world <code>COUNTIF</code>,
                  <code>COUNTIFS</code>, biometric CSV parsing, SQL, Python, or PHP tutorials.
                </li>
                <li>
                  <strong>School Administration &amp; Teachers:</strong> Monthly register workflows,
                  Average No. on Roll examples, and CBSE/ICSE documentation checklists.
                </li>
                <li>
                  <strong>HR, Payroll &amp; Workforce Ops:</strong> 21st-to-20th payroll cycles, BPO
                  shrinkage optimization, shift scheduling, and overtime math.
                </li>
              </ul>
            </div>

            <div className="ui-card">
              <h2>Editorial &amp; Quality Review Process</h2>
              <p style={{ color: 'var(--text-body)', marginTop: 0 }}>
                Every guest submission is reviewed personally by {SITE_CONFIG.authorName} against our{' '}
                <Link to="/methodology/">Formula &amp; Rounding Methodology</Link> to ensure worked
                numerical examples, rounding rules (<code>Math.ceil</code> / <code>Math.floor</code>),
                and institutional citations are 100% accurate prior to publication.
              </p>
              <div style={{ display: 'grid', gap: 10 }}>
                {[
                  '100% original, human-verified explanations with concrete worked numerical examples.',
                  'Clear Answer-First summary (40–60 words) at the top of every article.',
                  'Accurate policy citations (official university circulars, CBSE/AICTE rules, or tested formulas).',
                  'No promotional fluff, affiliate spam, or unverified claims; author byline and bio included.',
                ].map((rule) => (
                  <div key={rule} style={{ display: 'flex', gap: 10, alignItems: 'start' }}>
                    <CheckCircle2 size={18} color="#059669" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="calc-card">
            <h2>Send Your Pitch to {SITE_CONFIG.editorialEmail}</h2>
            <p style={{ color: 'var(--text-body)', marginTop: 0 }}>
              Fill out the quick pitch composer below to launch an email directly in your mail app, or
              write straight to{' '}
              <a href={`mailto:${SITE_CONFIG.editorialEmail}`}>{SITE_CONFIG.editorialEmail}</a>.
            </p>
            <div style={{ display: 'grid', gap: 14 }}>
              <div className="input-group">
                <label htmlFor="pitch-name">Your Name &amp; Role</label>
                <input
                  id="pitch-name"
                  type="text"
                  className="text-input"
                  placeholder="e.g. Ayesha Khan, HR Operations Lead"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label htmlFor="pitch-topic">Proposed Article Title / Topic</label>
                <input
                  id="pitch-topic"
                  type="text"
                  className="text-input"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label htmlFor="pitch-outline">Brief Outline &amp; Key Formula/Examples</label>
                <textarea
                  id="pitch-outline"
                  rows={4}
                  className="text-input"
                  style={{ minHeight: 110, resize: 'vertical' }}
                  placeholder="Share 3–4 bullet points and any worked examples you plan to include..."
                  value={outline}
                  onChange={(e) => setOutline(e.target.value)}
                />
              </div>
              <a href={mailtoHref} className="btn btn-primary">
                <Send size={17} /> Email Pitch to {SITE_CONFIG.editorialEmail}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section section-alt">
        <div className="container">
          <h2>Explore Existing Calculators &amp; Guides Before Pitching</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12 }}>
            <Link to="/" className="btn btn-outline btn-sm">
              Main Attendance Calculator
            </Link>
            <Link to="/blog/" className="btn btn-outline btn-sm">
              Browse All 22 Blog Guides
            </Link>
            <Link to="/methodology/" className="btn btn-outline btn-sm">
              Read Formula Methodology
            </Link>
            <Link to="/terms/" className="btn btn-outline btn-sm">
              Terms of Service
            </Link>
            <Link to="/sitemap/" className="btn btn-outline btn-sm">
              HTML &amp; XML Sitemap
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
