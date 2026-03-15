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

      <div className="container mx-auto px-6 py-8 max-w-3xl">
        <Link to="/Resources" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Resources
        </Link>

        {post.featured_image && (
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full rounded-lg mb-6"
          />
        )}

        {post.categories?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.categories.map(cat => (
              <span key={cat} className="bg-red-600/20 text-red-400 text-xs px-2 py-1 rounded">
                {cat}
              </span>
            ))}
          </div>
        )}

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-sm text-gray-400 mb-8 pb-6 border-b border-gray-800">
          {post.author && <span>{post.author}</span>}
          <span>{new Date(post.created_date).toLocaleDateString()}</span>
          {post.read_time && <span>{post.read_time}</span>}
        </div>

        <article className="mb-12">
          <BlogMarkdownRenderer content={post.content} />
        </article>

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-8 border-t border-gray-800">
            {post.tags.map(tag => (
              <span key={tag} className="bg-gray-800 text-gray-400 text-xs px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}