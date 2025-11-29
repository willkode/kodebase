import React from 'react';
import { ChevronRight, MapPin, Clock, Users, ExternalLink, Video } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Live Build: E-commerce Dashboard",
    date: "Dec 20",
    time: "7:00 PM EST",
    location: "YouTube Live",
    attendees: "2.1K interested",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop",
    type: "Live Stream"
  },
  {
    id: 2,
    title: "Weekly Q&A: Ask Will Anything",
    date: "Dec 22",
    time: "8:00 PM EST",
    location: "Discord",
    attendees: "890 members",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=100&h=100&fit=crop",
    type: "Q&A"
  },
  {
    id: 3,
    title: "Vibe Coding Workshop: APIs",
    date: "Dec 28",
    time: "3:00 PM EST",
    location: "Zoom",
    attendees: "500 spots",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop",
    type: "Workshop"
  },
  {
    id: 4,
    title: "New Year Coding Marathon",
    date: "Jan 1",
    time: "12:00 PM EST",
    location: "YouTube Live",
    attendees: "5K+ expected",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=100&h=100&fit=crop",
    type: "Marathon"
  }
];

export default function NextEvents() {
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
                  <span className="text-xs font-semibold text-red-400 bg-red-400/10 px-2 py-0.5 rounded flex items-center gap-1">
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
              <button className="hidden md:flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors font-medium">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}