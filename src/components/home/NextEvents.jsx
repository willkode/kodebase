import React, { useState } from 'react';
import { MapPin, Clock, Users, ExternalLink, Video, Bell, X, Calendar, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';

export default function NextEvents() {
  const [reminderModal, setReminderModal] = useState(null);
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

  const buildCalendarDate = (dateStr, timeStr) => {
    // Parse "2:00 PM CST" style time
    const match = timeStr?.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!match || !dateStr) return null;
    let hours = parseInt(match[1]);
    const minutes = parseInt(match[2]);
    const ampm = match[3].toUpperCase();
    if (ampm === 'PM' && hours !== 12) hours += 12;
    if (ampm === 'AM' && hours === 12) hours = 0;
    // CST is UTC-6
    const utcHours = hours + 6;
    const d = new Date(dateStr + 'T00:00:00Z');
    d.setUTCHours(utcHours, minutes, 0, 0);
    return d;
  };

  const formatICS = (dt) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const getGoogleCalUrl = (event) => {
    const start = buildCalendarDate(event.date, event.time);
    if (!start) return '#';
    const end = new Date(start.getTime() + 90 * 60 * 1000); // 1.5hr
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: event.title,
      dates: `${formatICS(start)}/${formatICS(end)}`,
      details: `Join the live stream on YouTube!\nhttps://www.youtube.com/@kodebaseofficial`,
      location: 'https://www.youtube.com/@kodebaseofficial',
    });
    return `https://calendar.google.com/calendar/render?${params}`;
  };

  const downloadICS = (event) => {
    const start = buildCalendarDate(event.date, event.time);
    if (!start) return;
    const end = new Date(start.getTime() + 90 * 60 * 1000);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `DTSTART:${formatICS(start)}`,
      `DTEND:${formatICS(end)}`,
      `SUMMARY:${event.title}`,
      `DESCRIPTION:Join the live stream on YouTube!\\nhttps://www.youtube.com/@kodebaseofficial`,
      `LOCATION:https://www.youtube.com/@kodebaseofficial`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.title.replace(/[^a-zA-Z0-9]/g, '_')}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.functions.invoke('addStreamReminder', { email });
    setSubmitting(false);
    setSubmitted(true);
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
              Upcoming Streams & Events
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
                <h3 className="font-bold text-white group-hover:text-red-400 transition-colors truncate">
                  {event.title}
                </h3>
              </div>

              {/* Meta info */}
              <div className="flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-8 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span>{formatEventDate(event.date)} • {event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span>{event.location || 'YouTube Live'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span>Join us live!</span>
                </div>
              </div>

              {/* Action */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleSetReminder(event)}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                >
                  <Bell className="w-4 h-4" />
                  <span className="hidden sm:inline">Set Reminder</span>
                </button>
                <button className="hidden md:flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors font-medium">
                  <ExternalLink className="w-4 h-4" />
                </button>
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
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">You're In!</h3>
                <p className="text-gray-400 mb-6">We'll email you before the stream starts.</p>
                
                <div className="border-t border-gray-700 pt-5">
                  <p className="text-sm text-gray-400 mb-3">Add to your calendar</p>
                  <div className="flex gap-3">
                    <a
                      href={getGoogleCalUrl(reminderModal)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-[#0f1923] hover:bg-white/10 border border-gray-700 text-white rounded-lg py-2.5 text-sm font-medium transition-colors"
                    >
                      <Calendar className="w-4 h-4" />
                      Google Calendar
                    </a>
                    <button
                      onClick={() => downloadICS(reminderModal)}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#0f1923] hover:bg-white/10 border border-gray-700 text-white rounded-lg py-2.5 text-sm font-medium transition-colors"
                    >
                      <Calendar className="w-4 h-4" />
                      Apple / Outlook
                    </button>
                  </div>
                </div>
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
                  <Button type="submit" disabled={submitting} className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium">
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Get Reminder'}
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