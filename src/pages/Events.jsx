import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Calendar, Clock, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import SEO from '@/components/SEO';
import moment from 'moment';
import YouTubeSection from '@/components/events/YouTubeSection';

const TYPE_STYLES = {
  'Live Build': 'bg-red-500/15 text-red-300 border-red-500/30',
  'Q&A': 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  'Workshop': 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'Tutorial': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
};

const STATUS_STYLES = {
  upcoming: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  live: 'bg-red-500/20 text-red-300 border-red-500/40',
  completed: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
};

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'live', label: 'Live Now' },
  { key: 'past', label: 'Past' },
];

function formatDate(date) {
  if (!date) return { month: '', day: '', full: '', rel: '' };
  const m = moment(date);
  return {
    month: m.format('MMM').toUpperCase(),
    day: m.format('D'),
    full: m.format('dddd, MMMM D, YYYY'),
    rel: m.fromNow(),
  };
}

function EventBadge({ event }) {
  const isLive = event.status === 'live';
  const isPast = event.status === 'completed';
  if (isLive) {
    return (
      <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${STATUS_STYLES.live}`}>
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
        </span>
        Live Now
      </span>
    );
  }
  if (isPast) {
    return (
      <span className={`inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${STATUS_STYLES.completed}`}>
        <CheckCircle2 className="w-3 h-3" /> Completed
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${STATUS_STYLES.upcoming}`}>
      <Calendar className="w-3 h-3" /> Upcoming
    </span>
  );
}

