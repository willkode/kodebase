import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';

export default function RecentContent() {
  const { data: posts = [] } = useQuery({
    queryKey: ['recentPosts'],
    queryFn: async () => {
      const result = await base44.entities.BlogPost.filter({ status: 'published' }, '-created_date', 4);
      return result;
    },
  });

  return (
    <section className="py-20 bg-[#0a0e17]">
      <div className="container mx-auto px-6">
        {/* Recent Posts */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">Latest Resources</h2>
            <Link to="/Resources" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/resources/${(post.categories?.[0] || 'guides').toLowerCase().replace(/\s+/g, '-')}/${post.slug}`}
                className="bg-[#1a2332] rounded-xl overflow-hidden border border-gray-800 hover:border-red-500/50 transition-all group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {post.categories?.[0] && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#0a0e17]/80 text-red-400 text-xs px-3 py-1 rounded-full">
                        {post.categories[0]}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-between text-gray-500 text-xs">
                    <span>{post.author}</span>
                    {post.read_time && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.read_time}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}