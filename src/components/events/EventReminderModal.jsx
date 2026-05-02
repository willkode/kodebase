import React, { useState } from 'react';
import { X, Bell, CheckCircle, Clock, MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';

export default function EventReminderModal({ event, onClose }) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!event) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await base44.functions.invoke('streamReminder', {
        email,
        event: {
          id: event.id,
          title: event.title,
          date: event.date,
          time: event.time,
          type: event.type,
          location: event.location,
        },
      });
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-[#1a2332] to-[#0f141c] rounded-2xl border border-gray-800 max-w-md w-full p-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Reminder Set!</h3>
            <p className="text-gray-400 text-sm">
              Check your inbox — we sent a calendar invite you can add to your calendar.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0 border border-red-500/30">
                <Bell className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Set Reminder</h3>
                <p className="text-sm text-gray-400 line-clamp-1">{event.title}</p>
              </div>
            </div>

            <div className="bg-[#0f1923] rounded-lg p-4 mb-5 space-y-2 border border-white/5">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Clock className="w-4 h-4 text-red-400" />
                <span>{event.date} at {event.time}</span>
              </div>
              {event.location && (
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <MapPin className="w-4 h-4 text-red-400" />
                  <span>{event.location}</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit}>
              <label className="block text-sm text-gray-400 mb-2">Your Email</label>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-[#0f1923] border-gray-700 text-white placeholder-gray-500 mb-4"
              />
              {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-lg font-bold uppercase tracking-wider disabled:opacity-50 shadow-lg shadow-red-600/30"
              >
                {submitting ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Sending...</>
                ) : (
                  'Get Calendar Invite'
                )}
              </Button>
              <p className="text-xs text-gray-500 mt-3 text-center">
                We'll email you a calendar invite for this event.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}