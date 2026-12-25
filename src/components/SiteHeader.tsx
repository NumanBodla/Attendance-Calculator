import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calculator, ChevronDown, Menu, X, PenLine } from 'lucide-react';
import {
  SITE_CONFIG,
  CORE_NAV_LINKS,
  UNIVERSITY_NAV_LINKS,
  PRO_TOOLS_NAV_LINKS,
} from '../data/siteConfig';

export const SiteHeader: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
          <span className="brand-badge" aria-hidden="true">
            <Calculator size={19} strokeWidth={2.5} />
          </span>
          <span>{SITE_CONFIG.brandName}</span>
        </Link>

        <nav className="nav-desktop" aria-label="Main navigation">
          <div className="nav-dropdown">
            <Link
              to="/"
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              Calculators <ChevronDown size={15} />
            </Link>
            <div className="nav-dropdown-menu">
              <Link to="/">Main Attendance Calculator</Link>
              {CORE_NAV_LINKS.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="nav-dropdown">
            <Link
              to="/university-attendance-calculators/"
              className={`nav-link ${
                location.pathname.includes('university') ||
                location.pathname.includes('saveetha') ||
                location.pathname.includes('srm') ||
                location.pathname.includes('vit') ||
                location.pathname.includes('kl-') ||
                location.pathname.includes('lpu')
                  ? 'active'
                  : ''
              }`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              Universities <ChevronDown size={15} />
            </Link>
            <div className="nav-dropdown-menu">
              {UNIVERSITY_NAV_LINKS.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="nav-dropdown">
            <Link
              to="/excel-attendance-calculator/"
              className={`nav-link ${
                location.pathname.includes('excel') || location.pathname.includes('employee-hr')
                  ? 'active'
                  : ''
              }`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              Excel &amp; HR <ChevronDown size={15} />
            </Link>
            <div className="nav-dropdown-menu">
              {PRO_TOOLS_NAV_LINKS.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/blog/"
            className={`nav-link ${location.pathname.startsWith('/blog') ? 'active' : ''}`}
          >
            Guides &amp; Blog
          </Link>

          <Link
            to="/write-for-us/"
            className={`nav-link ${location.pathname === '/write-for-us/' ? 'active' : ''}`}
          >
            Write For Us
          </Link>
        </nav>

        <div className="header-actions">
          <Link to="/75-attendance-calculator/" className="btn btn-primary btn-sm">
            75% Rule Check
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            Attendance Calculator (Home)
          </Link>
          {CORE_NAV_LINKS.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
              {item.label}
            </Link>
          ))}
          {UNIVERSITY_NAV_LINKS.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
              {item.label}
            </Link>
          ))}
          {PRO_TOOLS_NAV_LINKS.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link to="/blog/" onClick={() => setMobileOpen(false)}>
            Blog Guides Hub (22+ Articles)
          </Link>
          <Link to="/write-for-us/" onClick={() => setMobileOpen(false)}>
            <PenLine size={15} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
            Write For Us
          </Link>
          <Link to="/sitemap/" onClick={() => setMobileOpen(false)}>
            HTML &amp; XML Sitemap
          </Link>
        </div>
      )}
    </header>
  );
};
