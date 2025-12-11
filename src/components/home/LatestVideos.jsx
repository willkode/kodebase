import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Play, ChevronRight, Clock, User, ExternalLink } from 'lucide-react';

// Helper to extract YouTube video ID
const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
  return match ? match[1] : null;
};

export default function LatestVideos() {
  const { data: videos = [], isLoading } = useQuery({
    queryKey: ['videos-latest'],
    queryFn: () => base44.entities.Video.filter({ status: 'published' }, '-created_date', 4),
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

  if (isLoading) {
    return (
      <section className="bg-[#0a0e17] py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center text-gray-400">Loading videos...</div>
        </div>
      </section>
    );
  }

  if (!videos || videos.length === 0) {
    return null;
  }

  const featuredVideo = videos[0];
  const sideVideos = videos.slice(1, 4);
  
  const featuredYoutubeId = getYouTubeId(featuredVideo?.youtube_url);
  const featuredThumbnail = featuredVideo?.cover_image || (featuredYoutubeId ? `https://img.youtube.com/vi/${featuredYoutubeId}/maxresdefault.jpg` : null);

  return (
    <section className="bg-[#0a0e17] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-red-400"></span>
              VIDEOS & TUTORIALS
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Latest from the Channel
            </h2>
          </div>
          <Link 
            to={createPageUrl('Videos')} 
            className="hidden md:flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-medium"
          >
            View All Videos
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Video - Left side */}
          {featuredVideo && (
            <a 
              href={featuredVideo.youtube_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden bg-[#1a2332] border border-gray-800/50 hover:border-red-500/50 transition-all"
            >
              <div className="relative aspect-video">
                <img 
                  src={featuredThumbnail}
                  alt={featuredVideo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2332] via-transparent to-transparent"></div>
                
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-20 h-20 bg-red-600/90 rounded-full flex items-center justify-center shadow-xl shadow-red-500/30">
                    <Play className="w-8 h-8 text-white fill-white ml-1" />
                  </div>
                </div>

                {/* Featured Badge */}
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-2">
                  <Play className="w-3 h-3 fill-white" />
                  Featured Video
                </div>
              </div>
              
              <div className="p-6">
                {featuredVideo.category && (
                  <span className="inline-block bg-red-600/20 text-red-400 text-xs font-medium px-2 py-1 rounded mb-3">
                    {featuredVideo.category}
                  </span>
                )}
                <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-red-400 transition-colors mb-3">
                  {featuredVideo.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    Will Kode
                  </span>
                  {featuredVideo.tags && featuredVideo.tags.length > 0 && (
                    <span className="text-red-400">{featuredVideo.tags[0]}</span>
                  )}
                </div>
              </div>
            </a>
          )}

          {/* Side Videos - Right side */}
          <div className="flex flex-col gap-3 h-full">
            {sideVideos.map((video) => {
              const youtubeId = getYouTubeId(video.youtube_url);
              const thumbnail = video.cover_image || (youtubeId ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg` : null);
              
              return (
                <a 
                  key={video.id}
                  href={video.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-4 bg-[#1a2332] rounded-xl border border-gray-800/50 hover:border-red-500/50 transition-all overflow-hidden flex-1"
                >
                  {/* Thumbnail */}
                  <div className="relative w-32 sm:w-40 md:w-48 flex-shrink-0">
                   <img 
                     src={thumbnail}
                     alt={video.title}
                     loading="lazy"
                     className="w-full h-full object-cover aspect-video group-hover:scale-105 transition-transform duration-500"
                   />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 bg-red-600/90 rounded-full flex items-center justify-center">
                        <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 py-3 sm:py-4 pr-3 sm:pr-4 flex flex-col justify-center">
                   {video.category && (
                     <span className="inline-block bg-red-600/20 text-red-400 text-xs font-medium px-2 py-0.5 rounded mb-2 w-fit">
                       {video.category}
                     </span>
                   )}
                   <h4 className="font-bold text-sm sm:text-base text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                     {video.title}
                   </h4>
                   <div className="hidden sm:flex items-center gap-3 text-xs text-gray-500">
                     <span>Will Kode</span>
                     {video.tags && video.tags.length > 0 && (
                       <>
                         <span>•</span>
                         <span>{video.tags[0]}</span>
                       </>
                     )}
                   </div>
                  </div>
                  
                  {/* Arrow */}
                  <div className="flex items-center pr-4">
                    <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-red-400 transition-colors" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Mobile view all */}
        <Link 
          to={createPageUrl('Videos')} 
          className="md:hidden w-full mt-6 flex items-center justify-center gap-2 text-red-400 hover:text-red-300 transition-colors font-medium py-3 border border-red-500/30 rounded-lg"
        >
          View All Videos
          <ChevronRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}