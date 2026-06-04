import React, { useState, useMemo, useRef } from 'react';
import { createPageUrl } from '../utils';
import { Loader2, BookOpen, Rss } from "lucide-react";
import { Helmet } from 'react-helmet-async';
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import SchemaMarkup from "@/components/SchemaMarkup";
import SEO from "@/components/SEO";
import { ROUTE_SEO } from "@/components/seo/seoConfig";
import { trackEvent } from '@/components/GoogleAnalytics';

const RSS_URL = 'https://kodebase.us/functions/rss';

import ResourcesHero from '@/components/resources-redesign/ResourcesHero';
import ResourcesFeatured from '@/components/resources-redesign/ResourcesFeatured';
import ResourcesFilters from '@/components/resources-redesign/ResourcesFilters';
import ResourcesPostCard from '@/components/resources-redesign/ResourcesPostCard';
import ResourcesNewsletter from '@/components/resources-redesign/ResourcesNewsletter';
import ResourcesHireCTA from '@/components/resources-redesign/ResourcesHireCTA';

const STATIC_CATEGORIES = ['Tutorials', 'Guides', 'Case Studies', 'Tips & Tricks'];

const posts = [
  {
    id: 2,
    title: "10 Prompt Engineering Tips for Developers",
    excerpt: "Master the art of writing effective prompts to get better results from AI coding assistants.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f21c7ec21_generated_image.png",
    category: "Guides",
    author: "Will Kode",
    date: "Nov 22, 2024",
    readTime: "8 min read"
  },
  {
    id: 3,
    title: "Building Your First SaaS: A Step-by-Step Tutorial",
    excerpt: "From idea to launch, learn how to build and deploy your first SaaS application using AI-assisted development.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/7efcea2ed_generated_image.png",
    category: "Guides",
    author: "Will Kode",
    date: "Nov 18, 2024",
    readTime: "15 min read"
  },
  {
    id: 4,
    title: "How I Built 130+ Apps: Lessons Learned",
    excerpt: "Insights and strategies from three decades of software development and what it takes to ship consistently.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/3dafe2b38_generated_image.png",
    category: "Guides",
    author: "Will Kode",
    date: "Nov 15, 2024",
    readTime: "10 min read"
  },
  {
    id: 5,
    title: "Marketing Strategies for Indie Developers",
    excerpt: "Proven marketing techniques to grow your user base without a massive budget.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/903e1ed29_generated_image.png",
    category: "Guides",
    author: "Will Kode",
    date: "Nov 10, 2024",
    readTime: "9 min read"
  },
  {
    id: 6,
    title: "Essential AI Tools for Modern Development",
    excerpt: "A curated list of the best AI tools that every developer should have in their toolkit.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/53964d33a_generated_image.png",
    category: "Guides",
    author: "Will Kode",
    date: "Nov 5, 2024",
    readTime: "6 min read"
  }
];

