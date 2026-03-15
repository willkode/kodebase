import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, User, Share2, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import BlogMarkdownRenderer from '@/components/blog/BlogMarkdownRenderer';

export default function BlogPostDetail() {
  const { slug: paramSlug } = useParams();
  const urlParams = new URLSearchParams(window.location.search);
  const slug = paramSlug || urlParams.get('slug');

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['blogPost', slug],
    queryFn: () => base44.entities.BlogPost.filter({ slug, status: 'published' }),
    enabled: !!slug,
  });

  const { data: allPosts = [] } = useQuery({
    queryKey: ['relatedPosts'],
    queryFn: () => base44.entities.BlogPost.filter({ status: 'published' }, '-created_date', 6),
  });

  const post = posts[0];
  const relatedPosts = allPosts.filter(p => p.id !== post?.id).slice(0, 3);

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

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <SEO pageName={post.title} title={post.title} description={post.excerpt} image={post.featured_image} />

      {/* Hero Section */}
      <div className="relative">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/8 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative container mx-auto px-6 pt-8 pb-4 max-w-4xl">
          {/* Back nav */}
          <Link to="/Resources" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8 text-sm group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Resources
          </Link>

          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {post.categories?.map(cat => (
              <span key={cat} className="bg-red-600/15 text-red-400 text-xs font-semibold px-3 py-1 rounded-full border border-red-500/20">
                {cat}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-6">
            {post.title}
          </h1>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-gray-400 text-lg leading-relaxed mb-6 max-w-3xl">
              {post.excerpt}
            </p>
          )}

          {/* Meta bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-y border-gray-800/60">
            <div className="flex flex-wrap items-center gap-5 text-sm text-gray-400">
              {post.author && (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white text-xs font-bold">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <span className="text-white font-medium text-sm">{post.author}</span>
                  </div>
                </div>
              )}
              <span className="flex items-center gap-1.5 text-gray-500">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(post.created_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
              {post.read_time && (
                <span className="flex items-center gap-1.5 text-gray-500">
                  <Clock className="w-3.5 h-3.5" /> {post.read_time}
                </span>
              )}
            </div>
            <button onClick={handleShare} className="flex items-center gap-1.5 text-gray-500 hover:text-white transition-colors text-sm px-3 py-1.5 rounded-lg hover:bg-white/5 border border-gray-800">
              <Share2 className="w-3.5 h-3.5" /> Share
            </button>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      {post.featured_image && (
        <div className="container mx-auto px-6 max-w-4xl mt-8">
          <div className="rounded-2xl overflow-hidden border border-gray-800/50 shadow-2xl shadow-black/30">
            <img
              src={post.featured_image}
              alt={post.title}
              className="w-full aspect-video object-cover"
            />
          </div>
        </div>
      )}

      {/* Article Content */}
      <div className="container mx-auto px-6 max-w-4xl">
        <article className="py-10 md:py-14">
          <BlogMarkdownRenderer content={post.content} />
        </article>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className="pb-10 border-t border-gray-800/60 pt-8">
            <p className="text-xs uppercase tracking-wider text-gray-600 font-semibold mb-3">Tags</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="bg-[#111827] text-gray-400 text-xs px-3 py-1.5 rounded-lg border border-gray-800 hover:border-gray-700 transition-colors">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="border-t border-gray-800/60 pt-12 pb-16">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-5 h-5 text-red-500" />
              <h2 className="text-xl font-bold text-white">Keep Reading</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedPosts.map(rp => {
                const cat = rp.categories?.[0] || 'guides';
                const catSlug = cat.toLowerCase().replace(/\s+&\s+/g, '-and-').replace(/\s+/g, '-');
                const url = `/resources/${catSlug}/${rp.slug}`;
                return (
                  <Link key={rp.id} to={url} className="group bg-[#111827] rounded-xl border border-gray-800 overflow-hidden hover:border-gray-700 transition-all hover:shadow-lg hover:shadow-black/20">
                    {rp.featured_image && (
                      <div className="overflow-hidden">
                        <img src={rp.featured_image} alt={rp.title} className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="text-white font-semibold text-sm leading-snug group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                        {rp.title}
                      </h3>
                      <span className="text-gray-600 text-xs">{rp.read_time || '5 min read'}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}