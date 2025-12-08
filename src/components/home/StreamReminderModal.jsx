import React, { useState } from 'react';
import { X, Play, Bell, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { base44 } from '@/api/base44Client';

export default function StreamReminderModal({ isOpen, onClose, event }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email) {
      setLoading(true);
      try {
        await base44.functions.invoke('addEventReminder', {
          eventId: event?.id || 'default-event',
          eventTitle: event?.title || 'Fundamentals of Vibe Coding',
          eventDate: event?.date ? new Date(event.date + ' ' + event.time).toISOString() : new Date().toISOString(),
          userEmail: email
        });
        setSubmitted(true);
      } catch (error) {
        console.error('Failed to set reminder:', error);
        alert('Failed to set reminder. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="relative bg-[#1a2332] border border-gray-700/50 rounded-2xl max-w-lg w-full p-8 shadow-2xl">
        {/* Close button */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {!submitted ? (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
                <Play className="w-5 h-5 text-white fill-white ml-0.5" />
              </div>
              <div>
                <span className="text-red-400 text-sm font-medium">30-Day Vibe Coding Challenge</span>
                <h3 className="text-xl font-bold text-white">Lesson #1</h3>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Fundamentals of <span className="text-red-500">Vibe Coding</span>
            </h2>

            {/* Theme */}
            <p className="text-gray-400 mb-6">
              <span className="text-gray-300 font-medium">Theme:</span> Start simple. Build with confidence. Understand your tools before you touch any code.
            </p>

            {/* What you'll learn */}
            <div className="bg-[#0f1923] rounded-xl p-5 mb-6 border border-gray-800/50">
              <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                <span className="text-red-500">📍</span> What Is Vibe Coding? (The Mindset)
              </h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">✔</span>
                  Vibe coding means building apps by flow, not by stress
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">✔</span>
                  You don't need to memorize everything — follow your idea
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">✔</span>
                  Balance of creativity, planning, and guided AI help
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">✔</span>
                  Focus on the experience, not the complexity
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-0.5">✔</span>
                  Use platforms that remove 80% of the heavy work
                </li>
              </ul>
            </div>

            {/* Subscribe form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-lg font-bold text-white mb-2 block">Get notified when we go live:</label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#0f1923] border-gray-700 text-white placeholder-gray-500 h-12"
                  required
                />
              </div>
              <Button 
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white h-12 font-semibold disabled:opacity-50"
              >
                <Bell className="w-4 h-4 mr-2" />
                {loading ? 'Setting Reminder...' : 'Set Reminder'}
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">You're on the list!</h3>
            <p className="text-gray-400 mb-6">
              We'll send you reminders the day before, 1 hour before, 5 minutes before, and when the event goes live.
            </p>
            <Button 
              onClick={handleClose}
              className="bg-red-600 hover:bg-red-700 text-white px-8"
            >
              Got it!
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}