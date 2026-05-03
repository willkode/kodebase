import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Calendar, Clock, MapPin, CheckCircle2, Sparkles, Bell, ExternalLink } from 'lucide-react';
import SEO from '@/components/SEO';
import SchemaMarkup from '@/components/SchemaMarkup';
import moment from 'moment';
import YouTubeSection from '@/components/events/YouTubeSection';
import EventReminderModal from '@/components/events/EventReminderModal';

const TYPE_STYLES = {
  'Live Build': 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30',
  'Q&A': 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
  'Workshop': 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
  'Tutorial': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
};

const STATUS_STYLES = {
  upcoming: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
  live: 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/40',
  completed: 'bg-gray-500/15 text-slate-600 dark:text-gray-400 border-gray-500/30',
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
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-gray-800/80 bg-white dark:bg-gradient-to-br dark:from-[#161b22] dark:to-[#0d1117] group shadow-sm dark:shadow-none">
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image */}
        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-slate-100 dark:bg-[#0d1117]">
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
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent dark:from-[#0d1117] dark:via-[#0d1117]/30 dark:to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-white/40 dark:lg:to-[#0d1117]/40"></div>

          {/* Date badge */}
          <div className="absolute top-5 left-5 bg-[#0a0e17]/90 backdrop-blur border border-gray-700/60 rounded-2xl px-4 py-3 text-center shadow-xl">
            <div className="text-[10px] font-bold tracking-widest text-red-300">{d.month}</div>
            <div className="text-3xl font-black text-white leading-none mt-0.5">{d.day}</div>
          </div>

          <div className="absolute top-5 right-5">
            <EventBadge event={event} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3" /> Featured
            </span>
            {event.type && (
              <span className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${typeStyle}`}>
                {event.type}
              </span>
            )}
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-3">
            {event.title}
          </h2>

          {event.subtitle && (
            <p className="text-slate-700 dark:text-gray-400 text-base leading-relaxed mb-6">
              {event.subtitle}
            </p>
          )}

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-slate-700 dark:text-gray-300">
              <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-gray-800 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-4 h-4 text-red-700 dark:text-red-400" />
              </div>
              <div>
                <div className="text-slate-900 dark:text-white font-medium">{d.full}</div>
                <div className="text-slate-600 dark:text-gray-500 text-xs">{d.rel}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-700 dark:text-gray-300">
              <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-gray-800 flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-red-700 dark:text-red-400" />
              </div>
              <span className="text-slate-900 dark:text-white font-medium">{event.time}</span>
            </div>
            {event.location && (
              <div className="flex items-center gap-3 text-slate-700 dark:text-gray-300">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-gray-800 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-red-700 dark:text-red-400" />
                </div>
                <span className="text-slate-900 dark:text-white font-medium">{event.location}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EventCard({ event, showLiveJoinTag = false, onSetReminder }) {
  const d = formatDate(event.date);
  const typeStyle = TYPE_STYLES[event.type] || TYPE_STYLES['Live Build'];
  const cover = event.image || event.featured_image;
  const canRemind = event.status === 'upcoming' || event.status === 'live';
  const hasStream = !!event.stream_url;

  return (
    <article className="group relative bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800/80 rounded-2xl overflow-hidden hover:border-red-500/40 hover:-translate-y-0.5 transition-all duration-300 shadow-sm dark:shadow-none">
      {/* Cover */}
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-[#0d1117]">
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
        <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent dark:from-[#161b22] dark:via-transparent dark:to-transparent"></div>

        {/* Date pill */}
        <div className="absolute top-3 left-3 bg-[#0a0e17]/90 backdrop-blur border border-gray-700/60 rounded-xl px-3 py-2 text-center shadow-lg">
          <div className="text-[9px] font-bold tracking-widest text-red-300">{d.month}</div>
          <div className="text-xl font-black text-white leading-none mt-0.5">{d.day}</div>
        </div>

        <div className="absolute top-3 right-3 flex flex-col items-end gap-2">
          {showLiveJoinTag && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border bg-red-600 text-white border-red-500">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
              </span>
              Live Now - Join
            </span>
          )}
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

        <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-red-700 dark:group-hover:text-red-300 transition-colors line-clamp-2">
          {event.title}
        </h3>

        {event.subtitle && (
          <p className="text-slate-700 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
            {event.subtitle}
          </p>
        )}

        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-gray-500 pt-3 border-t border-slate-200 dark:border-gray-800/60">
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

        {(canRemind || hasStream) && (
          <div className="flex items-center gap-2 mt-4">
            {canRemind && (
              <button
                type="button"
                onClick={() => onSetReminder?.(event)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 text-red-700 border border-red-500/40 hover:bg-red-100 hover:border-red-500/60 hover:text-red-800 dark:bg-white/5 dark:text-red-300 dark:hover:bg-red-500/15 dark:hover:border-red-500/50 dark:hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
              >
                <Bell className="w-3.5 h-3.5" /> Set Reminder
              </button>
            )}
            {hasStream && (
              <a
                href={event.stream_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-red-600/20"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Watch Event
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function CardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800/80 rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-slate-200 dark:bg-gray-800/40"></div>
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-slate-200 dark:bg-gray-800/60 rounded-full"></div>
        <div className="h-5 w-3/4 bg-slate-200 dark:bg-gray-800/60 rounded"></div>
        <div className="h-3 w-full bg-slate-100 dark:bg-gray-800/40 rounded"></div>
        <div className="h-3 w-5/6 bg-slate-100 dark:bg-gray-800/40 rounded"></div>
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
        <Calendar className="w-7 h-7 text-red-700 dark:text-red-400" />
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{msg.title}</h3>
      <p className="text-slate-700 dark:text-gray-400 text-sm max-w-md mx-auto">{msg.desc}</p>
    </div>
  );
}

export default function Events() {
  const [reminderEvent, setReminderEvent] = useState(null);

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['events-public'],
    queryFn: () => base44.entities.Event.list('-date', 100),
  });

  const { upcomingScheduledLives, pastAndCompleted } = useMemo(() => {
    const now = moment();
    const liveEvents = events.filter((e) => e.status === 'live');
    const upcomingScheduledLives = events
      .filter((e) => e.status === 'upcoming' && moment(e.date).isSameOrAfter(now, 'day'))
      .sort((a, b) => moment(a.date).valueOf() - moment(b.date).valueOf());
    const pastAndCompleted = events
      .filter((e) => e.status === 'completed' || (e.status === 'upcoming' && moment(e.date).isBefore(now, 'day')))
      .sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf());

    return {
      upcomingScheduledLives: [...liveEvents, ...upcomingScheduledLives],
      pastAndCompleted,
    };
  }, [events]);

  return (
    <div className="bg-white dark:bg-[#0a0e17] min-h-screen">
      <SEO
        title="Events — KodeBase"
        description="Upcoming events, workshops, and live sessions from KodeBase."
      />
      {upcomingScheduledLives.length > 0 && (
        <SchemaMarkup schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "KodeBase Upcoming & Live Events",
          "itemListElement": upcomingScheduledLives.slice(0, 20).map((e, i) => ({
            "@type": "ListItem",
            "position": i + 1,
            "item": {
              "@type": "Event",
              "name": e.title,
              "description": e.subtitle || e.title,
              "startDate": e.date,
              "eventStatus": e.status === 'live' ? "https://schema.org/EventScheduled" : "https://schema.org/EventScheduled",
              "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
              "location": {
                "@type": "VirtualLocation",
                "url": "https://www.youtube.com/@kodebaseofficial"
              },
              "image": e.featured_image || e.image,
              "organizer": { "@id": "https://kodebase.us/#organization" },
              "performer": { "@id": "https://kodebase.us/#person" }
            }
          }))
        }} />
      )}
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Events", "item": "https://kodebase.us/events" }
        ]
      }} />

      {/* Hero */}
      <section className="relative pt-12 pb-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-red-600/15 border border-red-500/30 rounded-full px-4 py-1.5 mb-6">
              <Calendar className="w-4 h-4 text-red-700 dark:text-red-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-red-700 dark:text-red-300">Events</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-5 leading-[1.05] tracking-tight">
              Events
            </h1>
            <p className="text-slate-700 dark:text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
              Live streams and past broadcasts from KodeBase.
            </p>
          </div>
        </div>
      </section>



      {/* Upcoming Scheduled Lives + Current Lives */}
      <section className="pb-24">
        <div className="container mx-auto px-6">
          {!isLoading && upcomingScheduledLives.length > 0 && (
            <div className="mb-12">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">Upcoming & Live</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {upcomingScheduledLives.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    showLiveJoinTag={event.status === 'live'}
                    onSetReminder={setReminderEvent}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Past Videos & Lives */}
          {!isLoading && pastAndCompleted.length > 0 && (
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">Past Broadcasts & Videos</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {pastAndCompleted.map((event) => (
                  <EventCard key={event.id} event={event} onSetReminder={setReminderEvent} />
                ))}
              </div>
            </div>
          )}



          {/* Loading */}
          {isLoading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => <CardSkeleton key={i} />)}
            </div>
          )}
        </div>
      </section>

      {/* YouTube channel content */}
      <YouTubeSection />

      {reminderEvent && (
        <EventReminderModal
          event={reminderEvent}
          onClose={() => setReminderEvent(null)}
        />
      )}
    </div>
  );
}