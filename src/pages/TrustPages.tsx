import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, BookOpen, PenLine } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageHead } from '../components/SchemaHead';

interface TrustPageProps {
  kind: 'about' | 'methodology' | 'contact' | 'privacy' | 'disclaimer';
}

const TRUST_CONTENT = {
  about: {
    slug: '/about/',
    title: 'About AttendancePulse — Mission, Editorial Standards & Tools',
    description:
      'Learn about AttendancePulse, our mission to help students, teachers, Excel builders, and HR teams calculate attendance accurately without clutter.',
    h1: 'About AttendancePulse — Built for Instant Academic & HR Clarity',
    subtitle:
      'We design fast, transparent, zero-reload attendance calculators and research-backed policy guides.',
    sections: [
      {
        h2: 'Why We Built AttendancePulse',
        p: 'Between classes, exam registration deadlines, and monthly HR payroll freezes, students and teams deserve accurate tools that load in milliseconds without login walls or deceptive rounding.',
      },
      {
        h2: 'Our Editorial & Mathematical Commitment',
        p: 'Every formula on AttendancePulse is verified against UGC, AICTE, CBSE/ICSE, university academic regulations, and Excel/SQL documentation. Maintained and curated by Numan and our academic data contributors.',
      },
    ],
  },
  methodology: {
    slug: '/methodology/',
    title: 'Formula & Rounding Methodology — How We Calculate Exact Attendance',
    description:
      'Transparent documentation of AttendancePulse rounding rules (Math.ceil for recovery classes, Math.floor for safe bunks), half-day weights, and edge cases.',
    h1: 'Formula & Rounding Methodology — Exact Math Explained',
    subtitle:
      'Why we always round required recovery classes UP with Math.ceil() and safe bunks DOWN with Math.floor().',
    sections: [
      {
        h2: '1. Core Percentage Formula',
        p: 'Percentage = (Attended ÷ Total Conducted) × 100. When Total Conducted = 0, our engine displays an inline prompt instead of NaN% or Infinity.',
      },
      {
        h2: '2. Recovery Streak Rounding (Math.ceil)',
        p: 'Needed Classes = Math.ceil((TargetRatio × Total − Attended) ÷ (1 − TargetRatio)). Rounding up guarantees you strictly meet or exceed the ERP cutoff rather than getting stuck at 74.9%.',
      },
      {
        h2: '3. Safe Bunks Rounding (Math.floor)',
        p: 'Safe Bunks = Math.floor((Attended ÷ TargetRatio) − Total). Rounding down prevents recommending a fractional skip that would push your percentage below target.',
      },
    ],
  },
  contact: {
    slug: '/contact/',
    title: 'Contact Us — Corrections, University Presets & Partnerships',
    description: `Contact the AttendancePulse team at ${SITE_CONFIG.editorialEmail} for university rule updates, bug reports, or guest article pitches.`,
    h1: 'Contact AttendancePulse — Request Tools or Share Feedback',
    subtitle: `Reach our editorial and engineering team directly at ${SITE_CONFIG.editorialEmail}.`,
    sections: [
      {
        h2: 'Direct Editorial & Support Email',
        p: `For university policy updates, new calculator requests, or Write For Us inquiries, email ${SITE_CONFIG.editorialEmail}. We typically reply within 24–48 hours.`,
      },
      {
        h2: 'Reporting an Updated Campus Rule',
        p: 'If your university updated its minimum threshold (e.g., 75% vs 80% vs 85%) or condonation slab for the current semester, send us the official circular link and we will update the preset.',
      },
    ],
  },
  privacy: {
    slug: '/privacy-policy/',
    title: 'Privacy Policy — 100% Client-Side Attendance Calculator',
    description:
      'AttendancePulse runs all calculations 100% client-side in your browser memory and localStorage. Zero personal or student attendance data is stored on servers.',
    h1: 'Privacy Policy — Zero Personal Data Stored on Servers',
    subtitle:
      'Your class counts, subject rows, and payroll figures stay 100% inside your browser.',
    sections: [
      {
        h2: 'Client-Side Processing Guarantee',
        p: 'All attendance percentages, bunk simulations, Excel formula generation, and HR salary calculations execute locally inside your browser tab. None of your numeric inputs are transmitted to or stored in any backend database.',
      },
      {
        h2: 'Browser LocalStorage Convenience',
        p: 'If you add subject rows or calendar marks, your browser saves them strictly in localStorage on your own device so your counts remain when you return. Clear browser site data at any time to wipe them.',
      },
    ],
  },
  disclaimer: {
    slug: '/disclaimer/',
    title: 'Academic & Policy Disclaimer — AttendancePulse',
    description:
      'Educational disclaimer: university, CBSE/ICSE, and corporate attendance policies vary by semester handbook and official ERP records.',
    h1: 'Academic & Institutional Policy Disclaimer',
    subtitle:
      'Always verify official detention, condonation, and payroll figures against your institution’s live ERP or HR handbook.',
    sections: [
      {
        h2: 'Independent Educational Tool',
        p: 'AttendancePulse is an independent educational utility and is not officially affiliated with Saveetha (SIMATS), SRMIST, VIT, KL University, LPU, VTU, JNTUH, CBSE, or CISCE.',
      },
      {
        h2: 'Semester Circular Variations',
        p: 'Attendance thresholds, 9-CGPA exemptions, medical condonation percentages, and bonus marks slabs may change by academic year or department. Confirm final eligibility on your official student portal.',
      },
    ],
  },
};

