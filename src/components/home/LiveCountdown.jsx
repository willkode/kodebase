import React, { useState, useEffect, useCallback } from 'react';
import { Play } from "lucide-react";
import StreamReminderModal from './StreamReminderModal';

export default function LiveCountdown() {
  const [showReminderModal, setShowReminderModal] = useState(false);
  
  // Find next Thursday at 1:00 PM CST (UTC-6)
  const getNextThursday = () => {
    const now = new Date();
    const day = now.getUTCDay();
    const daysUntilThursday = (4 - day + 7) % 7 || 7; // Thursday is 4, if today is Thursday, get next week
    const nextThursday = new Date(now);
    nextThursday.setUTCDate(now.getUTCDate() + daysUntilThursday);
    nextThursday.setUTCHours(19, 0, 0, 0); // 1 PM CST = 7 PM UTC
    
    // If it's Thursday but past 1 PM CST, get next Thursday
    if (daysUntilThursday === 0 && now >= nextThursday) {
      nextThursday.setUTCDate(nextThursday.getUTCDate() + 7);
    }
    return nextThursday;
  };
  
  const targetDate = getNextThursday();

  const calculateTimeLeft = () => {
    const now = new Date();
    const difference = targetDate - now;
    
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

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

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
              <h3 className="text-xl lg:text-2xl font-bold text-white">Fundamentals of Vibe Coding</h3>
                              <p className="text-gray-400 text-sm">Lesson #1 — 30-Day Vibe Coding Challenge</p>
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