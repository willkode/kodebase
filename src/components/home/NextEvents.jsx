import React, { useState } from 'react';
import { ChevronRight, MapPin, Clock, Users, ExternalLink, Video, Bell, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    id: 1,
    title: "Live Build: SaaS Dashboard from Scratch",
    date: "Dec 3",
    time: "1:00 PM CST",
    location: "YouTube Live",
    attendees: "Join us live!",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop",
    type: "Live Build"
  },
  {
    id: 2,
    title: "Q&A: Ask Me Anything About Vibe Coding",
    date: "Dec 6",
    time: "2:00 PM CST",
    location: "YouTube Live",
    attendees: "Join us live!",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop",
    type: "Q&A"
  },
  {
    id: 3,
    title: "Live Build: AI-Powered Task Manager",
    date: "Dec 10",
    time: "1:00 PM CST",
    location: "YouTube Live",
    attendees: "Join us live!",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop",
    type: "Live Build"
  },
  {
    id: 4,
    title: "Q&A: Prompt Engineering Deep Dive",
    date: "Dec 13",
    time: "2:00 PM CST",
    location: "YouTube Live",
    attendees: "Join us live!",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop",
    type: "Q&A"
  },
  {
    id: 5,
    title: "Live Build: E-commerce Storefront",
    date: "Dec 17",
    time: "1:00 PM CST",
    location: "YouTube Live",
    attendees: "Join us live!",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop",
    type: "Live Build"
  },
  {
    id: 6,
    title: "Q&A: Building Your First MVP",
    date: "Dec 20",
    time: "2:00 PM CST",
    location: "YouTube Live",
    attendees: "Join us live!",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop",
    type: "Q&A"
  }
];

export default function NextEvents() {
  const [reminderModal, setReminderModal] = useState(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSetReminder = (event) => {
    setReminderModal(event);
    setEmail('');
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setReminderModal(null);
      setSubmitted(false);
    }, 2000);
  };

  return (
    <section className="bg-[#0f1923] py-16 lg:py-24">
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
          <button className="hidden md:flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-medium">
            View Calendar
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Events List */}
        <div className="space-y-4">
          {events.map((event) => (
            <div 
              key={event.id}
              className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-6 p-5 rounded-xl bg-[#1a2332] border border-gray-800/50 hover:border-red-500/30 transition-all cursor-pointer"
            >
              {/* Image */}
              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={event.image}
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
                                        {event.type}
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
                  <span>{event.date} • {event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span>{event.attendees}</span>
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
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bell className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Reminder Set!</h3>
                <p className="text-gray-400">We'll send you an email before the stream starts.</p>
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
                    <span>{reminderModal.date} at {reminderModal.time}</span>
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
                  <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium">
                    Get Reminder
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