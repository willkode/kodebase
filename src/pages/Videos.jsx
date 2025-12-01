import React, { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Play, Clock, Eye, Filter, Search } from "lucide-react";
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { formatDistanceToNow } from 'date-fns';

const defaultCategories = ['All', 'Tutorials', 'Live Streams', 'App Builds', 'Prompt Engineering', 'Marketing'];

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

  const featuredVideo = videos[0];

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

          {/* Featured Video */}
          {featuredVideo && (
            <a 
              href={featuredVideo.youtube_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative rounded-2xl overflow-hidden mb-12 group cursor-pointer block"
            >
              <img 
                src={featuredVideo.cover_image || getYouTubeThumbnail(featuredVideo.youtube_url)} 
                alt={featuredVideo.title}
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-red-600/90 hover:bg-red-600 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block bg-red-600 text-white text-xs px-3 py-1 rounded-full mb-3">Latest</span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{featuredVideo.title}</h2>
                <div className="flex items-center gap-4 text-gray-300 text-sm">
                  {featuredVideo.category && <span>{featuredVideo.category}</span>}
                  <span>{formatDistanceToNow(new Date(featuredVideo.created_date), { addSuffix: true })}</span>
                </div>
              </div>
            </a>
          )}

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

          {/* Video Grid */}
          {isLoading ? (
            <div className="text-center text-gray-400 py-12">Loading videos...</div>
          ) : filteredVideos.length === 0 ? (
            <div className="text-center text-gray-400 py-12">No videos found</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVideos.slice(1).map(video => (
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
        </div>
      </section>
    </div>
  );
}