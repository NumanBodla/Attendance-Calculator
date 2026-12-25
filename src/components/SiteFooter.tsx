import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Mail, FileCode2 } from 'lucide-react';
import {
  SITE_CONFIG,
  CORE_NAV_LINKS,
  UNIVERSITY_NAV_LINKS,
  PRO_TOOLS_NAV_LINKS,
  TRUST_PAGES,
} from '../data/siteConfig';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="site-footer pattern-graph-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: '#E85D3F',
                  color: '#FFFFFF',
                }}
                aria-hidden="true"
              >
                <Calculator size={20} />
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.25rem',
                  color: '#FFFFFF',
                }}
              >
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p style={{ color: '#D1FAE5', fontSize: '0.92rem', maxWidth: 320, margin: '0 0 14px' }}>
              Fast, mobile-first online attendance calculators for students, universities, school
              registers, Excel formulas, and HR payroll teams.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to="/write-for-us/" className="btn btn-primary btn-sm">
                Write For Us
              </Link>
              <Link
                to="/sitemap/"
                className="btn btn-outline btn-sm"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                  borderColor: 'rgba(167,243,208,0.45)',
                }}
              >
                <FileCode2 size={15} /> HTML Sitemap
              </Link>
            </div>
            <p style={{ marginTop: 14, fontSize: '0.86rem', color: '#A7F3D0' }}>
              <Mail size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
              Editorial &amp; Guest Posts:{' '}
              <a
                href={`mailto:${SITE_CONFIG.editorialEmail}`}
                style={{ color: '#FDE68A', fontWeight: 700 }}
              >
                {SITE_CONFIG.editorialEmail}
              </a>
            </p>
          </div>

          <div>
            <p className="footer-heading">Core Calculators</p>
            <ul className="footer-links">
              <li>
                <Link to="/">Attendance Calculator (Home)</Link>
              </li>
              {CORE_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              {PRO_TOOLS_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-heading">University Tools</p>
            <ul className="footer-links">
              {UNIVERSITY_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/blog/">Blog Guides Hub (22+)</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-heading">Resources &amp; Trust</p>
            <ul className="footer-links">
              {TRUST_PAGES.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li>
                <a href="/sitemap.xml">XML Sitemap Index</a>
              </li>
              <li>
                <a href="/llms.txt">AI / llms.txt Spec</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All calculations run 100%
            privately in your browser.
          </span>
          <span style={{ fontWeight: 700, color: '#FEF3C7' }}>
            Made with ❤️ by Numan
          </span>
        </div>
      </div>
    </footer>
  );
};
