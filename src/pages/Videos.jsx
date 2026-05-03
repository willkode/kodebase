import React, { useState, useMemo, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Play, Search, User, ExternalLink, Bell } from "lucide-react";
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { formatDistanceToNow } from 'date-fns';
import StreamReminderModal from '../components/home/StreamReminderModal';
import SchemaMarkup from '@/components/SchemaMarkup';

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
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const { data: nextEvent } = useQuery({
    queryKey: ['nextUpcomingEvent'],
    queryFn: async () => {
      const events = await base44.entities.Event.filter({ status: 'upcoming' }, 'date');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const future = events.find(e => {
        if (!e.date) return false;
        const eventDate = new Date(e.date + 'T00:00:00');
        return eventDate >= today;
      });
      return future || null;
    },
    staleTime: 5 * 60 * 1000
  });

  useEffect(() => {
    if (!nextEvent?.date || !nextEvent?.time) return;
    
    const getTargetDate = () => {
      const timeMatch = nextEvent.time.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!timeMatch) return new Date(nextEvent.date + 'T12:00:00');
      
      let hours = parseInt(timeMatch[1]);
      const minutes = parseInt(timeMatch[2]);
      const isPM = timeMatch[3].toUpperCase() === 'PM';
      
      if (isPM && hours !== 12) hours += 12;
      if (!isPM && hours === 12) hours = 0;
      
      const targetDate = new Date(nextEvent.date + 'T00:00:00');
      targetDate.setHours(hours + 6, minutes, 0, 0);
      return targetDate;
    };

    const targetDate = getTargetDate();
    
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate - now;
      
      if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [nextEvent]);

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
    <div className="bg-white dark:bg-[#0a0e17] min-h-screen">
      {videos.length > 0 && (
        <SchemaMarkup schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "KodeBase Video Library",
          "itemListElement": videos.slice(0, 30).map((v, i) => ({
            "@type": "ListItem",
            "position": i + 1,
            "item": {
              "@type": "VideoObject",
              "name": v.title,
              "description": v.title,
              "thumbnailUrl": v.cover_image || getYouTubeThumbnail(v.youtube_url),
              "uploadDate": new Date(v.created_date).toISOString(),
              "contentUrl": v.youtube_url,
              "embedUrl": v.youtube_url
            }
          }))
        }} />
      )}
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Videos", "item": "https://kodebase.us/Videos" }
        ]
      }} />
      {/* Hero */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Video Library</h1>
            <p className="text-slate-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Learn vibe coding through tutorials, live streams, and complete app builds
            </p>
          </div>

          {/* Featured Section - 2 Column Layout */}
          {isLoading ? (
            <div className="text-center text-slate-600 dark:text-gray-400 py-12">Loading videos...</div>
          ) : filteredVideos.length === 0 ? (
            <div className="text-center text-slate-600 dark:text-gray-400 py-12">No videos found</div>
          ) : (
            <>
              <div className="grid lg:grid-cols-2 gap-6 mb-10">
                {/* Featured Video - Left side */}
                {featuredVideo && (
                  <a 
                    href={featuredVideo.youtube_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#1a2332] border border-slate-200 dark:border-gray-800/50 hover:border-red-500/50 transition-all shadow-sm dark:shadow-none"
                  >
                    <div className="relative aspect-video">
                      <img 
                        src={featuredVideo.cover_image || getYouTubeThumbnail(featuredVideo.youtube_url)}
                        alt={featuredVideo.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent dark:from-[#1a2332] dark:via-transparent dark:to-transparent"></div>
                      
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
                        <span className="inline-block bg-red-600/15 dark:bg-red-600/20 text-red-700 dark:text-red-400 text-xs font-medium px-2 py-1 rounded mb-3">
                          {featuredVideo.category}
                        </span>
                      )}
                      <h3 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors mb-3">
                        {featuredVideo.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-gray-500">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          Will Kode
                        </span>
                        {featuredVideo.tags && featuredVideo.tags.length > 0 && (
                          <span className="text-red-700 dark:text-red-400">{featuredVideo.tags[0]}</span>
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
                        className="group flex gap-4 bg-white dark:bg-[#1a2332] rounded-xl border border-slate-200 dark:border-gray-800/50 hover:border-red-500/50 transition-all overflow-hidden flex-1 shadow-sm dark:shadow-none"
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
                            <span className="inline-block bg-red-600/15 dark:bg-red-600/20 text-red-700 dark:text-red-400 text-xs font-medium px-2 py-0.5 rounded mb-2 w-fit">
                              {video.category}
                            </span>
                          )}
                          <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                            {video.title}
                          </h4>
                          <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-gray-500">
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
                          <ExternalLink className="w-4 h-4 text-slate-500 dark:text-gray-600 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors" />
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Upcoming Stream Bar */}
              {nextEvent && (
                <div className="bg-slate-50 dark:bg-gradient-to-r dark:from-[#1a2332] dark:to-[#1f2940] rounded-xl p-4 lg:p-5 flex flex-col lg:flex-row items-center justify-between gap-4 border border-slate-200 dark:border-gray-800/50 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center flex-shrink-0">
                      <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                    </div>
                    <div>
                      <span className="text-red-700 dark:text-red-400 text-sm font-medium">Upcoming Stream</span>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{nextEvent.title}</h3>
                      <p className="text-slate-600 dark:text-gray-400 text-sm">{nextEvent.type || 'Workshop'} • {nextEvent.location || 'YouTube Live'}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {[
                      { value: timeLeft.days, label: 'DAYS' },
                      { value: timeLeft.hours, label: 'HOURS' },
                      { value: timeLeft.minutes, label: 'MINS' },
                      { value: timeLeft.seconds, label: 'SECS' }
                    ].map((item, idx) => (
                      <React.Fragment key={item.label}>
                        <div className="text-center">
                          <div className="bg-white dark:bg-[#1a2332] border border-slate-300 dark:border-gray-700/50 rounded-lg px-3 py-2 min-w-[50px]">
                            <span className="text-xl font-bold font-mono text-slate-900 dark:text-white">
                              {String(item.value).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-600 dark:text-gray-500 mt-1 block">{item.label}</span>
                        </div>
                        {idx < 3 && <span className="text-xl text-slate-400 dark:text-gray-600 font-bold mt-[-16px]">:</span>}
                      </React.Fragment>
                    ))}
                  </div>

                  <button 
                    onClick={() => setShowReminderModal(true)}
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-all flex items-center gap-2 whitespace-nowrap"
                  >
                    <Bell className="w-4 h-4" />
                    Set Reminder
                  </button>
                </div>
              )}

              {/* Search & Filter */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 dark:text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search videos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white dark:bg-[#1a2332] border border-slate-300 dark:border-gray-700 rounded-lg pl-12 pr-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-500 focus:outline-none focus:border-red-500"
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
                          : 'bg-white dark:bg-[#1a2332] text-slate-700 dark:text-gray-400 border border-slate-200 dark:border-transparent hover:text-slate-900 dark:hover:text-white'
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
                      <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-3 text-slate-600 dark:text-gray-500 text-sm">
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
      <StreamReminderModal 
        isOpen={showReminderModal} 
        onClose={() => setShowReminderModal(false)} 
      />
    </div>
  );
}