import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, User, Share2, ShieldCheck, ArrowRight } from 'lucide-react';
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

  const post = posts[0];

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

      {/* Gradient Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-red-600/10 via-red-600/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <div className="relative container mx-auto px-6 pt-8 max-w-5xl">
        <Link to="/Resources" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Resources
        </Link>

        {/* Categories */}
        {post.categories?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {post.categories.map(cat => (
              <span key={cat} className="bg-gradient-to-r from-red-600/20 to-orange-600/20 border border-red-500/30 text-red-400 text-xs font-semibold px-3 py-1.5 rounded-full">
                {cat}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-gray-400 text-lg leading-relaxed mb-6 max-w-3xl">
            {post.excerpt}
          </p>
        )}

        {/* Meta Card */}
        <div className="bg-[#111827] border border-gray-800 rounded-xl p-5 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5 text-sm">
              {post.author && (
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white font-bold shadow-lg">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-medium">{post.author}</div>
                    <div className="text-gray-500 text-xs">Author</div>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-gray-400">
                <Calendar className="w-4 h-4" />
                {new Date(post.created_date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </div>
              {post.read_time && (
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Clock className="w-4 h-4" />
                  {post.read_time}
                </div>
              )}
            </div>
            <button 
              onClick={handleShare} 
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5 border border-gray-800 hover:border-gray-700"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>

        {/* Featured Image */}
        {post.featured_image && (
          <div className="rounded-2xl overflow-hidden border border-gray-800 shadow-2xl mb-10">
            <img
              src={post.featured_image}
              alt={post.title}
              className="w-full aspect-video object-cover"
            />
          </div>
        )}
      </div>

      {/* Article Content */}
      <div className="relative container mx-auto px-6 max-w-4xl pb-16">

        {/* Promo Banner — RLS Audit Prompt (only for CRUD/RBAC/ABAC post) */}
        {slug === 'crud-rbac-abac-base44-apps' && (
          <Link
            to="/prompts/base44-rls-audit-fix"
            className="flex items-center gap-4 bg-gradient-to-r from-red-600/15 to-orange-600/10 border border-red-500/40 rounded-xl p-5 mb-8 hover:border-red-500/70 transition-colors group"
          >
            <div className="w-11 h-11 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-red-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400 mb-0.5">Related Prompt</p>
              <p className="text-white font-semibold text-sm leading-snug">Base44 RLS Audit &amp; Fix Prompt</p>
              <p className="text-gray-400 text-xs mt-0.5">Use this ready-made prompt to audit and harden your entity security rules right now.</p>
            </div>
            <ArrowRight className="w-5 h-5 text-red-400 shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>
        )}

        <article className="bg-[#0d1117] border border-gray-800 rounded-2xl p-8 md:p-12 shadow-xl">
          <BlogMarkdownRenderer content={post.content} />
        </article>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className="mt-10 bg-[#111827] border border-gray-800 rounded-xl p-6">
            <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3">Tags</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span 
                  key={tag} 
                  className="bg-gray-800 text-gray-400 text-xs px-3 py-1.5 rounded-lg border border-gray-700 hover:border-red-500/50 hover:text-red-400 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}