import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Clock, MapPin, Video, Bell, X, Loader2, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

export default function UpcomingStreams() {
  const [reminderModal, setReminderModal] = useState(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { data: ytData } = useQuery({
    queryKey: ['upcomingStreamsSection-youtube'],
    queryFn: async () => {
      const res = await base44.functions.invoke('getYouTubeChannelContent', {});
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  // Map YouTube live + upcoming livestreams into the same card shape the section already uses.
  // Live stream (if any) is shown first and flagged with isLive.
  const liveVideo = ytData?.live;
  const liveEvent = liveVideo
    ? {
        id: liveVideo.id,
        title: liveVideo.title,
        date: '',
        time: 'Streaming now',
        type: 'Live Build',
        location: 'YouTube Live',
        image: liveVideo.thumbnail,
        url: liveVideo.url,
        isLive: true,
      }
    : null;

  const upcomingEvents = (ytData?.upcoming || []).map((v) => {
    const start = v.scheduledStartTime ? new Date(v.scheduledStartTime) : null;
    return {
      id: v.id,
      title: v.title,
      date: start ? format(start, 'yyyy-MM-dd') : '',
      time: start ? format(start, 'h:mm a') : '',
      type: 'Live Build',
      location: 'YouTube Live',
      image: v.thumbnail,
      url: v.url,
      _start: start,
      isLive: false,
    };
  });

  const events = [...(liveEvent ? [liveEvent] : []), ...upcomingEvents].slice(0, 4);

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
    <section className="py-16 bg-[#0d1117]">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-red-400"></span>
              LIVE &amp; UPCOMING
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Upcoming Streams &amp; <span className="text-red-500">Events</span>
            </h2>
            <p className="text-gray-400 text-sm mt-2">Watch live, ask questions, and see real apps built in real time.</p>
          </div>
          <Link
            to="/Events"
            className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-300 transition-colors font-medium whitespace-nowrap"
          >
            View All Events <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {events.map((event) => (
            <div
              key={event.id}
              className={`bg-[#161b22] border rounded-2xl overflow-hidden transition-colors flex flex-col ${
                event.isLive ? 'border-red-500/60 hover:border-red-500' : 'border-gray-800 hover:border-red-500/30'
              }`}
            >
              {/* Thumbnail */}
              <div className="relative h-36 overflow-hidden">
                <img
                  src={event.image || event.featured_image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop'}
                  alt={event.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-transparent to-transparent" />
                {event.isLive ? (
                  <span className="absolute top-2.5 left-2.5 text-[10px] font-bold uppercase px-2 py-1 rounded flex items-center gap-1.5 bg-red-600 text-white">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
                    </span>
                    Live Now
                  </span>
                ) : (
                  <span className={`absolute top-2.5 left-2.5 text-[10px] font-bold uppercase px-2 py-1 rounded flex items-center gap-1 ${
                    event.type === 'Q&A'
                      ? 'bg-purple-500/80 text-white'
                      : 'bg-red-600/80 text-white'
                  }`}>
                    <Video className="w-2.5 h-2.5" />
                    {event.type || 'Live Build'}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-white font-bold text-sm leading-snug mb-3 flex-1">{event.title}</h3>
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                    <span>
                      {event.isLive
                        ? 'Streaming now'
                        : `${formatEventDate(event.date)} · ${event.time}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                    <span>{event.location || 'YouTube Live'}</span>
                  </div>
                </div>
                {event.isLive ? (
                  <a
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors"
                  >
                    <Video className="w-3.5 h-3.5" /> Watch Live
                  </a>
                ) : (
                  <button
                    onClick={() => handleSetReminder(event)}
                    className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-red-600/15 text-red-400 border border-red-600/30 hover:bg-red-600/25 text-xs font-semibold transition-colors"
                  >
                    <Bell className="w-3.5 h-3.5" /> Set Reminder
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reminder Modal */}
      {reminderModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a2332] rounded-2xl border border-gray-800 max-w-md w-full p-6 relative">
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
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Bell className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Set Reminder</h3>
                    <p className="text-sm text-gray-400 line-clamp-1">{reminderModal.title}</p>
                  </div>
                </div>
                <div className="bg-[#0f1923] rounded-lg p-4 mb-5 space-y-2">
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
                    className="w-full bg-[#0f1923] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 mb-4"
                  />
                  {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium disabled:opacity-50"
                  >
                    {submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Sending...</> : 'Get Reminder'}
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}