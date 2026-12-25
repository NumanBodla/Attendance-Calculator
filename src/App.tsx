import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CALCULATOR_PAGES } from './data/calculators';
import { BLOG_META } from './data/blogMeta';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { CalculatorLandingPage } from './pages/CalculatorLandingPage';
import { BlogPostRoute } from './pages/BlogPostRoute';
import {
  LazyBlogHubRoute,
  LazyWriteForUsRoute,
  LazySitemapRoute,
  LazyTrustRoute,
  LazyNotFoundRoute,
} from './pages/LazySecondaryRoutes';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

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
        <Route path="/blog/" element={<LazyBlogHubRoute />} />
        <Route path="/blog" element={<LazyBlogHubRoute />} />
        {BLOG_META.map((post) => (
          <Route
            key={post.slug}
            path={post.slug}
            element={<BlogPostRoute slug={post.slug} />}
          />
        ))}
        <Route path="/write-for-us/" element={<LazyWriteForUsRoute />} />
        <Route path="/write-for-us" element={<LazyWriteForUsRoute />} />
        <Route path="/sitemap/" element={<LazySitemapRoute />} />
        <Route path="/sitemap" element={<LazySitemapRoute />} />
        <Route path="/about/" element={<LazyTrustRoute kind="about" />} />
        <Route path="/methodology/" element={<LazyTrustRoute kind="methodology" />} />
        <Route path="/contact/" element={<LazyTrustRoute kind="contact" />} />
        <Route path="/privacy-policy/" element={<LazyTrustRoute kind="privacy" />} />
        <Route path="/terms/" element={<LazyTrustRoute kind="terms" />} />
        <Route path="/disclaimer/" element={<LazyTrustRoute kind="disclaimer" />} />
        <Route path="*" element={<LazyNotFoundRoute />} />
      </Routes>
      <SiteFooter />
    </>
  );
};

export default App;
