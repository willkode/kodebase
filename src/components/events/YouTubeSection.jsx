import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Youtube, Radio, Calendar, Clock, ExternalLink, PlayCircle } from 'lucide-react';
import moment from 'moment';

function YouTubeLivePlayer({ video, channelHandle }) {
  // Use live_stream embed when we know channel is live — falls back to specific video
  const src = video?.id
    ? `https://www.youtube.com/embed/${video.id}?autoplay=0&rel=0`
    : null;

  if (!src) return null;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-red-500/40 bg-gradient-to-br from-red-950/30 to-[#0d1117] shadow-2xl shadow-red-900/20">
      <div className="px-5 sm:px-6 py-4 flex items-center justify-between flex-wrap gap-3 border-b border-red-500/20">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 bg-red-600 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
            </span>
            Live Now
          </span>
          <span className="text-white text-sm font-semibold">{video.title}</span>
        </div>
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-300 hover:text-red-200 transition-colors"
        >
          Open on YouTube <ExternalLink className="w-3 h-3" />
        </a>
      </div>
      <div className="aspect-video bg-black">
        <iframe
          src={src}
          title={video.title}
          className="w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

function YouTubeCard({ video, kind }) {
  const isUpcoming = kind === 'upcoming';
  const startTime = isUpcoming ? video.scheduledStartTime : video.actualEndTime || video.publishedAt;
  const m = startTime ? moment(startTime) : null;

  return (
    <article className="group relative bg-[#161b22] border border-gray-800/80 rounded-2xl overflow-hidden hover:border-red-500/40 hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
      {/* Thumbnail */}
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative aspect-video overflow-hidden bg-[#0d1117] block"
      >
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-red-600/15 to-transparent">
            <Youtube className="w-12 h-12 text-red-400/30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-transparent to-transparent"></div>

        {/* Status badge */}
        <div className="absolute top-3 right-3">
          {isUpcoming ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border bg-blue-500/20 text-blue-300 border-blue-500/30 backdrop-blur">
              <Calendar className="w-3 h-3" /> Upcoming
            </span>
          ) : video.isLiveReplay ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border bg-purple-500/20 text-purple-300 border-purple-500/30 backdrop-blur">
              <Radio className="w-3 h-3" /> Replay
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border bg-gray-500/20 text-gray-300 border-gray-500/30 backdrop-blur">
              <PlayCircle className="w-3 h-3" /> Video
            </span>
          )}
        </div>

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-14 h-14 rounded-full bg-red-600/90 flex items-center justify-center shadow-2xl">
            <PlayCircle className="w-7 h-7 text-white" />
          </div>
        </div>
      </a>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-base font-bold text-white leading-snug mb-2 group-hover:text-red-300 transition-colors line-clamp-2">
          <a href={video.url} target="_blank" rel="noopener noreferrer">
            {video.title}
          </a>
        </h3>

        {video.description && (
          <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
            {video.description}
          </p>
        )}

        <div className="mt-auto flex items-center gap-4 text-xs text-gray-500 pt-3 border-t border-gray-800/60">
          {m && (
            <span className="flex items-center gap-1.5">
              {isUpcoming ? <Calendar className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
              {isUpcoming ? m.format('MMM D · h:mm A') : m.fromNow()}
            </span>
          )}
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1 text-red-400 hover:text-red-300 font-semibold"
          >
            Watch <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </article>
  );
}

function YouTubeRowSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-[#161b22] border border-gray-800/80 rounded-2xl overflow-hidden animate-pulse">
          <div className="aspect-video bg-gray-800/40"></div>
          <div className="p-5 space-y-3">
            <div className="h-4 w-3/4 bg-gray-800/60 rounded"></div>
            <div className="h-3 w-full bg-gray-800/40 rounded"></div>
            <div className="h-3 w-5/6 bg-gray-800/40 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function YouTubeSection() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['youtube-channel-content'],
    queryFn: async () => {
      const res = await base44.functions.invoke('getYouTubeChannelContent', {});
      return res.data;
    },
    staleTime: 5 * 60 * 1000, // 5 min
    refetchOnWindowFocus: false,
  });

  if (isError || (data && data.success === false)) {
    // Fail silently — Events page still has its DB-backed events.
    return null;
  }

  const live = data?.live;
  const upcoming = data?.upcoming || [];
  const past = data?.past || [];
  const channel = data?.channel;

  // Don't render anything if there's no content at all
  if (!isLoading && !live && upcoming.length === 0 && past.length === 0) {
    return null;
  }

  return (
    <section className="relative pb-16">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center">
              <Youtube className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">From YouTube</h2>
              <p className="text-gray-500 text-xs sm:text-sm">
                Live, upcoming, and past streams from {channel?.title || '@kodebaseofficial'}
              </p>
            </div>
          </div>
          {channel?.url && (
            <a
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-300 transition-colors"
            >
              Visit Channel <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {isLoading && <YouTubeRowSkeleton />}

        {!isLoading && live && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gray-800"></div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-400 px-3">
                Streaming Now
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gray-800"></div>
            </div>
            <YouTubeLivePlayer video={live} channelHandle={channel?.handle} />
          </div>
        )}

        {!isLoading && upcoming.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-base font-bold text-white">Upcoming Streams</h3>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-gray-800 text-gray-400 min-w-[18px] text-center">
                {upcoming.length}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {upcoming.map((video) => (
                <YouTubeCard key={video.id} video={video} kind="upcoming" />
              ))}
            </div>
          </div>
        )}

        {!isLoading && past.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-base font-bold text-white">Past Streams &amp; Videos</h3>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-gray-800 text-gray-400 min-w-[18px] text-center">
                {past.length}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {past.map((video) => (
                <YouTubeCard key={video.id} video={video} kind="past" />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}