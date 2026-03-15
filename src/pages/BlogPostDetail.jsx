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

        <article className="blog-article">
          {post.content && post.content.trim().startsWith('<') ? (
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          ) : (
            <ReactMarkdown
              components={{
                h1: ({ children }) => <h1 className="text-3xl font-bold text-white mt-10 mb-4 pb-3 border-b border-gray-800">{children}</h1>,
                h2: ({ children }) => <h2 className="text-2xl font-bold text-white mt-10 mb-4 pb-2 border-b border-gray-800/50">{children}</h2>,
                h3: ({ children }) => <h3 className="text-xl font-semibold text-white mt-8 mb-3">{children}</h3>,
                h4: ({ children }) => <h4 className="text-lg font-semibold text-white mt-6 mb-2">{children}</h4>,
                p: ({ children }) => <p className="text-gray-300 leading-relaxed mb-4 text-base">{children}</p>,
                strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
                em: ({ children }) => <em className="text-gray-200">{children}</em>,
                a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 underline underline-offset-2">{children}</a>,
                ul: ({ children }) => <ul className="space-y-2 mb-6 ml-1">{children}</ul>,
                ol: ({ children }) => <ol className="space-y-2 mb-6 ml-1 list-decimal list-inside">{children}</ol>,
                li: ({ children, ordered }) => (
                  <li className="flex items-start gap-2 text-gray-300 text-base leading-relaxed">
                    {!ordered && <span className="text-red-500 mt-1.5 shrink-0">•</span>}
                    <span className="flex-1">{children}</span>
                  </li>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-red-500 bg-red-500/5 rounded-r-lg px-5 py-4 my-6 text-gray-300 italic">
                    {children}
                  </blockquote>
                ),
                hr: () => <hr className="border-gray-800 my-8" />,
                code: ({ inline, className, children }) => {
                  if (inline) {
                    return <code className="bg-[#1a2332] text-red-300 px-2 py-0.5 rounded text-sm font-mono border border-gray-800">{children}</code>;
                  }
                  return (
                    <div className="my-6 rounded-xl overflow-hidden border border-gray-800 bg-[#0d1117]">
                      <div className="flex items-center justify-between px-4 py-2 bg-[#161b22] border-b border-gray-800">
                        <span className="text-xs text-gray-500 font-mono">prompt</span>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(String(children).replace(/\n$/, ''));
                          }}
                          className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
                        >
                          Copy
                        </button>
                      </div>
                      <pre className="p-4 overflow-x-auto">
                        <code className="text-sm text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">{children}</code>
                      </pre>
                    </div>
                  );
                },
                pre: ({ children }) => <>{children}</>,
                table: ({ children }) => (
                  <div className="my-6 overflow-x-auto rounded-xl border border-gray-800">
                    <table className="w-full text-sm">{children}</table>
                  </div>
                ),
                thead: ({ children }) => <thead className="bg-[#1a2332] border-b border-gray-800">{children}</thead>,
                th: ({ children }) => <th className="text-left text-gray-300 font-semibold px-4 py-3">{children}</th>,
                td: ({ children }) => <td className="text-gray-400 px-4 py-3 border-t border-gray-800/50">{children}</td>,
                input: ({ type, checked }) => {
                  if (type === 'checkbox') {
                    return (
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded border ${checked ? 'bg-red-600 border-red-600 text-white' : 'border-gray-600 bg-transparent'} mr-2 shrink-0 mt-0.5`}>
                        {checked && <span className="text-xs">✓</span>}
                      </span>
                    );
                  }
                  return null;
                },
              }}
            >
              {post.content || ''}
            </ReactMarkdown>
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