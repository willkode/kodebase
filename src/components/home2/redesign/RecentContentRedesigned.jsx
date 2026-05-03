import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function RecentContentRedesigned() {
  const { data: posts = [] } = useQuery({
    queryKey: ['recentPosts'],
    queryFn: async () => {
      const result = await base44.entities.BlogPost.filter({ status: 'published' }, '-created_date', 4);
      return result;
    },
  });

  if (!posts.length) return null;

  return (
    <section className="relative py-20 lg:py-24 bg-white dark:bg-[#0a0e17] overflow-hidden">
      <div className="absolute -top-32 left-1/4 w-[400px] h-[400px] bg-red-600/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeader
            eyebrow={<><BookOpen className="w-3 h-3" /> Latest Resources</>}
            titleStart="Read &"
            titleAccent="Build"
            description="Guides, articles, and tutorials to help you ship faster."
            align="left"
            className="!mb-0 !mx-0 !text-left"
          />
          <Link
            to="/Resources"
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-red-700 hover:text-red-800 dark:text-red-300 dark:hover:text-white transition-colors px-4 py-2 rounded-lg border border-red-500/30 bg-red-500/5 hover:bg-red-500/15 hover:border-red-500/50 whitespace-nowrap"
          >
            View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {posts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Link
                to={`/resources/${(post.categories?.[0] || 'guides').toLowerCase().replace(/\s+/g, '-')}/${post.slug}`}
                className="group relative block bg-white dark:bg-gradient-to-br dark:from-[#1a2332] dark:to-[#0f141c] rounded-2xl overflow-hidden border border-slate-200 dark:border-gray-800 hover:border-red-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-500/5 h-full flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-[#0a0e17]">
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#1a2332] via-transparent to-transparent" />
                  {post.categories?.[0] && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-black/70 backdrop-blur-sm text-red-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/10">
                        {post.categories[0]}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-200 transition-colors line-clamp-2 mb-3 leading-snug flex-1">
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-between text-slate-500 dark:text-gray-500 text-xs pt-3 border-t border-slate-200 dark:border-white/5">
                    <span className="font-medium">{post.author}</span>
                    {post.read_time && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3 h-3" /> {post.read_time}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}