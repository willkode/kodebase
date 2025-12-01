import React, { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Play, Search, User, ExternalLink } from "lucide-react";
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { formatDistanceToNow } from 'date-fns';

const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/watch\?.+&v=))([^&?\s]{11})/);
  return match ? match[1] : null;
};

const getYouTubeThumbnail = (url) => {
  const videoId = getYouTubeId(url);
  return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : null;
};

export default function Videos() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: videos = [], isLoading } = useQuery({
    queryKey: ['videos'],
    queryFn: async () => {
      const allVideos = await base44.entities.Video.filter({ status: 'published' }, '-created_date');
      return allVideos;
    },
    staleTime: 5 * 60 * 1000
  });

  const categories = useMemo(() => {
    const cats = new Set(videos.map(v => v.category).filter(Boolean));
    return ['All', ...cats];
  }, [videos]);

  const filteredVideos = useMemo(() => videos.filter(video => {
    const matchesCategory = activeCategory === 'All' || video.category === activeCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [activeCategory, searchQuery, videos]);

  const featuredVideo = filteredVideos[0];
  const sideVideos = filteredVideos.slice(1, 4);
  const remainingVideos = filteredVideos.slice(4);

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Video Library</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Learn vibe coding through tutorials, live streams, and complete app builds
            </p>
          </div>

          {/* Featured Section - 2 Column Layout */}
          {isLoading ? (
            <div className="text-center text-gray-400 py-12">Loading videos...</div>
          ) : filteredVideos.length === 0 ? (
            <div className="text-center text-gray-400 py-12">No videos found</div>
          ) : (
            <>
              <div className="grid lg:grid-cols-2 gap-6 mb-10">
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
                        src={featuredVideo.cover_image || getYouTubeThumbnail(featuredVideo.youtube_url)}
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
                    const thumbnail = video.cover_image || getYouTubeThumbnail(video.youtube_url);
                    
                    return (
                      <a 
                        key={video.id}
                        href={video.youtube_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex gap-4 bg-[#1a2332] rounded-xl border border-gray-800/50 hover:border-red-500/50 transition-all overflow-hidden flex-1"
                      >
                        {/* Thumbnail */}
                        <div className="relative w-40 md:w-48 flex-shrink-0">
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
                        <div className="flex-1 py-4 pr-4 flex flex-col justify-center">
                          {video.category && (
                            <span className="inline-block bg-red-600/20 text-red-400 text-xs font-medium px-2 py-0.5 rounded mb-2 w-fit">
                              {video.category}
                            </span>
                          )}
                          <h4 className="font-bold text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                            {video.title}
                          </h4>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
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

              {/* Search & Filter */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search videos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#1a2332] border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                        activeCategory === category
                          ? 'bg-red-600 text-white'
                          : 'bg-[#1a2332] text-gray-400 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Remaining Videos Grid */}
              {remainingVideos.length > 0 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {remainingVideos.map(video => (
                    <a 
                      key={video.id} 
                      href={video.youtube_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group cursor-pointer"
                    >
                      <div className="relative rounded-xl overflow-hidden mb-3">
                        <img 
                          src={video.cover_image || getYouTubeThumbnail(video.youtube_url)} 
                          alt={video.title}
                          className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                          <div className="w-12 h-12 bg-red-600/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                          </div>
                        </div>
                        {video.category && (
                          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                            {video.category}
                          </div>
                        )}
                      </div>
                      <h3 className="font-semibold text-white group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-3 text-gray-500 text-sm">
                        <span>{formatDistanceToNow(new Date(video.created_date), { addSuffix: true })}</span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}