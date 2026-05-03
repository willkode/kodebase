import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Youtube } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function LatestVideosRedesigned() {
  const { data: videos = [] } = useQuery({
    queryKey: ['recentVideos'],
    queryFn: async () => {
      const result = await base44.entities.Video.filter({ status: 'published' }, '-created_date', 4);
      return result;
    },
  });

  const featuredVideo = videos[0];
  const sideVideos = videos.slice(1, 4);

  if (!videos.length) return null;

  const getThumb = (v) =>
    v.cover_image || `https://img.youtube.com/vi/${v.youtube_url?.split('v=')[1]?.split('&')[0]}/maxresdefault.jpg`;

  return (
    <section className="relative py-20 bg-slate-50 dark:bg-[#0d1117] overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-red-600/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeader
            eyebrow="Latest Videos"
            titleStart="Watch &"
            titleAccent="Learn"
            description="Tutorials, live builds, and deep dives — straight from the channel."
            align="left"
            className="!mb-0 !mx-0 !text-left"
          />
          <Link
            to="/Videos"
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-red-700 hover:text-red-800 dark:text-red-300 dark:hover:text-white transition-colors px-4 py-2 rounded-lg border border-red-500/30 bg-red-500/5 hover:bg-red-500/15 hover:border-red-500/50 whitespace-nowrap"
          >
            View All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Video */}
          {featuredVideo && (
            <motion.a
              href={featuredVideo.youtube_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group block bg-white dark:bg-gradient-to-br dark:from-[#1a2332] dark:to-[#0f141c] rounded-2xl overflow-hidden border border-slate-200 dark:border-gray-800 hover:border-red-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/10"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={getThumb(featuredVideo)}
                  alt={featuredVideo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:from-black/70 transition-colors" />

                {/* Play */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-red-600 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
                    <div className="relative w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-2xl shadow-red-600/50 group-hover:scale-110 transition-transform">
                      <Play className="w-9 h-9 text-white ml-1.5" fill="white" />
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-lg shadow-red-600/40">
                    <Youtube className="w-3 h-3" /> Featured
                  </span>
                  {featuredVideo.category && (
                    <span className="bg-black/70 backdrop-blur-sm text-red-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/10">
                      {featuredVideo.category}
                    </span>
                  )}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-200 transition-colors line-clamp-2 leading-snug">
                  {featuredVideo.title}
                </h3>
              </div>
            </motion.a>
          )}

          {/* Side Videos */}
          <div className="flex flex-col gap-4">
            {sideVideos.map((video, idx) => (
              <motion.a
                key={video.id}
                href={video.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-white dark:bg-gradient-to-br dark:from-[#1a2332] dark:to-[#0f141c] rounded-2xl overflow-hidden border border-slate-200 dark:border-gray-800 hover:border-red-500/50 transition-all duration-300 flex gap-4 p-4 hover:shadow-lg hover:shadow-red-500/5"
              >
                <div className="relative w-40 sm:w-44 shrink-0 aspect-video">
                  <img
                    src={getThumb(video)}
                    alt={video.title}
                    className="w-full h-full object-cover rounded-lg"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-lg group-hover:bg-black/30 transition-colors">
                    <div className="w-11 h-11 bg-red-600 rounded-full flex items-center justify-center shadow-lg shadow-red-600/50 group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  {video.category && (
                    <span className="bg-red-500/10 text-red-300 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md inline-block mb-2 self-start border border-red-500/20">
                      {video.category}
                    </span>
                  )}
                  <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-200 transition-colors line-clamp-2 text-sm sm:text-base leading-snug">
                    {video.title}
                  </h3>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}