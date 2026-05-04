import React, { useState, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Clock, MapPin, Video, Bell, X, Loader2, CheckCircle, ArrowRight, Radio, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import SectionHeader from './SectionHeader';

export default function UpcomingStreamsRedesigned() {
  const [reminderModal, setReminderModal] = useState(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { data: entityEvents = [] } = useQuery({
    queryKey: ['upcomingStreamsSection-events'],
    queryFn: async () => {
      const liveOnes = await base44.entities.Event.filter({ status: 'live' }, 'date', 4);
      const upcomingOnes = await base44.entities.Event.filter({ status: 'upcoming' }, 'date', 8);
      return [...liveOnes, ...upcomingOnes];
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  // Parse "1:00 PM CST" style time strings into 24h hours/minutes (ignores TZ; uses local time).
  const parseEventTime = (timeStr) => {
    if (!timeStr) return { hours: 0, minutes: 0 };
    const m = String(timeStr).trim().match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
    if (!m) return { hours: 0, minutes: 0 };
    let hours = parseInt(m[1], 10);
    const minutes = parseInt(m[2], 10);
    const meridiem = m[3] ? m[3].toUpperCase() : null;
    if (meridiem === 'PM' && hours < 12) hours += 12;
    if (meridiem === 'AM' && hours === 12) hours = 0;
    return { hours, minutes };
  };

  const ONE_HOUR_MS = 60 * 60 * 1000;
  const now = Date.now();

  const events = entityEvents
    .filter((e) => {
      // Always keep live events
      if (e.status === 'live') return true;
      if (!e.date) return true;
      const { hours, minutes } = parseEventTime(e.time);
      const start = new Date(`${e.date}T00:00:00`);
      start.setHours(hours, minutes, 0, 0);
      // Hide if more than 1 hour past scheduled start
      return now - start.getTime() <= ONE_HOUR_MS;
    })
    .map((e) => ({
      id: e.id,
      title: e.title,
      date: e.date || '',
      time: e.time || '',
      type: e.type || 'Live Build',
      location: e.location || 'YouTube Live',
      image: e.image || e.featured_image,
      url: e.stream_url,
      isLive: e.status === 'live',
    }));

  const scrollerRef = useRef(null);
  const scrollBy = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('[data-event-card]');
    const cardWidth = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  };

  const formatEventDate = (dateStr) => {
    if (!dateStr) return '';
    return format(new Date(dateStr + 'T00:00:00'), 'MMM d, yyyy');
  };

  const handleSetReminder = (event) => {
    setReminderModal(event);
    setEmail('');
    setSubmitted(false);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await base44.functions.invoke('streamReminder', {
        email,
        event: {
          id: reminderModal.id,
          title: reminderModal.title,
          date: reminderModal.date,
          time: reminderModal.time,
          type: reminderModal.type,
          location: reminderModal.location,
        },
      });
      setSubmitted(true);
      setTimeout(() => {
        setReminderModal(null);
        setSubmitted(false);
      }, 3000);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (events.length === 0) return null;

  return (
    <section className="relative py-20 bg-[#0a0e17] overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-rose-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <SectionHeader
            eyebrow="LIVE & UPCOMING"
            titleStart="Upcoming Streams &"
            titleAccent="Events"
            description="Watch live, ask questions, and see real apps built in real time."
            align="left"
            className="!mb-0 !mx-0 !text-left"
          />
          <Link
            to="/Events"
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-red-300 hover:text-white transition-colors px-4 py-2 rounded-lg border border-red-500/30 bg-red-500/5 hover:bg-red-500/15 hover:border-red-500/50 whitespace-nowrap"
          >
            View All Events <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Cards */}
        <div className="relative">
          {events.length > 4 && (
            <>
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Scroll left"
                className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-[#161b22] border border-gray-700 text-white hover:bg-red-600 hover:border-red-500 transition-colors shadow-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Scroll right"
                className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-[#161b22] border border-gray-700 text-white hover:bg-red-600 hover:border-red-500 transition-colors shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
          <div
            ref={scrollerRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-1 px-1"
            style={{ scrollbarWidth: 'thin' }}
          >
          {events.map((event, idx) => (
            <motion.div
              key={event.id}
              data-event-card
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group relative bg-gradient-to-br from-[#161b22] to-[#0f141c] border rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 snap-start flex-shrink-0 w-[85%] sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)] ${
                event.isLive
                  ? 'border-red-500/60 hover:border-red-500 shadow-lg shadow-red-500/10'
                  : 'border-gray-800 hover:border-red-500/40 hover:shadow-lg hover:shadow-red-500/5'
              }`}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={event.image || event.featured_image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop'}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-[#161b22]/40 to-transparent" />

                {event.isLive ? (
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1.5 bg-red-600 text-white shadow-lg shadow-red-600/40">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
                    </span>
                    Live Now
                  </span>
                ) : (
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1 bg-black/70 text-white border border-white/10 backdrop-blur-sm">
                    <Video className="w-2.5 h-2.5" />
                    {event.type || 'Live Build'}
                  </span>
                )}
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white font-bold text-sm leading-snug mb-3 flex-1 line-clamp-2 group-hover:text-red-200 transition-colors">
                  {event.title}
                </h3>
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5 text-red-400/80 flex-shrink-0" />
                    <span>{event.isLive ? 'Streaming now' : `${formatEventDate(event.date)} · ${event.time}`}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-red-400/80 flex-shrink-0" />
                    <span>{event.location || 'YouTube Live'}</span>
                  </div>
                </div>
                {event.isLive ? (
                  <a
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-red-600/30"
                  >
                    <Radio className="w-3.5 h-3.5" /> Watch Live
                  </a>
                ) : (
                  <button
                    onClick={() => handleSetReminder(event)}
                    className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg bg-white/5 text-red-300 border border-red-500/30 hover:bg-red-500/15 hover:border-red-500/50 hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <Bell className="w-3.5 h-3.5" /> Set Reminder
                  </button>
                )}
              </div>
            </motion.div>
          ))}
          </div>
        </div>
      </div>

      {/* Reminder Modal */}
      {reminderModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-gradient-to-br from-[#1a2332] to-[#0f141c] rounded-2xl border border-gray-800 max-w-md w-full p-6 relative shadow-2xl"
          >
            <button
              onClick={() => setReminderModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Reminder Set!</h3>
                <p className="text-gray-400 text-sm">Check your inbox — we'll remind you before the stream starts.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0 border border-red-500/30">
                    <Bell className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Set Reminder</h3>
                    <p className="text-sm text-gray-400 line-clamp-1">{reminderModal.title}</p>
                  </div>
                </div>
                <div className="bg-[#0f1923] rounded-lg p-4 mb-5 space-y-2 border border-white/5">
                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Clock className="w-4 h-4 text-red-400" />
                    <span>{formatEventDate(reminderModal.date)} at {reminderModal.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <MapPin className="w-4 h-4 text-red-400" />
                    <span>{reminderModal.location || 'YouTube Live'}</span>
                  </div>
                </div>
                <form onSubmit={handleSubmit}>
                  <label className="block text-sm text-gray-400 mb-2">Your Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-[#0f1923] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 mb-4 transition-all"
                  />
                  {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-lg font-bold uppercase tracking-wider disabled:opacity-50 shadow-lg shadow-red-600/30"
                  >
                    {submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Sending...</> : 'Get Reminder'}
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
}