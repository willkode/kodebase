import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Play } from 'lucide-react';

export default function RecentContent() {
  const { data: posts = [] } = useQuery({
    queryKey: ['recentPosts'],
    queryFn: async () => {
      const result = await base44.entities.BlogPost.filter({ status: 'published' }, '-created_date', 4);
      return result;
    },
  });

  const { data: videos = [] } = useQuery({
    queryKey: ['recentVideos'],
    queryFn: async () => {
      const result = await base44.entities.Video.filter({ status: 'published' }, '-created_date', 4);
      return result;
    },
  });

  const featuredVideo = videos[0];
  const sideVideos = videos.slice(1, 4);

  return (
    <section className="py-20 bg-[#0a0e17]">
      <div className="container mx-auto px-6">
        {/* Recent Posts */}
        <div className="mb-16">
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

        {/* Recent Videos */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">Latest Videos</h2>
            <Link to="/Videos" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Featured Video - Left */}
            {featuredVideo && (
              <div className="bg-[#1a2332] rounded-xl overflow-hidden border border-gray-800 hover:border-red-500/50 transition-all group">
                <div className="relative">
                  <img
                    src={featuredVideo.cover_image || `https://img.youtube.com/vi/${featuredVideo.youtube_url?.split('v=')[1]?.split('&')[0]}/maxresdefault.jpg`}
                    alt={featuredVideo.title}
                    className="w-full aspect-video object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 text-white ml-1" fill="white" />
                    </div>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="bg-red-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                      Featured Video
                    </span>
                  </div>
                  {featuredVideo.category && (
                    <div className="absolute top-3 right-3">
                      <span className="bg-[#0a0e17]/80 text-red-400 text-xs px-3 py-1 rounded-full">
                        {featuredVideo.category}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2">
                    {featuredVideo.title}
                  </h3>
                </div>
              </div>
            )}

            {/* Side Videos - Right */}
            <div className="flex flex-col gap-6">
              {sideVideos.map((video) => (
                <a
                  key={video.id}
                  href={video.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1a2332] rounded-xl overflow-hidden border border-gray-800 hover:border-red-500/50 transition-all group flex gap-4 p-4"
                >
                  <div className="relative w-40 shrink-0">
                    <img
                      src={video.cover_image || `https://img.youtube.com/vi/${video.youtube_url?.split('v=')[1]?.split('&')[0]}/maxresdefault.jpg`}
                      alt={video.title}
                      className="w-full aspect-video object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-lg">
                      <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                        <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    {video.category && (
                      <span className="bg-[#0a0e17] text-red-400 text-xs px-2 py-1 rounded-full inline-block mb-2">
                        {video.category}
                      </span>
                    )}
                    <h3 className="font-semibold text-white group-hover:text-red-400 transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}