const buildPostUrl = (post) => {
  if (post.isDb) {
    const cat = (post.category || 'guides').toLowerCase().replace(/\s+&\s+/g, '-and-').replace(/\s+/g, '-');
    return `/resources/${cat}/${post.slug}`;
  }
  return createPageUrl(post.slug || 'Resources');
};

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const browseRef = useRef(null);

  const { data: dbPosts = [], isLoading } = useQuery({
    queryKey: ['blogPosts'],
    queryFn: () => base44.entities.BlogPost.filter({ status: 'published' }, '-created_date'),
  });

  // Convert DB posts to the same shape as hardcoded posts
  const dbPostsMapped = useMemo(() => dbPosts.map(p => ({
    id: p.id,
    title: p.title,
    excerpt: p.excerpt || p.content?.substring(0, 150) + '...',
    image: p.featured_image,
    category: p.categories?.[0] || 'Guides',
    categories: p.categories || [],
    author: p.author || 'Will Kode',
    date: new Date(p.created_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    readTime: p.read_time || '5 min read',
    slug: p.slug,
    isDb: true,
  })), [dbPosts]);

  // Merge hardcoded + DB posts, DB posts first
  const allPosts = useMemo(() => [...dbPostsMapped, ...posts], [dbPostsMapped]);

  // GA4: search event for blog
  React.useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 3) return;
    const t = setTimeout(() => {
      try {
        trackEvent('search', { search_term: q, search_scope: 'blog' });
      } catch (_e) { /* non-blocking */ }
    }, 800);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const filteredPosts = useMemo(() => allPosts.filter(post => {
    const matchesCategory = activeCategory === 'All'
      || post.category === activeCategory
      || (post.categories && post.categories.includes(activeCategory));
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [activeCategory, searchQuery, allPosts]);

  // Build dynamic categories from all posts with counts
  const categories = useMemo(() => {
    const catSet = new Set(STATIC_CATEGORIES);
    dbPostsMapped.forEach(p => {
      if (p.category) catSet.add(p.category);
      if (p.categories) p.categories.forEach(c => catSet.add(c));
    });
    return ['All', ...Array.from(catSet).sort()];
  }, [dbPostsMapped]);

  // Calculate featured post and category counts
  const featuredPost = allPosts.filter(p => !p.series)[0];

  const categoryCounts = useMemo(() => {
    const counts = {};
    counts['All'] = allPosts.filter(p => !p.series).length - 1;
    categories.forEach(cat => {
      if (cat !== 'All') {
        counts[cat] = allPosts.filter(p =>
          !p.series &&
          (p.category === cat || (p.categories && p.categories.includes(cat)))
        ).length - (featuredPost && (featuredPost.category === cat || featuredPost.categories?.includes(cat)) ? 1 : 0);
      }
    });
    return counts;
  }, [allPosts, categories, featuredPost]);

  const gridPosts = filteredPosts.filter(p => p.id !== featuredPost?.id && !p.series);

  const scrollToBrowse = () => {
    browseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <SEO
        pageName="Resources"
        title={ROUTE_SEO.resources.title}
        description={ROUTE_SEO.resources.description}
        url="https://kodebase.us/Resources"
      />
      <Helmet>
        <link rel="alternate" type="application/rss+xml" title="KodeBase Blog RSS" href={RSS_URL} />
      </Helmet>
      {/* Schema Markup — preserved */}
      {dbPostsMapped.length > 0 && (
        <SchemaMarkup schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "KodeBase Blog & Resources",
          "itemListElement": dbPostsMapped.slice(0, 30).map((p, i) => ({
            "@type": "ListItem",
            "position": i + 1,
            "url": `https://kodebase.us/resources/${(p.category || 'guides').toLowerCase().replace(/\s+&\s+/g, '-and-').replace(/\s+/g, '-')}/${p.slug}`,
            "item": {
              "@type": "BlogPosting",
              "headline": p.title,
              "description": p.excerpt,
              "image": p.image,
              "author": { "@type": "Person", "name": p.author },
              "url": `https://kodebase.us/resources/${(p.category || 'guides').toLowerCase().replace(/\s+&\s+/g, '-and-').replace(/\s+/g, '-')}/${p.slug}`
            }
          }))
        }} />
      )}
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Resources", "item": "https://kodebase.us/Resources" }
        ]
      }} />

      <ResourcesHero totalCount={allPosts.length} onBrowse={scrollToBrowse} />

      {featuredPost && (
        <ResourcesFeatured post={featuredPost} postUrl={buildPostUrl(featuredPost)} />
      )}

      {/* Browse all */}
      <section ref={browseRef} className="border-b border-gray-800/50">
        <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
          <div className="mb-10">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              The full library
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
              Browse all articles
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
              Filter by category, search by keyword, and find the article you need.
            </p>
            <a
              href={RSS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-orange-400 hover:text-orange-300 transition-colors"
            >
              <Rss className="w-4 h-4" />
              Subscribe via RSS
            </a>
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <aside className="lg:w-64 shrink-0 order-2 lg:order-1">
              <div className="lg:sticky lg:top-24">
                <ResourcesHireCTA />
              </div>
            </aside>

            {/* Main */}
            <div className="flex-1 min-w-0 order-1 lg:order-2">
              <ResourcesFilters
                search={searchQuery}
                setSearch={setSearchQuery}
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                categories={categories}
                categoryCounts={categoryCounts}
                resultsCount={gridPosts.length}
              />

              {isLoading && (
                <div className="flex items-center justify-center py-12 mt-10">
                  <Loader2 className="w-6 h-6 animate-spin text-red-500" />
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5 mt-10">
                {gridPosts.map(post => (
                  <ResourcesPostCard
                    key={post.id}
                    post={post}
                    postUrl={buildPostUrl(post)}
                  />
                ))}
              </div>

              {!isLoading && gridPosts.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                  <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-50" />
                  <p className="text-base font-medium text-gray-400">No articles found</p>
                  <p className="text-sm mt-1">Try a different search or category</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <ResourcesNewsletter />
    </div>
  );
}