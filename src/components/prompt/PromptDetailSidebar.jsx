import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { FileText, Send, Loader2, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import moment from 'moment';

function RecentPosts() {
  const { data: posts = [] } = useQuery({
    queryKey: ['recent-blog-posts-sidebar'],
    queryFn: () => base44.entities.BlogPost.filter({ status: 'published' }, '-created_date', 3),
    staleTime: 5 * 60 * 1000,
  });

  if (posts.length === 0) return null;

  return (
    <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-5">
      <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
        <FileText className="w-4 h-4 text-red-400" />
        Recent Posts
      </h3>
      <div className="space-y-4">
        {posts.map(post => {
          const slug = post.slug || post.id;
          const category = post.categories?.[0] || 'general';
          const href = `/resources/${category.toLowerCase()}/${slug}`;
          return (
            <Link key={post.id} to={href} className="block group">
              {post.featured_image && (
                <div className="h-28 rounded-lg overflow-hidden mb-2">
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <h4 className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors leading-snug">
                {post.title}
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                {moment(post.created_date).format('MMM D, YYYY')}
                {post.read_time && ` · ${post.read_time}`}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setErrorMsg('');

    const res = await base44.functions.invoke('comingSoonSubscribe', { email, website });
    if (res.data?.success) {
      setStatus('success');
      setEmail('');
    } else {
      setStatus('error');
      setErrorMsg(res.data?.error || 'Something went wrong');
    }
  };

  return (
    <div className="bg-gradient-to-br from-red-600/10 to-orange-500/10 border border-red-500/30 rounded-xl p-5">
      <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Newsletter</h3>
      <p className="text-xs text-gray-400 mb-4 leading-relaxed">
        Get the latest prompts, tools, and tutorials from Will Kode — straight to your inbox.
      </p>

      {status === 'success' ? (
        <div className="flex items-center gap-2 text-green-400 text-sm">
          <CheckCircle className="w-4 h-4" />
          <span>You're subscribed!</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            required
            className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
          />
          {/* Honeypot */}
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="absolute opacity-0 pointer-events-none h-0 w-0"
            tabIndex={-1}
            autoComplete="off"
          />
          <Button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-red-600 hover:bg-red-700 text-white text-sm gap-2"
          >
            {status === 'loading' ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Subscribing...</>
            ) : (
              <><Send className="w-4 h-4" /> Subscribe</>
            )}
          </Button>
          {status === 'error' && (
            <p className="text-xs text-red-400">{errorMsg}</p>
          )}
        </form>
      )}
    </div>
  );
}

function PromptedAcademyCTA() {
  return (
    <a
      href="https://promptedacademy.com/collections/master-base44"
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-[#f5efe4] border border-[#e6dcc8] rounded-xl p-5 hover:border-[#c9a678] transition-colors group"
    >
      <div className="inline-flex items-center gap-1.5 bg-white border border-[#e6dcc8] rounded-full px-2.5 py-1 mb-3">
        <Sparkles className="w-3 h-3 text-[#c9892f]" />
        <span className="text-[10px] font-semibold text-[#6b5636] uppercase tracking-wider">Featured Collection</span>
      </div>
      <h3 className="text-xl font-bold text-[#1a1a1a] leading-tight mb-1" style={{ fontFamily: 'Georgia, serif' }}>
        Master Base44,
      </h3>
      <p className="text-xl italic text-[#c9892f] leading-tight mb-3" style={{ fontFamily: 'Georgia, serif' }}>
        end to end.
      </p>
      <p className="text-xs text-[#5a4e3c] leading-relaxed mb-4">
        A complete, curated collection of every Base44 learning path — from your first prompt to shipping production-ready apps.
      </p>
      <div className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white text-xs font-semibold px-3 py-2 rounded-md group-hover:bg-[#000] transition-colors">
        Explore the collection
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </a>
  );
}

export default function PromptDetailSidebar() {
  return (
    <div className="space-y-6">
      <PromptedAcademyCTA />
      <a
        href="/services/hire-me"
        className="block bg-gradient-to-br from-red-600/20 to-orange-600/10 border border-red-500/30 rounded-xl p-5 hover:border-red-500/60 transition-colors group"
      >
        <p className="text-[10px] font-bold uppercase tracking-wider text-red-400 mb-2">Work with Will</p>
        <h3 className="text-base font-bold text-white leading-snug mb-2">Need help building your app?</h3>
        <p className="text-xs text-gray-400 leading-relaxed mb-4">Get expert 1-on-1 help from a 30-year developer — debugging, building, and shipping your Base44 app.</p>
        <div className="inline-flex items-center gap-2 bg-red-600 group-hover:bg-red-500 text-white text-xs font-semibold px-3 py-2 rounded-md transition-colors">
          Hire Me
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </a>
      <RecentPosts />
      <NewsletterSignup />
    </div>
  );
}