function FeaturedEventCard({ event }) {
  const d = formatDate(event.date);
  const typeStyle = TYPE_STYLES[event.type] || TYPE_STYLES['Live Build'];
  const cover = event.featured_image || event.image;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gray-800/80 bg-gradient-to-br from-[#161b22] to-[#0d1117] group">
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image */}
        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#0d1117]">
          {cover ? (
            <img
              src={cover}
              alt={event.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-red-600/20 via-rose-500/10 to-transparent">
              <Calendar className="w-20 h-20 text-red-400/40" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0d1117]/40"></div>

          {/* Date badge */}
          <div className="absolute top-5 left-5 bg-[#0a0e17]/90 backdrop-blur border border-gray-700/60 rounded-2xl px-4 py-3 text-center shadow-xl">
            <div className="text-[10px] font-bold tracking-widest text-red-400">{d.month}</div>
            <div className="text-3xl font-black text-white leading-none mt-0.5">{d.day}</div>
          </div>

          <div className="absolute top-5 right-5">
            <EventBadge event={event} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 text-red-300 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3" /> Featured
            </span>
            {event.type && (
              <span className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${typeStyle}`}>
                {event.type}
              </span>
            )}
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3">
            {event.title}
          </h2>

          {event.subtitle && (
            <p className="text-gray-400 text-base leading-relaxed mb-6">
              {event.subtitle}
            </p>
          )}

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-gray-300">
              <div className="w-9 h-9 rounded-lg bg-white/5 border border-gray-800 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-4 h-4 text-red-400" />
              </div>
              <div>
                <div className="text-white font-medium">{d.full}</div>
                <div className="text-gray-500 text-xs">{d.rel}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <div className="w-9 h-9 rounded-lg bg-white/5 border border-gray-800 flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-red-400" />
              </div>
              <span className="text-white font-medium">{event.time}</span>
            </div>
            {event.location && (
              <div className="flex items-center gap-3 text-gray-300">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-gray-800 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-red-400" />
                </div>
                <span className="text-white font-medium">{event.location}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EventCard({ event }) {
  const d = formatDate(event.date);
  const typeStyle = TYPE_STYLES[event.type] || TYPE_STYLES['Live Build'];
  const cover = event.image || event.featured_image;

  return (
    <article className="group relative bg-[#161b22] border border-gray-800/80 rounded-2xl overflow-hidden hover:border-red-500/40 hover:-translate-y-0.5 transition-all duration-300">
      {/* Cover */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[#0d1117]">
        {cover ? (
          <img
            src={cover}
            alt={event.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-red-600/15 via-rose-500/5 to-transparent">
            <Calendar className="w-12 h-12 text-red-400/30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-transparent to-transparent"></div>

        {/* Date pill */}
        <div className="absolute top-3 left-3 bg-[#0a0e17]/90 backdrop-blur border border-gray-700/60 rounded-xl px-3 py-2 text-center shadow-lg">
          <div className="text-[9px] font-bold tracking-widest text-red-400">{d.month}</div>
          <div className="text-xl font-black text-white leading-none mt-0.5">{d.day}</div>
        </div>

        <div className="absolute top-3 right-3">
          <EventBadge event={event} />
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        {event.type && (
          <div className="mb-3">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${typeStyle}`}>
              {event.type}
            </span>
          </div>
        )}

        <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:text-red-300 transition-colors line-clamp-2">
          {event.title}
        </h3>

        {event.subtitle && (
          <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
            {event.subtitle}
          </p>
        )}

        <div className="flex items-center gap-4 text-xs text-gray-500 pt-3 border-t border-gray-800/60">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> {event.time}
          </span>
          {event.location && (
            <span className="flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{event.location}</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function CardSkeleton() {
  return (
    <div className="bg-[#161b22] border border-gray-800/80 rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-gray-800/40"></div>
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-gray-800/60 rounded-full"></div>
        <div className="h-5 w-3/4 bg-gray-800/60 rounded"></div>
        <div className="h-3 w-full bg-gray-800/40 rounded"></div>
        <div className="h-3 w-5/6 bg-gray-800/40 rounded"></div>
      </div>
    </div>
  );
}

function EmptyState({ filter }) {
  const messages = {
    all: { title: 'No events yet', desc: 'Check back soon — new workshops, live builds, and Q&As are added regularly.' },
    upcoming: { title: 'Nothing on the calendar yet', desc: 'No upcoming events scheduled right now. Follow along on social to be the first to know.' },
    live: { title: 'Nothing live right now', desc: "No events are currently broadcasting. See what's coming up next below." },
    past: { title: 'No past events to show', desc: "Once events wrap, they'll appear here for replay." },
  };
  const msg = messages[filter] || messages.all;

  return (
    <div className="text-center py-20 px-6">
      <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-red-500/10 to-rose-500/5 border border-red-500/20 flex items-center justify-center">
        <Calendar className="w-7 h-7 text-red-400" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{msg.title}</h3>
      <p className="text-gray-400 text-sm max-w-md mx-auto">{msg.desc}</p>
    </div>
  );
}

export default function Events() {
  const [filter, setFilter] = useState('all');

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['events-public'],
    queryFn: () => base44.entities.Event.list('-date', 100),
  });

  const { featured, filtered, counts } = useMemo(() => {
    const now = moment();
    const liveEvents = events.filter((e) => e.status === 'live');
    const upcomingEvents = events
      .filter((e) => e.status === 'upcoming' && moment(e.date).isSameOrAfter(now, 'day'))
      .sort((a, b) => moment(a.date).valueOf() - moment(b.date).valueOf());
    const pastEvents = events
      .filter((e) => e.status === 'completed' || (e.status === 'upcoming' && moment(e.date).isBefore(now, 'day')))
      .sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf());

    const featuredEvent = liveEvents[0] || upcomingEvents[0] || null;

    let list = [];
    if (filter === 'all') {
      list = [...liveEvents, ...upcomingEvents, ...pastEvents].filter((e) => e.id !== featuredEvent?.id);
    } else if (filter === 'upcoming') {
      list = upcomingEvents.filter((e) => e.id !== featuredEvent?.id);
    } else if (filter === 'live') {
      list = liveEvents.filter((e) => e.id !== featuredEvent?.id);
    } else if (filter === 'past') {
      list = pastEvents;
    }

    return {
      featured: featuredEvent,
      filtered: list,
      counts: {
        all: events.length,
        upcoming: upcomingEvents.length,
        live: liveEvents.length,
        past: pastEvents.length,
      },
    };
  }, [events, filter]);

  const showFeatured = featured && filter !== 'past';

  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <SEO
        title="Events — KodeBase"
        description="Upcoming events, workshops, and live sessions from KodeBase."
      />

      {/* Hero */}
      <section className="relative pt-12 pb-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-red-600/15 border border-red-500/30 rounded-full px-4 py-1.5 mb-6">
              <Calendar className="w-4 h-4 text-red-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-red-300">Events</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-5 leading-[1.05] tracking-tight">
              Events
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
              Workshops, live sessions, and community events from KodeBase.
            </p>

            {/* Quick stats */}
            {!isLoading && events.length > 0 && (
              <div className="flex items-center justify-center gap-6 sm:gap-10 mt-10 pt-8 border-t border-gray-800/60 max-w-md mx-auto">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-white">{counts.upcoming}</div>
                  <div className="text-[11px] uppercase tracking-wider text-gray-500 mt-1">Upcoming</div>
                </div>
                <div className="w-px h-10 bg-gray-800"></div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-white flex items-center justify-center gap-2">
                    {counts.live}
                    {counts.live > 0 && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-gray-500 mt-1">Live</div>
                </div>
                <div className="w-px h-10 bg-gray-800"></div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-white">{counts.past}</div>
                  <div className="text-[11px] uppercase tracking-wider text-gray-500 mt-1">Past</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Event */}
      {!isLoading && showFeatured && (
        <section className="relative pb-12">
          <div className="container mx-auto px-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gray-800"></div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 px-3">
                {featured.status === 'live' ? 'Happening Now' : 'Next Up'}
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gray-800"></div>
            </div>
            <FeaturedEventCard event={featured} />
          </div>
        </section>
      )}

      {/* Filters + Grid */}
      <section className="pb-24">
        <div className="container mx-auto px-6">
          {/* Filter tabs */}
          <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {filter === 'past' ? 'Past Events' : filter === 'live' ? 'Live Now' : filter === 'upcoming' ? 'Upcoming' : 'All Events'}
            </h2>

            <div className="inline-flex items-center gap-1 p-1 bg-[#161b22] border border-gray-800 rounded-full overflow-x-auto max-w-full">
              {FILTERS.map((f) => {
                const isActive = filter === f.key;
                const count = counts[f.key];
                return (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {f.key === 'live' && count > 0 && !isActive && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
                      </span>
                    )}
                    {f.label}
                    {count > 0 && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center ${
                        isActive ? 'bg-white/20 text-white' : 'bg-gray-800 text-gray-400'
                      }`}>
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => <CardSkeleton key={i} />)}
            </div>
          )}

          {/* Grid */}
          {!isLoading && filtered.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}

          {/* Empty */}
          {!isLoading && filtered.length === 0 && !showFeatured && (
            <EmptyState filter={filter} />
          )}

          {!isLoading && filtered.length === 0 && showFeatured && filter !== 'all' && (
            <div className="bg-[#161b22]/60 border border-gray-800/60 border-dashed rounded-2xl py-12 text-center">
              <p className="text-gray-500 text-sm">
                Nothing else in this view — see the {filter === 'live' ? 'live event' : 'next event'} above.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* YouTube channel content */}
      <YouTubeSection />
    </div>
  );
}