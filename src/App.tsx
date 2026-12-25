import React, { useEffect } from 'react';
import { Route, Routes, useLocation, Link } from 'react-router-dom';
import { CALCULATOR_PAGES } from './data/calculators';
import { BLOG_POSTS } from './data/blogs';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { CalculatorLandingPage } from './pages/CalculatorLandingPage';
import { BlogHubPage } from './pages/BlogHubPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { WriteForUsPage } from './pages/WriteForUsPage';
import { HtmlSitemapPage } from './pages/HtmlSitemapPage';
import { TrustPage } from './pages/TrustPages';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const NotFoundPage: React.FC = () => (
  <main className="hero-section pattern-graph-hero" style={{ padding: '72px 0' }}>
    <div className="container" style={{ maxWidth: 680, textAlign: 'center' }}>
      <h1>Page Not Found</h1>
      <p className="hero-subtitle" style={{ margin: '10px auto 24px' }}>
        The page you requested could not be found. Jump back to our Attendance Calculator or explore
        all tools via the HTML Sitemap.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
        <Link to="/" className="btn btn-primary">
          Attendance Calculator Home
        </Link>
        <Link to="/sitemap/" className="btn btn-outline">
          HTML Sitemap
        </Link>
      </div>
    </div>
  </main>
);

export const App: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <SiteHeader />
      <Routes>
        {CALCULATOR_PAGES.map((calc) => (
          <Route
            key={calc.slug}
            path={calc.slug}
            element={<CalculatorLandingPage spec={calc} />}
          />
        ))}
        <Route path="/blog/" element={<BlogHubPage />} />
        <Route path="/blog" element={<BlogHubPage />} />
        {BLOG_POSTS.map((post) => (
          <Route
            key={post.slug}
            path={post.slug}
            element={<BlogPostPage post={post} />}
          />
        ))}
        <Route path="/write-for-us/" element={<WriteForUsPage />} />
        <Route path="/write-for-us" element={<WriteForUsPage />} />
        <Route path="/sitemap/" element={<HtmlSitemapPage />} />
        <Route path="/sitemap" element={<HtmlSitemapPage />} />
        <Route path="/about/" element={<TrustPage kind="about" />} />
        <Route path="/methodology/" element={<TrustPage kind="methodology" />} />
        <Route path="/contact/" element={<TrustPage kind="contact" />} />
        <Route path="/privacy-policy/" element={<TrustPage kind="privacy" />} />
        <Route path="/disclaimer/" element={<TrustPage kind="disclaimer" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <SiteFooter />
    </>
  );
};

export default App;
