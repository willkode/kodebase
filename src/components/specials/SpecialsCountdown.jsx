import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";

// Offer ends May 15, 2026 at 11:59 PM CST (CST = UTC-6, no DST)
// 23:59 CST on 5/15 == 05:59 UTC on 5/16
const OFFER_END_UTC = new Date("2026-05-16T05:59:00Z").getTime();

function getRemaining() {
  const diff = OFFER_END_UTC - Date.now();
  if (diff <= 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function Cell({ value, label }) {
  return (
    <div className="flex flex-col items-center min-w-[52px] sm:min-w-[64px]">
      <div className="w-full px-2 py-2 sm:py-2.5 rounded-lg bg-white/5 border border-white/10 text-center">
        <span className="text-xl sm:text-2xl font-bold text-white tabular-nums leading-none">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-gray-400">
        {label}
      </span>
    </div>
  );
}

/**
 * variant="bar"    — slim sticky top bar (default)
 * variant="block"  — large block for final CTA section
 */
export default function SpecialsCountdown({ variant = "bar" }) {
  const [remaining, setRemaining] = useState(getRemaining());

  useEffect(() => {
    const t = setInterval(() => setRemaining(getRemaining()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!remaining) return null;

  if (variant === "block") {
    return (
      <div className="inline-flex flex-col items-center gap-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
          <Clock className="w-3.5 h-3.5" />
          Offer ends May 15, 2026 · 11:59 PM CST
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Cell value={remaining.days} label="Days" />
          <Cell value={remaining.hours} label="Hours" />
          <Cell value={remaining.minutes} label="Minutes" />
          <Cell value={remaining.seconds} label="Seconds" />
        </div>
      </div>
    );
  }

  // Sticky bar variant
  return (
    <div className="sticky top-20 z-40 bg-[#0a0e17]/95 backdrop-blur-md border-b border-red-500/20">
      <div className="container mx-auto px-4 sm:px-6 py-2.5">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
          <div className="flex items-center gap-2 text-red-400">
            <Clock className="w-4 h-4 shrink-0" />
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap">
              Offer ends in
            </span>
          </div>
          <div className="flex items-center gap-2 tabular-nums">
            <span className="text-white text-sm sm:text-base font-bold">
              <span className="text-white">{remaining.days}</span>
              <span className="text-gray-500 font-semibold">d</span>
              <span className="ml-2 text-white">{String(remaining.hours).padStart(2, "0")}</span>
              <span className="text-gray-500 font-semibold">h</span>
              <span className="ml-2 text-white">{String(remaining.minutes).padStart(2, "0")}</span>
              <span className="text-gray-500 font-semibold">m</span>
              <span className="ml-2 text-white">{String(remaining.seconds).padStart(2, "0")}</span>
              <span className="text-gray-500 font-semibold">s</span>
            </span>
          </div>
          <span className="hidden sm:inline text-xs text-gray-500">·  May 15, 2026 · 11:59 PM CST</span>
        </div>
      </div>
    </div>
  );
}