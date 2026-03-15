import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ReactMarkdown from 'react-markdown';
import SEO from '@/components/SEO';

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
      
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <Link to="/Resources" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Resources
        </Link>

        {post.featured_image && (
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full aspect-video object-cover rounded-xl mb-8"
          />
        )}

        <div className="flex flex-wrap items-center gap-3 mb-4">
          {post.categories?.map(cat => (
            <span key={cat} className="bg-red-600/20 text-red-400 text-xs px-3 py-1 rounded-full">{cat}</span>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{post.title}</h1>

        <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm mb-8 pb-8 border-b border-gray-800">
          {post.author && (
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {post.author}</span>
          )}
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {new Date(post.created_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
          {post.read_time && (
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.read_time}</span>
          )}
        </div>

        <article className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-gray-300 prose-a:text-red-400 prose-strong:text-white prose-code:bg-[#1a2332] prose-code:text-red-300 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-[#1a2332] prose-pre:border prose-pre:border-gray-800 prose-li:text-gray-300 prose-blockquote:border-red-500 prose-blockquote:text-gray-400 prose-hr:border-gray-800">
          {post.content && post.content.trim().startsWith('<') ? (
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          ) : (
            <ReactMarkdown>{post.content || ''}</ReactMarkdown>
          )}
        </article>

        {post.tags?.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-800">
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="bg-[#1a2332] text-gray-400 text-xs px-3 py-1.5 rounded-lg border border-gray-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}