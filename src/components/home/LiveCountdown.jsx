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
      const events = await base44.entities.Event.filter({ status: 'upcoming' }, 'date', 1);
      return events[0] || null;
    },
    staleTime: 5 * 60 * 1000
  });

  // Parse event date and time to create target date
  const getTargetDate = () => {
    if (!nextEvent?.date || !nextEvent?.time) return null;
    
    const dateStr = nextEvent.date;
    const timeStr = nextEvent.time; // e.g., "1:00 PM CST"
    
    // Parse time
    const timeMatch = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!timeMatch) return new Date(dateStr + 'T12:00:00');
    
    let hours = parseInt(timeMatch[1]);
    const minutes = parseInt(timeMatch[2]);
    const isPM = timeMatch[3].toUpperCase() === 'PM';
    
    if (isPM && hours !== 12) hours += 12;
    if (!isPM && hours === 12) hours = 0;
    
    // CST is UTC-6
    const targetDate = new Date(dateStr + 'T00:00:00');
    targetDate.setHours(hours + 6, minutes, 0, 0); // Adjust for CST to local
    return targetDate;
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
      <div className="bg-[#1a2332] border border-gray-700/50 rounded-lg px-4 py-3 min-w-[70px]">
        <span className="text-2xl lg:text-3xl font-bold font-mono text-white">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs text-gray-500 mt-2 block uppercase tracking-wider">{label}</span>
    </div>
  );

  return (
    <section className="bg-[#0f1923] py-8">
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-r from-[#1a2332] to-[#1f2940] rounded-2xl p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 border border-gray-800/50">
          {/* Left side */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </div>
              
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-red-400 text-sm font-medium">Upcoming Stream</span>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white">
                {nextEvent?.title || 'No upcoming streams'}
              </h3>
              <p className="text-gray-400 text-sm">
                {nextEvent?.type || 'Live Build'} • {nextEvent?.location || 'YouTube Live'}
              </p>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-3">
            <TimeBox value={timeLeft.days} label="Days" />
            <span className="text-2xl text-gray-600 font-bold mt-[-20px]">:</span>
            <TimeBox value={timeLeft.hours} label="Hours" />
            <span className="text-2xl text-gray-600 font-bold mt-[-20px]">:</span>
            <TimeBox value={timeLeft.minutes} label="Mins" />
            <span className="text-2xl text-gray-600 font-bold mt-[-20px]">:</span>
            <TimeBox value={timeLeft.seconds} label="Secs" />
          </div>

          {/* Notify button */}
                      <button 
                        onClick={() => setShowReminderModal(true)}
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all hover:shadow-lg hover:shadow-red-500/25 whitespace-nowrap"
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