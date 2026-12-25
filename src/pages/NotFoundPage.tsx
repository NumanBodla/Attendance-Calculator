import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, BookOpen, Compass, Search } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageHead } from '../components/SchemaHead';

export const NotFoundPage: React.FC = () => {
  usePageHead({
    title: 'Page Not Found (404) — AttendancePulse',
    description:
      'The page you requested could not be found. Open our interactive Attendance Calculator, 75% Rule tool, University Calculators, or HTML Sitemap.',
    canonicalPath: '/404/',
    jsonLdGraph: [
      {
        '@type': 'WebPage',
        name: '404 Page Not Found',
        url: `${SITE_CONFIG.domain}/404.html`,
      },
    ],
  });

  useEffect(() => {
    let robotsEl = document.querySelector('meta[name="robots"]');
    if (!robotsEl) {
      robotsEl = document.createElement('meta');
      robotsEl.setAttribute('name', 'robots');
      document.head.appendChild(robotsEl);
    }
    robotsEl.setAttribute('content', 'noindex, follow');
    return () => {
      robotsEl?.remove();
    };
  }, []);

  return (
    <main className="hero-section pattern-graph-hero" style={{ padding: '64px 0' }}>
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="calc-card" style={{ textAlign: 'center', padding: '36px 24px' }}>
          <span className="section-eyebrow coral">
            <Search size={14} /> 404 — Page Not Found
          </span>
          <h1 style={{ marginTop: 6 }}>Oops! That Page Could Not Be Found</h1>
          <p className="hero-subtitle" style={{ margin: '10px auto 24px' }}>
            The link may have moved or been mistyped. Jump straight back into our interactive
            attendance tools or browse all 46 pages from the sitemap below.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/" className="btn btn-primary">
              <Calculator size={17} /> Attendance Calculator Home
            </Link>
            <Link to="/75-attendance-calculator/" className="btn btn-emerald">
              75% Attendance Calculator
            </Link>
            <Link to="/bunk-calculator/" className="btn btn-outline">
              Class Bunk Planner
            </Link>
            <Link to="/blog/" className="btn btn-outline">
              <BookOpen size={17} /> 22+ Guides
            </Link>
            <Link to="/sitemap/" className="btn btn-outline">
              <Compass size={17} /> HTML Sitemap
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
