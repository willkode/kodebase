import React, { useState, useEffect } from 'react';
import { Play } from "lucide-react";
import StreamReminderModal from './StreamReminderModal';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function LiveCountdown() {
  const [showReminderModal, setShowReminderModal] = useState(false);

  const { data: nextEvent } = useQuery({
    queryKey: ['nextUpcomingEvent'],
    queryFn: async () => {
      const today = new Date().toISOString().split('T')[0];
      const events = await base44.entities.Event.filter({ 
        status: 'upcoming',
        date: { $gte: today }
      }, 'date', 10);
      // Sort by date and return the soonest one
      if (events.length === 0) return null;
      events.sort((a, b) => new Date(a.date) - new Date(b.date));
      return events[0];
    },
    staleTime: 5 * 60 * 1000
  });

  // Parse event date and time to create target date
  const getTargetDate = () => {
    if (!nextEvent?.date || !nextEvent?.time) return null;
    
    const dateStr = nextEvent.date; // e.g., "2025-12-19"
    const timeStr = nextEvent.time; // e.g., "1:00 PM CST"
    
    // Parse time
    const timeMatch = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!timeMatch) {
      // Default to noon if time parsing fails
      return new Date(dateStr + 'T12:00:00-06:00');
    }
    
    let hours = parseInt(timeMatch[1]);
    const minutes = parseInt(timeMatch[2]);
    const isPM = timeMatch[3].toUpperCase() === 'PM';
    
    if (isPM && hours !== 12) hours += 12;
    if (!isPM && hours === 12) hours = 0;
    
    // Format hours and minutes with leading zeros
    const hoursStr = String(hours).padStart(2, '0');
    const minsStr = String(minutes).padStart(2, '0');
    
    // Create date string with CST timezone offset (-06:00)
    const isoString = `${dateStr}T${hoursStr}:${minsStr}:00-06:00`;
    return new Date(isoString);
  };

  const [targetDate, setTargetDate] = useState(null);
  
  useEffect(() => {
    if (nextEvent) {
      setTargetDate(getTargetDate());
    }
  }, [nextEvent]);

  const calculateTimeLeft = (target) => {
    if (!target) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    
    const now = new Date();
    const difference = target - now;
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  useEffect(() => {
    if (!targetDate) return;
    
    setTimeLeft(calculateTimeLeft(targetDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeBox = ({ value, label }) => (
    <div className="text-center">
      <div className="bg-[#1a2332] border border-gray-700/50 rounded-lg px-2 sm:px-4 py-2 sm:py-3 min-w-[50px] sm:min-w-[70px]">
        <span className="text-xl sm:text-2xl lg:text-3xl font-bold font-mono text-white">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-[10px] sm:text-xs text-gray-500 mt-1 sm:mt-2 block uppercase tracking-wider">{label}</span>
    </div>
  );

  // Hide section if no upcoming event
  if (!nextEvent) {
    return null;
  }

  return (
    <section className="bg-[#0f1923] py-8">
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-r from-[#1a2332] to-[#1f2940] rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 border border-gray-800/50">
          {/* Left side */}
          <div className="flex items-center gap-3 sm:gap-4 w-full">
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
                <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white ml-1" />
              </div>
              
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-red-400 text-xs sm:text-sm font-medium">Upcoming Stream</span>
              </div>
              <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-white line-clamp-2">
                {nextEvent?.title || 'No upcoming streams'}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm">
                {nextEvent?.type || 'Live Build'} • {nextEvent?.location || 'YouTube Live'}
              </p>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-2 sm:gap-3">
            <TimeBox value={timeLeft.days} label="Days" />
            <span className="text-xl sm:text-2xl text-gray-600 font-bold mt-[-20px]">:</span>
            <TimeBox value={timeLeft.hours} label="Hours" />
            <span className="text-xl sm:text-2xl text-gray-600 font-bold mt-[-20px]">:</span>
            <TimeBox value={timeLeft.minutes} label="Mins" />
            <span className="text-xl sm:text-2xl text-gray-600 font-bold mt-[-20px]">:</span>
            <TimeBox value={timeLeft.seconds} label="Secs" />
          </div>

          {/* Notify button */}
                      <button 
                        onClick={() => setShowReminderModal(true)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-sm sm:text-base font-semibold transition-all hover:shadow-lg hover:shadow-red-500/25 whitespace-nowrap w-full sm:w-auto"
                      >
                        🔔 Set Reminder
                      </button>
                    </div>
                  </div>

                  <StreamReminderModal 
                    isOpen={showReminderModal} 
                    onClose={() => setShowReminderModal(false)} 
                  />
                </section>
              );
            }