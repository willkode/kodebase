import React, { useState } from 'react';
import { MapPin, Clock, Users, ExternalLink, Video, Bell, X, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';

export default function NextEvents() {
  const [reminderModal, setReminderModal] = useState(null);
  const [detailModal, setDetailModal] = useState(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { data: events = [] } = useQuery({
    queryKey: ['upcomingEvents'],
    queryFn: async () => {
      const allEvents = await base44.entities.Event.filter({ status: 'upcoming' }, 'date', 6);
      return allEvents;
    },
    staleTime: 5 * 60 * 1000
  });

  const formatEventDate = (dateStr) => {
    if (!dateStr) return '';
    return format(new Date(dateStr + 'T00:00:00'), 'MMM d');
  };

  const handleSetReminder = (event) => {
    setReminderModal(event);
    setEmail('');
    setSubmitted(false);
  };

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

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
        }
      });
      setSubmitted(true);
      setTimeout(() => {
        setReminderModal(null);
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-[#0f1923] py-8 lg:py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-red-400"></span>
              UPCOMING
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Upcoming Streams & <span className="text-red-500">Events</span>
            </h2>
          </div>

        </div>

        {/* Events List */}
        {events.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p>No upcoming events scheduled. Check back soon!</p>
          </div>
        )}
        <div className="space-y-4">
          {events.map((event) => (
            <div 
              key={event.id}
              onClick={() => setDetailModal(event)}
              className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-6 p-5 rounded-xl bg-[#1a2332] border border-gray-800/50 hover:border-red-500/30 transition-all cursor-pointer"
            >
              {/* Image */}
              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={event.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop'}
                  alt={event.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/30 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded flex items-center gap-1 ${
                    event.type === 'Q&A' 
                      ? 'text-purple-400 bg-purple-400/10' 
                      : 'text-red-400 bg-red-400/10'
                  }`}>
                    <Video className="w-3 h-3" />
                    {event.type || 'Live Build'}
                  </span>
                </div>
                <h3 className="font-bold text-white group-hover:text-red-400 transition-colors">
                  {event.title}
                </h3>
              </div>

              {/* Meta info */}
              <div className="flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-8 text-sm text-gray-400 shrink-0">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span>{formatEventDate(event.date)} • {event.time}</span>
                </div>
                <a
                  href="https://www.youtube.com/@kodebaseofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="flex items-center gap-2 hover:text-red-400 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span>{event.location || 'YouTube Live'}</span>
                </a>
              </div>

              {/* Set Reminder */}
              <button
                onClick={(e) => { e.stopPropagation(); handleSetReminder(event); }}
                className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/20 text-red-400 border border-red-600/30 hover:bg-red-600/30 text-xs font-semibold transition-colors"
              >
                <Bell className="w-3.5 h-3.5" />
                Set Reminder
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {detailModal && !reminderModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a2332] rounded-2xl border border-gray-800 max-w-lg w-full p-6 relative">
            <button 
              onClick={() => setDetailModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Event Image */}
            <div className="relative w-full h-40 rounded-xl overflow-hidden mb-6">
              <img 
                src={detailModal.featured_image || detailModal.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop'}
                alt={detailModal.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2332] via-transparent to-transparent"></div>
              <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1 ${
                detailModal.type === 'Q&A' 
                  ? 'text-purple-300 bg-purple-500/20 border border-purple-500/30' 
                  : 'text-red-300 bg-red-500/20 border border-red-500/30'
              }`}>
                <Video className="w-3 h-3" />
                {detailModal.type || 'Live Build'}
              </span>
            </div>

            <h2 className="text-xl font-bold text-white mb-2">{detailModal.title}</h2>
            {detailModal.subtitle && (
              <p className="text-gray-400 text-sm mb-4">{detailModal.subtitle}</p>
            )}

            <div className="bg-[#0f1923] rounded-xl p-4 mb-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Clock className="w-4 h-4 text-red-400 shrink-0" />
                <span>{formatEventDate(detailModal.date)} at {detailModal.time}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <MapPin className="w-4 h-4 text-red-400 shrink-0" />
                <span>{detailModal.location || 'YouTube Live'}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSetReminder(detailModal);
                }}
                className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-xl text-sm font-semibold transition-colors"
              >
                <Bell className="w-4 h-4" />
                Set Reminder
              </button>
              <a
                href="https://www.youtube.com/@kodebaseofficial?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#0f1923] hover:bg-white/10 text-white px-4 py-3 rounded-xl text-sm font-semibold border border-gray-700 transition-colors"
              >
                <svg className="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                Follow on YouTube
              </a>
            </div>
          </div>
        </div>
      )}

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
                <p className="text-gray-400">Check your inbox — we sent a calendar invite you can add to your calendar.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center">
                    <Bell className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Set Reminder</h3>
                    <p className="text-sm text-gray-400">{reminderModal.title}</p>
                  </div>
                </div>

                <div className="bg-[#0f1923] rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <Clock className="w-4 h-4 text-red-400" />
                    <span>{formatEventDate(reminderModal.date)} at {reminderModal.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-300 mt-2">
                    <MapPin className="w-4 h-4 text-red-400" />
                    <span>{reminderModal.location}</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <label className="block text-sm text-gray-400 mb-2">Email Address</label>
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
                    {submitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                    ) : (
                      'Get Reminder'
                    )}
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