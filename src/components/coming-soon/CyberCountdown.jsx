import React, { useState, useEffect, useRef } from "react";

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
  const [glitch, setGlitch] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (prevValue.current !== value) {
      prevValue.current = value;
      setGlitch(true);
      const t = setTimeout(() => setGlitch(false), 300);
      return () => clearTimeout(t);
    }
  }, [value]);

  const display = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center">
      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center bg-black/40 border border-white/10 backdrop-blur-sm relative overflow-hidden">
        <span
          className={`text-xl sm:text-2xl font-black tabular-nums transition-colors duration-150 ${glitch ? "text-red-500" : "text-white"}`}
          style={{
            fontFamily: '"Saira Semi Condensed", sans-serif',
            textShadow: glitch ? "2px 0 #ff0000, -2px 0 #00ffff, 0 0 8px rgba(255,0,0,0.6)" : "none",
          }}
        >
          {display}
        </span>
        {glitch && (
          <>
            <span
              className="absolute text-xl sm:text-2xl font-black tabular-nums text-red-500/40 pointer-events-none"
              style={{
                fontFamily: '"Saira Semi Condensed", sans-serif',
                transform: "translate(3px, -1px)",
                clipPath: "inset(0 0 60% 0)",
              }}
            >
              {display}
            </span>
            <span
              className="absolute text-xl sm:text-2xl font-black tabular-nums text-cyan-400/30 pointer-events-none"
              style={{
                fontFamily: '"Saira Semi Condensed", sans-serif',
                transform: "translate(-2px, 1px)",
                clipPath: "inset(50% 0 0 0)",
              }}
            >
              {display}
            </span>
          </>
        )}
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
    <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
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