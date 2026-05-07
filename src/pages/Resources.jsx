import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Search, Clock, ArrowRight, BookOpen, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import SchemaMarkup from "@/components/SchemaMarkup";
import { trackEvent } from '@/components/GoogleAnalytics';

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

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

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

  return (
    <div className="bg-[#0a0e17] min-h-screen">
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
      <section className="relative pt-12 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <BookOpen className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">Resource Library</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Blog & Resources</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Guides, tutorials, and insights to help you build better apps faster
            </p>
          </div>

          {/* Featured Post */}
          {featuredPost && (
            <Link
              to={`/resources/${(featuredPost.category || 'guides').toLowerCase().replace(/\s+&\s+/g, '-and-').replace(/\s+/g, '-')}/${featuredPost.slug}`}
              onClick={() => window.scrollTo(0, 0)}
              className="grid lg:grid-cols-2 gap-0 mb-12 bg-[#1a2332] rounded-2xl overflow-hidden border border-gray-800 hover:border-red-500/50 transition-colors group block"
            >
              <img 
                src={featuredPost.image} 
                alt={featuredPost.title}
                className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <span className="inline-block bg-red-600 text-white text-xs px-3 py-1 rounded-full mb-4 w-fit">Featured</span>
                <span className="text-red-400 text-sm font-medium mb-2">{featuredPost.category}</span>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-red-400 transition-colors">{featuredPost.title}</h2>
                <p className="text-gray-400 mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-gray-500 text-sm mb-6">
                  <span>{featuredPost.author}</span>
                  <span>{featuredPost.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {featuredPost.readTime}</span>
                </div>
                <div>
                  <Button className="bg-red-600 hover:bg-red-700 text-white w-fit pointer-events-none">
                    Read Article <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </Link>
          )}

          {/* Newsletter Signup */}
          <div className="mb-12 bg-[#1a2332] border border-gray-800 rounded-2xl p-6 md:p-8 max-h-[250px] flex items-center">
            <div className="w-full max-w-3xl mx-auto">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6 text-gray-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">
                    Never Miss a Resource
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Get the latest guides and tutorials delivered to your inbox.
                  </p>
                  <form className="flex gap-3">
                    <input 
                      type="email" 
                      placeholder="Enter your email"
                      className="flex-1 bg-[#0a0e17] border border-gray-700 rounded-lg px-4 h-11 text-white placeholder-gray-500 focus:outline-none focus:border-gray-600"
                      required
                    />
                    <Button type="submit" className="bg-gray-700 hover:bg-gray-600 text-white px-6 h-11 rounded-lg font-medium">
                      Subscribe
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>



          {/* Main content area with sidebar */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Sidebar - Search & Categories */}
            <aside className="lg:w-60 shrink-0">
              <div className="lg:sticky lg:top-24 space-y-5">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#1a2332] border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
                  />
                </div>

                {/* Category Tags */}
                <div>
                  <h3 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3">Categories</h3>
                  <div className="flex flex-col gap-2">
                    {categories.filter(cat => cat === 'All' || (categoryCounts[cat] || 0) > 0).map(category => (
                      <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium text-left transition-colors border flex items-center justify-between ${
                          activeCategory === category
                            ? 'bg-red-600 text-white border-red-600'
                            : 'bg-[#1a2332] text-gray-400 border-gray-700/50 hover:text-white hover:border-gray-600'
                        }`}
                      >
                        <span>{category}</span>
                        <span className={`text-xs ${activeCategory === category ? 'text-white/80' : 'text-gray-500'}`}>
                          {categoryCounts[category] || 0}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hire Me CTA */}
                <div className="bg-gradient-to-br from-red-600/20 to-orange-600/10 border border-red-500/30 rounded-xl p-5">
                  <p className="text-xs uppercase tracking-wider text-red-400 font-bold mb-2">Need Help?</p>
                  <h4 className="text-white font-bold text-sm mb-2 leading-snug">Work 1-on-1 with Will Kode</h4>
                  <p className="text-gray-400 text-xs leading-relaxed mb-4">Get expert help building, debugging, or shipping your app.</p>
                  <a
                    href="/services/hire-me"
                    className="block w-full text-center bg-red-600 hover:bg-red-500 text-white text-xs font-bold py-2.5 px-4 rounded-lg transition-colors"
                  >
                    Hire Me →
                  </a>
                </div>
              </div>
            </aside>

            {/* Right - Posts Grid */}
            <div className="flex-1 min-w-0">
              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 animate-spin text-red-500" />
                </div>
              )}
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPosts.filter(p => p.id !== featuredPost?.id && !p.series).map(post => {
                  const postUrl = post.isDb 
                    ? `/resources/${(post.category || 'guides').toLowerCase().replace(/\s+&\s+/g, '-and-').replace(/\s+/g, '-')}/${post.slug}`
                    : createPageUrl(post.slug || 'Resources');
                  return (
                  <Link key={post.id} to={postUrl} onClick={() => window.scrollTo(0, 0)} className="bg-[#1a2332] rounded-xl overflow-hidden border border-gray-800 hover:border-red-500/50 transition-colors group cursor-pointer block">
                    <div className="relative overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-[#0a0e17]/80 text-red-400 text-xs px-3 py-1 rounded-full">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-500 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-gray-500 text-xs">
                        <span>{post.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                  );
                })}
              </div>
              {!isLoading && filteredPosts.filter(p => p.id !== featuredPost?.id && !p.series).length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <p className="text-lg">No articles found</p>
                  <p className="text-sm mt-1">Try a different search or category</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}