import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import StreamReminderModal from '../components/home/StreamReminderModal';
import SchemaMarkup from '@/components/SchemaMarkup';
import SEO from '@/components/SEO';
import { ROUTE_SEO } from '@/components/seo/seoConfig';
import { trackEvent } from '@/components/GoogleAnalytics';
import { Play } from 'lucide-react';

import VideosHero from '@/components/videos-redesign/VideosHero';
import VideosFeatured from '@/components/videos-redesign/VideosFeatured';
import VideosUpcomingStream from '@/components/videos-redesign/VideosUpcomingStream';
import VideosFilters from '@/components/videos-redesign/VideosFilters';
import VideosCard from '@/components/videos-redesign/VideosCard';

const trackVideoPlay = (video, source) => {
  try {
    trackEvent('video_play', {
      video_title: video?.title || '',
      video_id: getYouTubeId(video?.youtube_url) || '',
      video_url: video?.youtube_url || '',
      video_category: video?.category || '',
      source,
    });
  } catch (_e) { /* non-blocking */ }
};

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
  const browseRef = useRef(null);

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

  // GA4: search event (debounced lightly via length check)
  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 3) return;
    const t = setTimeout(() => {
      try {
        trackEvent('search', { search_term: q, search_scope: 'videos' });
      } catch (_e) { /* non-blocking */ }
    }, 800);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const featuredVideo = filteredVideos[0];
  const sideVideos = filteredVideos.slice(1, 4);
  const remainingVideos = filteredVideos.slice(4);

  const scrollToBrowse = () => {
    browseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <SEO
        pageName="Videos"
        title={ROUTE_SEO.videos.title}
        description={ROUTE_SEO.videos.description}
        url="https://kodebase.us/Videos"
      />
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

      <VideosHero totalCount={videos.length} onBrowse={scrollToBrowse} />

      <VideosUpcomingStream
        event={nextEvent}
        timeLeft={timeLeft}
        onSetReminder={() => setShowReminderModal(true)}
      />

      {isLoading ? (
        <div className="max-w-[1200px] mx-auto px-6 py-20 text-center text-gray-500">
          Loading videos...
        </div>
      ) : filteredVideos.length === 0 ? (
        <div className="max-w-[1200px] mx-auto px-6 py-20 text-center text-gray-500">
          No videos found
        </div>
      ) : (
        <>
          <VideosFeatured
            featured={featuredVideo}
            sideVideos={sideVideos}
            getYouTubeThumbnail={getYouTubeThumbnail}
            onPlay={trackVideoPlay}
          />

          {/* Browse all */}
          <section ref={browseRef} className="border-b border-gray-800/50">
            <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
              <div className="mb-10">
                <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
                  The full library
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
                  Browse all videos
                </h2>
                <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
                  Filter by category, search by keyword, and find what you need.
                </p>
              </div>

              <VideosFilters
                search={searchQuery}
                setSearch={setSearchQuery}
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                categories={categories}
                resultsCount={remainingVideos.length}
              />

              {remainingVideos.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
                  {remainingVideos.map(video => (
                    <VideosCard
                      key={video.id}
                      video={video}
                      getYouTubeThumbnail={getYouTubeThumbnail}
                      onPlay={trackVideoPlay}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 text-gray-500 mt-6">
                  <Play className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p className="text-base font-medium text-gray-400">No more videos</p>
                  <p className="text-sm mt-1">Try a different search or category</p>
                </div>
              )}
            </div>
          </section>
        </>
      )}

      <StreamReminderModal
        isOpen={showReminderModal}
        onClose={() => setShowReminderModal(false)}
      />
    </div>
  );
}