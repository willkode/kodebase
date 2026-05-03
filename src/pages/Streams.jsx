import React, { useState, useMemo } from 'react';
import { Play, Search, Calendar, Clock, Users, ExternalLink } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';
import SEO from '@/components/SEO';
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

export default function Streams() {
  const [searchQuery, setSearchQuery] = useState('');

  const { data: episodes = [], isLoading } = useQuery({
    queryKey: ['episodes'],
    queryFn: () => base44.entities.Episode.filter({ status: 'published' }, '-stream_date'),
    staleTime: 5 * 60 * 1000,
  });

  const filteredEpisodes = useMemo(() => {
    if (!searchQuery) return episodes;
    const q = searchQuery.toLowerCase();
    return episodes.filter(ep =>
      ep.title?.toLowerCase().includes(q) ||
      ep.description?.toLowerCase().includes(q) ||
      ep.topics?.some(t => t.toLowerCase().includes(q)) ||
      ep.guests?.some(g => g.toLowerCase().includes(q))
    );
  }, [episodes, searchQuery]);

  const featured = filteredEpisodes[0];
  const rest = filteredEpisodes.slice(1);

  return (
    <div className="bg-white dark:bg-[#0a0e17] min-h-screen">
      <SEO
        title="Past Streams — KodeBase"
        description="Catch up on past live stream episodes from KodeBase. Watch replays of builds, Q&As, and tutorials with Will Kode."
      />
      {episodes.length > 0 && (
        <SchemaMarkup schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "KodeBase Stream Archive",
          "itemListElement": episodes.slice(0, 30).map((ep, i) => ({
            "@type": "ListItem",
            "position": i + 1,
            "item": {
              "@type": "VideoObject",
              "name": ep.title,
              "description": ep.description || ep.title,
              "thumbnailUrl": ep.cover_image || getYouTubeThumbnail(ep.youtube_url),
              "uploadDate": ep.stream_date ? new Date(ep.stream_date).toISOString() : new Date(ep.created_date).toISOString(),
              "contentUrl": ep.youtube_url,
              "embedUrl": ep.youtube_url
            }
          }))
        }} />
      )}
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Streams", "item": "https://kodebase.us/streams" }
        ]
      }} />

      {/* Hero */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-500/30 dark:bg-red-600/20 rounded-full px-4 py-2 mb-6">
              <Play className="w-4 h-4 text-red-700 dark:text-red-400 fill-red-700 dark:fill-red-400" />
              <span className="text-sm text-red-700 dark:text-red-300">Past Live Streams</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Stream Archive</h1>
            <p className="text-slate-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Catch up on past live episodes — builds, tutorials, and Q&amp;As with Will Kode.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-xl mx-auto mb-10">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search episodes, topics, guests..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-300 text-slate-900 placeholder-slate-400 dark:bg-[#1a2332] dark:border-gray-700 dark:text-white dark:placeholder-gray-500 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {isLoading ? (
            <div className="text-center text-slate-600 dark:text-gray-400 py-12">Loading episodes...</div>
          ) : filteredEpisodes.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-red-500/20 flex items-center justify-center">
                <Play className="w-8 h-8 text-red-700 dark:text-red-400" />
              </div>
              <h3 className="text-slate-900 dark:text-white font-semibold mb-1">No episodes yet</h3>
              <p className="text-slate-500 dark:text-gray-500 text-sm">Check back soon — past streams will appear here.</p>
            </div>
          ) : (
            <>
              {/* Featured Episode */}
              {featured && (
                <a
                  href={featured.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl overflow-hidden bg-white dark:bg-[#1a2332] border border-slate-200 dark:border-gray-800/50 hover:border-red-500/50 transition-all mb-10 shadow-sm dark:shadow-none"
                >
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="relative aspect-video lg:aspect-auto">
                      <img
                        src={featured.cover_image || getYouTubeThumbnail(featured.youtube_url)}
                        alt={featured.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a2332] via-transparent to-transparent lg:bg-gradient-to-r"></div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-20 h-20 bg-red-600/90 rounded-full flex items-center justify-center shadow-xl shadow-red-500/30">
                          <Play className="w-8 h-8 text-white fill-white ml-1" />
                        </div>
                      </div>
                      <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-2">
                        <Play className="w-3 h-3 fill-white" />
                        Latest Episode
                      </div>
                      {featured.episode_number && (
                        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                          EP {featured.episode_number}
                        </div>
                      )}
                    </div>

                    <div className="p-6 lg:p-8 flex flex-col justify-center">
                      <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors mb-3">
                        {featured.title}
                      </h2>
                      {featured.description && (
                        <p className="text-slate-600 dark:text-gray-400 mb-4 line-clamp-3">{featured.description}</p>
                      )}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-gray-500 mb-4">
                        {featured.stream_date && (
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            {format(new Date(featured.stream_date), 'MMM d, yyyy')}
                          </span>
                        )}
                        {featured.duration && (
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            {featured.duration}
                          </span>
                        )}
                        {featured.guests && featured.guests.length > 0 && (
                          <span className="flex items-center gap-1.5">
                            <Users className="w-4 h-4" />
                            {featured.guests.length} guest{featured.guests.length > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                      {featured.topics && featured.topics.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {featured.topics.slice(0, 4).map(topic => (
                            <span key={topic} className="bg-red-50 text-red-700 dark:bg-red-600/20 dark:text-red-400 text-xs font-medium px-2 py-1 rounded">
                              {topic}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </a>
              )}

              {/* Rest of episodes */}
              {rest.length > 0 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map(ep => (
                    <a
                      key={ep.id}
                      href={ep.youtube_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl overflow-hidden bg-white dark:bg-[#1a2332] border border-slate-200 dark:border-gray-800/50 hover:border-red-500/50 transition-all shadow-sm dark:shadow-none"
                    >
                      <div className="relative aspect-video">
                        <img
                          src={ep.cover_image || getYouTubeThumbnail(ep.youtube_url)}
                          alt={ep.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                          <div className="w-14 h-14 bg-red-600/90 rounded-full flex items-center justify-center">
                            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                          </div>
                        </div>
                        {ep.episode_number && (
                          <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-md">
                            EP {ep.episode_number}
                          </div>
                        )}
                        {ep.duration && (
                          <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded">
                            {ep.duration}
                          </div>
                        )}
                      </div>

                      <div className="p-5">
                        <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors line-clamp-2 mb-2">
                          {ep.title}
                        </h3>
                        {ep.description && (
                          <p className="text-slate-600 dark:text-gray-400 text-sm line-clamp-2 mb-3">{ep.description}</p>
                        )}
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-gray-500">
                          <div className="flex items-center gap-3">
                            {ep.stream_date && (
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {format(new Date(ep.stream_date), 'MMM d, yyyy')}
                              </span>
                            )}
                          </div>
                          <ExternalLink className="w-4 h-4 text-slate-400 dark:text-gray-600 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors" />
                        </div>
                        {ep.topics && ep.topics.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-200 dark:border-gray-800/60">
                            {ep.topics.slice(0, 3).map(topic => (
                              <span key={topic} className="bg-red-50 text-red-700 dark:bg-red-600/15 dark:text-red-400 text-[11px] font-medium px-2 py-0.5 rounded">
                                {topic}
                              </span>
                            ))}
                          </div>
                        )}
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