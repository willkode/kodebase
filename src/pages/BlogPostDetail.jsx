import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Share2, ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import SchemaMarkup from '@/components/SchemaMarkup';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import BlogMarkdownRenderer from '@/components/blog/BlogMarkdownRenderer';
import BlogSidebarHireCTA from '@/components/blog/BlogSidebarHireCTA';
import BlogSidebarRecentPosts from '@/components/blog/BlogSidebarRecentPosts';
import BlogSidebarNewsletter from '@/components/blog/BlogSidebarNewsletter';
import { trackEvent } from '@/components/GoogleAnalytics';

export default function BlogPostDetail() {
  const { slug: paramSlug } = useParams();
  const urlParams = new URLSearchParams(window.location.search);
  const slug = paramSlug || urlParams.get('slug');

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['blogPost', slug],
    queryFn: () => base44.entities.BlogPost.filter({ slug, status: 'published' }),
    enabled: !!slug,
  });

  const post = posts[0];

  // GA4: blog_post_view — fire once when the post loads
  React.useEffect(() => {
    if (!post) return;
    try {
      trackEvent('blog_post_view', {
        post_title: post.title,
        post_slug: post.slug,
        post_category: post.categories?.[0] || '',
        author: post.author || 'Will Kode',
      });
    } catch (_e) { /* non-blocking */ }
  }, [post?.slug]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-700 border-t-red-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Post not found</h1>
          <Link to="/Resources">
            <Button className="bg-red-600 hover:bg-red-700 text-white">Back to Resources</Button>
          </Link>
        </div>
      </div>
    );
  }

  const categorySlug = (post.categories?.[0] || 'general')
    .toLowerCase()
    .replace(/[\s&]+/g, '-');
  const canonicalUrl = `https://kodebase.us/resources/${categorySlug}/${post.slug}`;

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      {/* SEO + Schema — preserved exactly */}
      <SEO
        pageName={post.slug}
        title={post.meta_title || post.title}
        description={post.meta_description || post.excerpt}
        image={post.og_image || post.featured_image}
        type="article"
        author={post.author || 'Will Kode'}
        publishedTime={post.created_date}
        url={canonicalUrl}
      />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "description": post.excerpt || '',
        "image": post.featured_image,
        "author": {
          "@type": "Person",
          "name": post.author || 'Will Kode',
          "@id": "https://kodebase.us/#person"
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://kodebase.us/#organization",
          "name": "KodeBase",
          "logo": {
            "@type": "ImageObject",
            "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png"
          }
        },
        "datePublished": new Date(post.created_date).toISOString(),
        "dateModified": new Date(post.updated_date || post.created_date).toISOString(),
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonicalUrl
        },
        "keywords": (post.tags || []).join(', ')
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://kodebase.us/Resources" },
          { "@type": "ListItem", "position": 3, "name": post.categories?.[0] || 'Article', "item": "https://kodebase.us/Resources" },
          { "@type": "ListItem", "position": 4, "name": post.title, "item": canonicalUrl }
        ]
      }} />

      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-red-600/10 via-red-600/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-6 pt-8 pb-20">
        {/* Back link */}
        <Link
          to="/Resources"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Resources
        </Link>

        {/* HERO — full width above the 2-col grid */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="max-w-3xl mb-10"
        >
          {/* Article eyebrow */}
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-3.5 h-3.5 text-red-400" />
            <span className="text-[11px] uppercase tracking-widest text-red-400 font-bold">
              Article
            </span>
          </div>

          {/* Categories */}
          {post.categories?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {post.categories.map(cat => (
                <span
                  key={cat}
                  className="bg-red-500/10 border border-red-500/30 text-red-300 text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider"
                >
                  {cat}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-white mb-5 leading-[1.1] tracking-tight">
            {post.title}
          </h1>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-gray-300 text-lg leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </motion.div>

        {/* 2-COLUMN GRID: article + sidebar */}
        <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-10 lg:gap-12">
          {/* MAIN ARTICLE COLUMN */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.05 }}
            className="min-w-0"
          >
            {/* Meta strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-gray-800">
              <div className="flex flex-wrap items-center gap-5 text-sm">
                {post.author && (
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white font-bold shadow-md text-sm">
                      {post.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-white font-medium leading-tight">{post.author}</div>
                      <div className="text-gray-500 text-[11px]">Author</div>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(post.created_date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
                {post.read_time && (
                  <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                    <Clock className="w-3.5 h-3.5" />
                    {post.read_time}
                  </div>
                )}
              </div>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors px-3.5 py-2 rounded-lg hover:bg-white/5 border border-gray-800 hover:border-gray-700 text-sm"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </button>
            </div>

            {/* Featured image */}
            {post.featured_image && (
              <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-xl mb-10">
                <img
                  src={post.featured_image}
                  alt={post.title}
                  className="w-full aspect-video object-cover"
                />
              </div>
            )}

            {/* Conditional RLS promo banner — preserved exactly */}
            {slug === 'crud-rbac-abac-base44-apps' && (
              <Link
                to="/prompts/base44-rls-audit-fix"
                className="flex flex-col sm:flex-row gap-5 bg-gradient-to-br from-red-600/15 via-[#0d1117] to-orange-600/10 border border-red-500/40 rounded-xl p-6 mb-8 hover:border-red-500/70 transition-colors group"
              >
                <div className="flex flex-col items-center gap-3 shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                    <ShieldCheck className="w-8 h-8 text-red-400" />
                  </div>
                  <span className="bg-green-500 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">Free</span>
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-red-400 mb-1">Prompt Library</p>
                    <h3 className="text-white font-bold text-lg leading-snug mb-2">Base44 RLS Audit &amp; Fix Prompt</h3>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      Everything you just read about CRUD, RBAC, and ABAC can be put into action immediately. This ready-made prompt walks through every entity in your app, audits your RLS rules, identifies role misconfigurations, and outputs exact fixes — no guesswork required.
                    </p>
                    <ul className="space-y-1.5 text-sm text-gray-400">
                      <li className="flex items-center gap-2"><span className="text-green-400 font-bold">✓</span> Audits all entity read / write / delete permissions</li>
                      <li className="flex items-center gap-2"><span className="text-green-400 font-bold">✓</span> Flags RBAC &amp; ABAC gaps with actionable fixes</li>
                      <li className="flex items-center gap-2"><span className="text-green-400 font-bold">✓</span> Works on any Base44 app — copy, paste, run</li>
                    </ul>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-red-400 font-semibold text-sm group-hover:gap-3 transition-all">
                    View Prompt in Library <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            )}

            {/* Article body */}
            <div className="bg-[#0d1117] border border-gray-800 rounded-2xl p-6 sm:p-10 md:p-12 shadow-xl">
              <BlogMarkdownRenderer content={post.content} />
            </div>

            {/* Tags */}
            {post.tags?.length > 0 && (
              <div className="mt-10 bg-[#111827] border border-gray-800 rounded-xl p-6">
                <p className="text-[11px] uppercase tracking-widest text-gray-500 font-bold mb-3">
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <span
                      key={tag}
                      className="relative bg-gray-800 text-gray-400 text-xs px-3 py-1.5 rounded-lg border border-transparent hover:text-red-400 transition-colors"
                      style={{
                        backgroundImage: 'linear-gradient(#111827, #111827), linear-gradient(90deg, #f87171, #fb923c)',
                        backgroundOrigin: 'border-box',
                        backgroundClip: 'content-box, border-box',
                        borderWidth: '1px',
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Inline final CTA — back to library */}
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#111827] border border-gray-800 rounded-2xl p-6">
              <div>
                <p className="text-white font-semibold">Enjoyed this article?</p>
                <p className="text-gray-400 text-sm">Browse more guides, tutorials, and prompts.</p>
              </div>
              <Link
                to="/Resources"
                className="inline-flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold py-2.5 px-4 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
              >
                More Articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.article>

          {/* SIDEBAR */}
          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
            className="space-y-6"
          >
            <BlogSidebarHireCTA />
            <BlogSidebarRecentPosts currentSlug={slug} />
            <BlogSidebarNewsletter />
          </motion.aside>
        </div>
      </div>
    </div>
  );
}