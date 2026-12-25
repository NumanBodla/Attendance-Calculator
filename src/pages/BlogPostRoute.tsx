import React, { useEffect, useState } from 'react';
import type { BlogPostSpec } from '../data/blogs';
import type { BlogPostPage as BlogPostPageType } from './BlogPostPage';
import type { NotFoundPage as NotFoundPageType } from './NotFoundPage';

interface LoadedBlogBundle {
  blogMap: Record<string, BlogPostSpec>;
  BlogPostPage: typeof BlogPostPageType;
  NotFoundPage: typeof NotFoundPageType;
}

let cachedBundle: LoadedBlogBundle | null = null;

export function setBlogBundleSync(bundle: LoadedBlogBundle): void {
  cachedBundle = bundle;
}

export async function preloadBlogData(): Promise<LoadedBlogBundle> {
  if (cachedBundle) return cachedBundle;
  const [blogsMod, postPageMod, nfMod] = await Promise.all([
    import('../data/blogs'),
    import('./BlogPostPage'),
    import('./NotFoundPage'),
  ]);
  cachedBundle = {
    blogMap: blogsMod.BLOG_MAP,
    BlogPostPage: postPageMod.BlogPostPage,
    NotFoundPage: nfMod.NotFoundPage,
  };
  return cachedBundle;
}

export const BlogPostRoute: React.FC<{ slug: string }> = ({ slug }) => {
  const [bundle, setBundle] = useState<LoadedBlogBundle | null>(cachedBundle);

  useEffect(() => {
    if (!bundle) {
      preloadBlogData().then((b) => setBundle(b));
    }
  }, [bundle]);

  if (!bundle) {
    return (
      <main className="hero-section pattern-graph-hero" style={{ padding: '48px 0' }}>
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="ui-card" style={{ minHeight: 240 }}>
            <p style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>Loading guide...</p>
          </div>
        </div>
      </main>
    );
  }

  const post = bundle.blogMap[slug];
  if (!post) {
    const NF = bundle.NotFoundPage;
    return <NF />;
  }
  const Page = bundle.BlogPostPage;
  return <Page post={post} />;
};
