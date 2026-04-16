import React from 'react';
import { Calendar } from 'lucide-react';
import SEO from '@/components/SEO';

export default function Events() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      <SEO
        title="Events — KodeBase"
        description="Upcoming events, workshops, and live sessions from KodeBase."
      />

      {/* Hero */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <Calendar className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">Events</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Events</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Workshops, live sessions, and community events from KodeBase.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}