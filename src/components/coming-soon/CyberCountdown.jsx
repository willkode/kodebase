import React, { useState, useEffect } from "react";

const LAUNCH_DATE = new Date("2026-03-12T00:00:00-05:00");

function getTimeLeft() {
  const diff = LAUNCH_DATE - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Unit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-black/40 border border-white/10 backdrop-blur-sm">
        <span
          className="text-xl sm:text-2xl font-black text-white tabular-nums"
          style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
        >
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-1.5 text-[8px] sm:text-[9px] uppercase tracking-[0.3em] text-gray-500 font-semibold">
        {label}
      </span>
    </div>
  );
}

export default function CyberCountdown() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <Unit value={time.days} label="Days" />
      <span className="text-red-500/60 text-lg font-bold mt-[-18px]">:</span>
      <Unit value={time.hours} label="Hrs" />
      <span className="text-red-500/60 text-lg font-bold mt-[-18px]">:</span>
      <Unit value={time.minutes} label="Min" />
      <span className="text-red-500/60 text-lg font-bold mt-[-18px]">:</span>
      <Unit value={time.seconds} label="Sec" />
    </div>
  );
}