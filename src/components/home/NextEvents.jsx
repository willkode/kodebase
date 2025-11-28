import React from 'react';
import { ChevronRight, MapPin, Clock, Users, ExternalLink } from "lucide-react";

const events = [
  {
    id: 1,
    title: "DreamHack Atlanta 2024",
    date: "Dec 20",
    time: "10:00 AM EST",
    location: "Atlanta, GA",
    attendees: "5.2K",
    image: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=100&h=100&fit=crop",
    type: "Convention"
  },
  {
    id: 2,
    title: "Weekly Gaming Meetup",
    date: "Dec 22",
    time: "7:00 PM EST",
    location: "Online",
    attendees: "1.8K",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop",
    type: "Meetup"
  },
  {
    id: 3,
    title: "Retro Games Tournament",
    date: "Dec 25",
    time: "2:00 PM EST",
    location: "Los Angeles, CA",
    attendees: "3.1K",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=100&h=100&fit=crop",
    type: "Tournament"
  },
  {
    id: 4,
    title: "Charity Stream Marathon",
    date: "Dec 31",
    time: "12:00 PM EST",
    location: "Online",
    attendees: "10K+",
    image: "https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=100&h=100&fit=crop",
    type: "Stream"
  }
];

export default function NextEvents() {
  return (
    <section className="bg-[#0f1923] py-16 lg:py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-amber-400"></span>
              UPCOMING
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Next Events
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors font-medium">
            View Calendar
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Events List */}
        <div className="space-y-4">
          {events.map((event, index) => (
            <div 
              key={event.id}
              className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-6 p-5 rounded-xl bg-[#1a2332] border border-gray-800/50 hover:border-amber-500/30 transition-all cursor-pointer"
            >
              {/* Image */}
              <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/30 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                    {event.type}
                  </span>
                </div>
                <h3 className="font-bold text-white group-hover:text-amber-400 transition-colors truncate">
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
              <button className="hidden md:flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors font-medium">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}