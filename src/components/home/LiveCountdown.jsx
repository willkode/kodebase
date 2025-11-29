import React, { useState, useEffect, useRef } from 'react';
import { Play } from "lucide-react";
import StreamReminderModal from './StreamReminderModal';

export default function LiveCountdown() {
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 23,
    hours: 14,
    minutes: 59,
    seconds: 25
  });
  const [flash, setFlash] = useState({
    days: false,
    hours: false,
    minutes: false,
    seconds: false
  });
  const prevTimeRef = useRef(timeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        const newFlash = { days: false, hours: false, minutes: false, seconds: true };
        
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
          newFlash.minutes = true;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
          newFlash.hours = true;
        }
        if (hours < 0) {
          hours = 23;
          days--;
          newFlash.days = true;
        }
        if (days < 0) {
          days = 0;
          hours = 0;
          minutes = 0;
          seconds = 0;
        }
        
        setFlash(newFlash);
        setTimeout(() => setFlash({ days: false, hours: false, minutes: false, seconds: false }), 300);
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBox = ({ value, label, isFlashing }) => (
    <div className="text-center">
      <div className="bg-[#1a2332] border border-gray-700/50 rounded-lg px-4 py-3 min-w-[70px]">
        <span className={`text-2xl lg:text-3xl font-bold font-mono transition-colors duration-150 ${isFlashing ? 'text-red-500' : 'text-white'}`}>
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
            <TimeBox value={timeLeft.days} label="Days" isFlashing={flash.days} />
            <span className="text-2xl text-gray-600 font-bold mt-[-20px]">:</span>
            <TimeBox value={timeLeft.hours} label="Hours" isFlashing={flash.hours} />
            <span className="text-2xl text-gray-600 font-bold mt-[-20px]">:</span>
            <TimeBox value={timeLeft.minutes} label="Mins" isFlashing={flash.minutes} />
            <span className="text-2xl text-gray-600 font-bold mt-[-20px]">:</span>
            <TimeBox value={timeLeft.seconds} label="Secs" isFlashing={flash.seconds} />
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