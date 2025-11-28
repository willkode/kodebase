import React, { useState, useEffect } from 'react';
import { Play } from "lucide-react";

export default function LiveCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 23,
    hours: 14,
    minutes: 59,
    seconds: 25
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          days--;
        }
        if (days < 0) {
          days = 0;
          hours = 0;
          minutes = 0;
          seconds = 0;
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBox = ({ value, label }) => (
    <div className="text-center">
      <div className="bg-[#1a2332] border border-gray-700/50 rounded-lg px-4 py-3 min-w-[70px]">
        <span className="text-2xl lg:text-3xl font-bold text-white font-mono">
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
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </div>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#1a2332] animate-pulse"></span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-purple-400 text-sm font-medium">💻 Upcoming Stream</span>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white">Vibe Coding: Build a SaaS App</h3>
              <p className="text-gray-400 text-sm">Live coding session with AI tools</p>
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
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all hover:shadow-lg hover:shadow-purple-500/25 whitespace-nowrap">
            🔔 Set Reminder
          </button>
        </div>
      </div>
    </section>
  );
}