import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, BookOpen, PenLine, UserCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageHead } from '../components/SchemaHead';

interface TrustPageProps {
  kind: 'about' | 'methodology' | 'contact' | 'privacy' | 'terms' | 'disclaimer';
}

interface TrustSection {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
}

interface TrustPageConfig {
  slug: string;
  breadcrumbName: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  lastUpdated: string;
  sections: TrustSection[];
  faqs?: { q: string; a: string }[];
}

const TRUST_CONTENT: Record<TrustPageProps['kind'], TrustPageConfig> = {
  about: {
    slug: '/about/',
    breadcrumbName: 'About Us',
    title: 'About AttendancePulse — Mission, Team & Standards',
    description:
      'Meet Numan Shah and learn how AttendancePulse builds verified, privacy-first attendance calculators for schools, universities, Excel, and HR teams.',
    h1: 'About AttendancePulse — Built for Academic & HR Clarity',
    subtitle:
      'Created and maintained by Numan Shah to help students, teachers, Excel builders, and payroll teams verify attendance without clutter or login walls.',
    lastUpdated: '2026-12-25',
    sections: [
      {
        h2: 'Who Runs AttendancePulse & Our Mission',
        paragraphs: [
          'AttendancePulse (www.attendancecalculators.online) was founded by Numan Shah, a web software developer and academic data systems researcher focused on transparent student utilities. Between back-to-back college lectures, CBSE/ICSE board registration cutoffs, and monthly HR payroll freezes, students and administrators need fast calculators that tell the truth without forcing account sign-ups or hiding rounding traps.',
          'Generic calculator websites frequently drop a single percentage box onto one cluttered page and fail to distinguish between a 75% school register, an 80% Saveetha slot, an 85% KL University L-T-P-S course, a Google Sheets checkbox tracker, and a 21st-to-20th BPO payroll cycle. AttendancePulse solves that gap with dedicated, zero-reload interactive engines tailored to every use case.',
        ],
      },
      {
        h2: 'Editorial Review & Formula Verification Process',
        paragraphs: [
          'Every formula, lookup table, and university policy summary published on AttendancePulse undergoes structured verification against publicly available CBSE Examination Bye-Laws, AICTE/UGC guidelines, campus academic regulations (SIMATS, SRMIST, VIT VTOP, KLU, LPU UMS, VTU, JNTUH, Anna University, AKTU, DU, and TS SBTET), Microsoft Excel/Google Sheets documentation, and standard payroll accounting practices.',
          'When campus circulars change—such as updates to 9-CGPA exemptions, condonation bands, or biometric cutoff windows—Numan Shah and guest academic contributors update both the interactive preset and its accompanying guide with an explicit Last Updated timestamp.',
        ],
        bullets: [
          'Lead Creator & Academic Data Editor: Numan Shah (mnumanbodla786@gmail.com)',
          'Mathematical Standard: Ceiling rounding (Math.ceil) for required classes; floor rounding (Math.floor) for safe bunks',
          'Privacy Principle: 100% client-side calculations in browser memory—zero roll numbers or personal identities stored on servers',
          'Community Contributions: Educators, university representatives, and HR analysts can submit verified updates via our Write For Us page',
        ],
      },
      {
        h2: 'Who Uses AttendancePulse Every Day',
        paragraphs: [
          'Our tools serve six distinct user groups: (1) College and BTech students tracking 75%–85% eligibility and safe bunks; (2) CBSE and ICSE Class 10 & 12 board candidates checking January registration cutoffs; (3) School teachers computing Average Daily Attendance, Average Number on Roll, and Shaala Siddhi annual rates; (4) Excel and Google Sheets users automating daily P/A/H/WO grids; (5) HR and BPO workforce planners running 21st-to-20th payroll cycles and shrinkage rates; and (6) ERP developers implementing SQL, PHP, and Java queries.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Who created and maintains AttendancePulse?',
        a: 'AttendancePulse is created and maintained by Numan Shah with editorial contributions from educators, engineering students, and HR analysts.',
      },
      {
        q: 'How can I request a new university attendance calculator?',
        a: 'Email your university’s official attendance circular or handbook link to mnumanbodla786@gmail.com and our team will add or update the preset.',
      },
    ],
  },
  methodology: {
    slug: '/methodology/',
    breadcrumbName: 'Methodology',
    title: 'Formula & Rounding Methodology — Exact Math Explained',
    description:
      'Transparent documentation of AttendancePulse calculation formulas, Math.ceil recovery rounding, Math.floor bunk limits, and edge-case rules.',
    h1: 'Formula & Rounding Methodology — Exact Math Explained',
    subtitle:
      'Every formula is verified by Numan Shah to mirror strict university ERP cutoffs, CBSE/ICSE registers, Excel sheets, and payroll engines.',
    lastUpdated: '2026-12-25',
    sections: [
      {
        h2: '1. Core Attendance Percentage Equation',
        paragraphs: [
          'All single-student and course-level calculators evaluate Attendance % = (Attended ÷ Total) × 100, where Attended represents verified present classes, hours, or effective half-day weighted days (Full Present + 0.5 × Half-Day), and Total represents actual working classes or days conducted excluding declared public holidays and cancelled lectures.',
          'When Total equals 0, division by zero is caught gracefully so the interface prompts the user for conducted sessions rather than returning NaN% or Infinity. Negative numbers and Attended > Total inputs are similarly blocked with clear inline guidance.',
        ],
      },
      {
        h2: '2. Why Required Classes Round UP (Math.ceil)',
        paragraphs: [
          'When current attendance falls below your target threshold P (for example 0.75, 0.80, or 0.85), each upcoming class you attend adds +1 to both Attended and Total. Solving (Attended + x) ÷ (Total + x) >= P yields x = (P × Total − Attended) ÷ (1 − P).',
          'Because university portals such as SRM Academia, VIT VTOP, Saveetha CAMU, and LPU UMS check floating-point eligibility strictly (>= 75.00%), stopping at a fractional answer like 12.1 classes leaves you at 74.9%. Therefore, AttendancePulse always rounds required recovery classes UP using Math.ceil(x - 1e-9).',
        ],
      },
      {
        h2: '3. Why Safe Bunks Round DOWN (Math.floor)',
        paragraphs: [
          'When current attendance equals or exceeds target P, skipping y upcoming classes leaves Attended fixed while Total grows to Total + y. Solving Attended ÷ (Total + y) >= P yields y = (Attended ÷ P) − Total.',
          'If y evaluates to 4.75 classes, skipping 5 classes would drop your attendance strictly below the target line. AttendancePulse always rounds safe bunks DOWN using Math.floor(y + 1e-9) so skipping the displayed count keeps you mathematically safe.',
        ],
      },
      {
        h2: '4. Whole-Class Register, NAR, Excel & HR Payroll Verification',
        paragraphs: [
          'For school registers, Class Attendance % divides Total Student-Days Present by (Average No. on Roll × Working Days) × 100. For NCERT Class 10 Economics, Net Attendance Ratio (NAR) divides attending children aged 14–15 by total children aged 14–15 × 100. For spreadsheets, formulas use native COUNTIF/COUNTIFS ratios without multiplying by 100 so Percent Style formatting works cleanly. For BPOs and payroll, shrinkage % divides Lost Hours by Scheduled Hours × 100, and salary proration multiplies Monthly Gross by (Payable Days ÷ Cycle Days).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does AttendancePulse use Math.ceil for recovery classes?',
        a: 'Because partial classes cannot be attended and strict ERP portals reject 74.9%. Rounding up guarantees you cross or meet the exact target percentage.',
      },
      {
        q: 'Why does AttendancePulse use Math.floor for safe bunks?',
        a: 'Rounding down ensures you never skip a fractional extra class that would drop your live percentage below 75%, 80%, or 85%.',
      },
    ],
  },
  contact: {
    slug: '/contact/',
    breadcrumbName: 'Contact Us',
    title: 'Contact AttendancePulse — Support & Campus Rules',
    description:
      'Contact founder Numan Shah at mnumanbodla786@gmail.com to request university presets, report formula issues, or submit educational guides.',
    h1: 'Contact AttendancePulse — Support, Presets & Feedback',
    subtitle: `Direct editorial and engineering contact: ${SITE_CONFIG.editorialEmail} (managed by ${SITE_CONFIG.authorName}).`,
    lastUpdated: '2026-12-24',
    sections: [
      {
        h2: 'Direct Contact Email & Typical Response Time',
        paragraphs: [
          `Whether you want to report a bug, request a calculator preset for your university, ask about spreadsheet formulas, or collaborate on educational guides, reach out directly to Numan Shah at ${SITE_CONFIG.editorialEmail}. Messages are reviewed daily and typically receive a response within 24 to 48 hours.`,
          'Because AttendancePulse operates as a privacy-first, zero-login platform without server-side user accounts, email is the fastest and safest way to share feedback without submitting personal tracking forms.',
        ],
      },
      {
        h2: 'How to Report an Updated University Attendance Policy',
        paragraphs: [
          'Academic councils occasionally revise minimum attendance rules, condonation bands, medical leave deadlines, or 9-CGPA exemptions. If your campus published a new circular, include your university name, exact threshold change (e.g., 75% vs 80% vs 85%), and a link or excerpt from the official handbook so we can verify and deploy the update promptly.',
        ],
      },
      {
        h2: 'Guest Writing, Partnerships & Media Inquiries',
        paragraphs: [
          'Educators, student coordinators, Excel power users, and HR professionals interested in contributing detailed guides can read our submission checklist on the Write For Us page or pitch an outline straight to mnumanbodla786@gmail.com.',
        ],
      },
    ],
  },
  privacy: {
    slug: '/privacy-policy/',
    breadcrumbName: 'Privacy Policy',
    title: 'Privacy Policy — Zero Server Data | AttendancePulse',
    description:
      'Read the AttendancePulse Privacy Policy: all calculator inputs stay 100% client-side in your browser, plus transparent disclosure of analytics tags.',
    h1: 'Privacy Policy — 100% Client-Side Calculator Guarantee',
    subtitle:
      'Your class counts, subject lists, and payroll inputs never leave your browser. Read how localStorage and site analytics work.',
    lastUpdated: '2026-12-25',
    sections: [
      {
        h2: '1. Zero Personal or Academic Data Stored on Servers',
        paragraphs: [
          'Every attendance percentage, safe bunk simulation, monthly calendar selection, Excel formula configuration, and HR salary calculation runs 100% client-side inside your own browser memory. AttendancePulse does not require registration, never asks for your student ID, roll number, university ERP password, or salary slip, and never transmits numeric calculator inputs to any backend database.',
        ],
      },
      {
        h2: '2. Browser LocalStorage Convenience',
        paragraphs: [
          'For your convenience when checking attendance between lectures, valid calculator inputs (such as attended count, conducted count, target percentage, and subject rows) are saved strictly inside localStorage on your own device. Invalid error states are never persisted. You can wipe saved values anytime by clicking "Reset" inside any calculator or clearing browser site data.',
        ],
      },
      {
        h2: '3. Google Tag Manager & Aggregate Usage Analytics',
        paragraphs: [
          'AttendancePulse loads Google Tag Manager (GTM-KKDN2Z54) across pages to understand aggregate page visits, popular calculator modes, and UX performance so we can prioritize new tools and fixes. No personal student attendance figures or form values are sent in analytics events. You may block third-party analytics tags using standard browser privacy controls or extensions without affecting calculator functionality.',
        ],
      },
      {
        h2: '4. Direct Email Correspondence',
        paragraphs: [
          `If you voluntarily email ${SITE_CONFIG.editorialEmail} regarding feedback or guest articles, we use your email address solely to reply to your inquiry and never sell, rent, or distribute contact details to third parties.`,
        ],
      },
    ],
  },
  terms: {
    slug: '/terms/',
    breadcrumbName: 'Terms of Service',
    title: 'Terms of Service — Usage Rules & Disclaimers',
    description:
      'Review the Terms of Service for AttendancePulse (www.attendancecalculators.online): acceptable use, educational nature, and liability limits.',
    h1: 'Terms of Service — AttendancePulse',
    subtitle:
      'By accessing or using www.attendancecalculators.online, you agree to these straightforward, transparent terms.',
    lastUpdated: '2026-12-25',
    sections: [
      {
        h2: '1. Educational & Informational Purpose',
        paragraphs: [
          'AttendancePulse (www.attendancecalculators.online), operated by Numan Shah, provides free interactive calculators, spreadsheet formula generators, and educational guides for students, teachers, Excel users, and HR professionals. All outputs are intended for personal planning, academic estimation, and educational reference only.',
        ],
      },
      {
        h2: '2. User Responsibility & Official Institutional Verification',
        paragraphs: [
          'Schools, universities, exam boards (including CBSE, CISCE, UGC, AICTE, SIMATS, SRMIST, VIT, KL University, LPU, VTU, JNTUH, Anna University, AKTU, DU, and TS SBTET), and corporate HR departments maintain official attendance registers and payroll records that govern actual eligibility, detention, condonation fees, and salary disbursement. You remain solely responsible for verifying figures against your institution’s live ERP portal or HR policy before taking absences or submitting official requests.',
        ],
      },
      {
        h2: '3. Acceptable Use & Intellectual Property',
        paragraphs: [
          'You may freely use our web calculators, install the offline PWA for personal academic/work use, copy generated Excel/Google Sheets/SQL/PHP/Java formulas into your own sheets or software projects, and share links to our pages. Automated scraping designed to overload hosting infrastructure, republishing entire guides verbatim without attribution, or misrepresenting AttendancePulse as an official university portal is prohibited.',
        ],
      },
      {
        h2: '4. No Warranty & Limitation of Liability',
        paragraphs: [
          'AttendancePulse tools are provided "as is" and "as available" without warranties of any kind, express or implied. While we rigorously test all formulas (see our Methodology page), neither AttendancePulse nor Numan Shah shall be liable for exam debarment, condonation fees, academic penalties, payroll discrepancies, or indirect damages resulting from reliance on estimated calculations or outdated university circulars.',
        ],
      },
      {
        h2: '5. Analytics, Updates & Contact Information',
        paragraphs: [
          `Site usage is subject to our Privacy Policy regarding browser localStorage and Google Tag Manager analytics. We reserve the right to update these Terms of Service as new features launch. Questions regarding these terms may be sent anytime to ${SITE_CONFIG.editorialEmail}.`,
        ],
      },
    ],
  },
  disclaimer: {
    slug: '/disclaimer/',
    breadcrumbName: 'Disclaimer',
    title: 'Academic & Policy Disclaimer — AttendancePulse',
    description:
      'Important educational disclaimer: university, CBSE/ICSE board, and corporate HR attendance policies vary by semester circular and official ERP logs.',
    h1: 'Academic & Institutional Policy Disclaimer',
    subtitle:
      'Always verify official detention, condonation, and payroll figures against your institution’s live ERP or HR handbook.',
    lastUpdated: '2026-12-23',
    sections: [
      {
        h2: '1. Independent Educational Utility (No Institutional Affiliation)',
        paragraphs: [
          'AttendancePulse (www.attendancecalculators.online) is an independent educational web application created by Numan Shah. We are not officially affiliated with, endorsed by, or connected to Saveetha University (SIMATS/SEC), SRMIST, VIT, KL University, Lovely Professional University (LPU), VTU, JNTUH, Anna University, AKTU, Delhi University, TS SBTET, CBSE, CISCE, Microsoft, or Google.',
        ],
      },
      {
        h2: '2. Semester Circulars & Department Exceptions',
        paragraphs: [
          'Institutional attendance policies evolve across academic calendars. Variations in 9-CGPA exemptions, condonation fee windows (such as 65%–74.9% vs 75%–79.9%), lab-hour weightings, Duty Leave cutoffs, and biometric grace minutes frequently depend on your specific department, degree program, and current semester circular. Always cross-check your live portal before deciding to skip classes.',
        ],
      },
      {
        h2: '3. Spreadsheet, Code & Payroll Advisory',
        paragraphs: [
          'Excel, Google Sheets, SQL, PHP, Java, and HR payroll calculations provided on this site follow widely accepted mathematical standards. Companies should validate statutory labor compliance, overtime multipliers, and tax/PF/ESIC deductions with qualified payroll and legal advisors before running live salary disbursements.',
        ],
      },
    ],
  },
};

export const TrustPage: React.FC<TrustPageProps> = ({ kind }) => {
  const data = TRUST_CONTENT[kind];

  const jsonLdGraph = useMemo(() => {
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebPage',
        name: data.title,
        url: `${SITE_CONFIG.domain}${data.slug}`,
        datePublished: '2026-12-01',
        dateModified: data.lastUpdated,
        author: { '@id': `${SITE_CONFIG.domain}/#founder` },
        publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: data.breadcrumbName,
            item: `${SITE_CONFIG.domain}${data.slug}`,
          },
        ],
      },
    ];

    if (data.faqs && data.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: data.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }

    if (kind === 'methodology') {
      graph.push({
        '@type': 'DefinedTermSet',
        name: 'Attendance Calculation Rounding Rules',
        hasDefinedTerm: [
          {
            '@type': 'DefinedTerm',
            name: 'Required Recovery Classes (Math.ceil)',
            description:
              'Calculated as Math.ceil((TargetRatio * Total - Attended) / (1 - TargetRatio)) so students strictly meet or exceed institutional ERP cutoffs.',
          },
          {
            '@type': 'DefinedTerm',
            name: 'Safe Bunks Remaining (Math.floor)',
            description:
              'Calculated as Math.floor((Attended / TargetRatio) - Total) so skipping the recommended number of classes never drops attendance below target.',
          },
        ],
      });
    }

    return graph;
  }, [data, kind]);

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
                {data.breadcrumbName}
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
              <div className="eeat-bar" style={{ marginTop: 12 }}>
                <span className="eeat-pill">
                  <UserCheck size={14} color="#0B5D51" />
                  Edited by {SITE_CONFIG.authorName} ({SITE_CONFIG.authorRole})
                </span>
                <span className="eeat-pill">Last Updated: {data.lastUpdated}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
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
              {s.paragraphs.map((p) => (
                <p key={p} style={{ color: 'var(--text-body)', fontSize: '1.02rem' }}>
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul style={{ paddingLeft: 20, margin: '8px 0 0', color: 'var(--text-body)', display: 'grid', gap: 6 }}>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}

          {data.faqs && (
            <article className="ui-card">
              <h2>Frequently Asked Questions</h2>
              <div className="faq-list" style={{ marginTop: 12 }}>
                {data.faqs.map((f) => (
                  <details key={f.q} className="faq-item" open>
                    <summary>
                      <span>{f.q}</span>
                    </summary>
                    <div className="faq-answer">
                      <p style={{ margin: 0 }}>{f.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </article>
          )}

          <div className="ui-card pattern-graph-coral" style={{ borderColor: '#FDBA74' }}>
            <h3>Direct Contact, Policies &amp; Site Directory</h3>
            <p style={{ margin: '4px 0 12px' }}>
              Email {SITE_CONFIG.authorName} anytime at{' '}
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
              <Link to="/terms/" className="btn btn-outline btn-sm">
                Terms of Service
              </Link>
              <Link to="/privacy-policy/" className="btn btn-outline btn-sm">
                Privacy Policy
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