export const TrustPage: React.FC<TrustPageProps> = ({ kind }) => {
  const data = TRUST_CONTENT[kind];

  const jsonLdGraph = useMemo(
    () => [
      {
        '@type': 'WebPage',
        name: data.title,
        url: `${SITE_CONFIG.domain}${data.slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
          { '@type': 'ListItem', position: 2, name: data.h1, item: `${SITE_CONFIG.domain}${data.slug}` },
        ],
      },
    ],
    [data]
  );

  usePageHead({
    title: data.title,
    description: data.description,
    canonicalPath: data.slug,
    jsonLdGraph,
  });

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
                {data.slug.replace(/\//g, '')}
              </li>
            </ol>
          </nav>

          <div className="two-col-split">
            <div>
              <span className="section-eyebrow">
                <ShieldCheck size={14} /> Trust &amp; Transparency
              </span>
              <h1>{data.h1}</h1>
              <p className="hero-subtitle">{data.subtitle}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
                <Link to="/" className="btn btn-primary btn-sm">
                  Open Attendance Calculator
                </Link>
                <Link to="/write-for-us/" className="btn btn-outline btn-sm">
                  <PenLine size={15} /> Write For Us
                </Link>
              </div>
            </div>
            <figure style={{ margin: 0, textAlign: 'center' }}>
              <img
                src="/illustrations/security-privacy-illustration.svg"
                alt="Client-side security and transparent methodology illustration"
                width={560}
                height={320}
                className="float-illustration"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container" style={{ maxWidth: 880, display: 'grid', gap: 20 }}>
          {data.sections.map((s) => (
            <article key={s.h2} className="ui-card">
              <h2>{s.h2}</h2>
              <p style={{ margin: 0, color: 'var(--text-body)', fontSize: '1.03rem' }}>{s.p}</p>
            </article>
          ))}

          <div className="ui-card pattern-graph-coral" style={{ borderColor: '#FDBA74' }}>
            <h3>Direct Contact &amp; Site Directory</h3>
            <p style={{ margin: '4px 0 12px' }}>
              Email us anytime at{' '}
              <a href={`mailto:${SITE_CONFIG.editorialEmail}`} style={{ fontWeight: 700 }}>
                <Mail size={15} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
                {SITE_CONFIG.editorialEmail}
              </a>{' '}
              or explore all tools via our <Link to="/sitemap/">HTML Sitemap</Link>.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to="/75-attendance-calculator/" className="btn btn-outline btn-sm">
                75% Calculator
              </Link>
              <Link to="/blog/" className="btn btn-outline btn-sm">
                <BookOpen size={15} /> 22+ Guides
              </Link>
              <Link to="/sitemap/" className="btn btn-outline btn-sm">
                HTML &amp; XML Sitemap
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
