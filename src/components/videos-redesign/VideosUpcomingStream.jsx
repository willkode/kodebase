import React from "react";
import { Bell, Radio } from "lucide-react";

export default function VideosUpcomingStream({ event, timeLeft, onSetReminder }) {
  if (!event) return null;

  const cells = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Mins" },
    { value: timeLeft.seconds, label: "Secs" },
  ];

  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#161b22] to-[#0f1318] border border-red-500/30 rounded-2xl p-6 md:p-8">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:justify-between">
            {/* Left — Event info */}
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                  <Radio className="w-5 h-5 text-white" />
                </div>
                <span className="absolute inset-0 rounded-full border-2 border-red-500/50 animate-ping" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-red-400 tracking-widest uppercase mb-1">
                  Upcoming Live Stream
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white leading-tight mb-1">
                  {event.title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {event.type || "Workshop"} · {event.location || "YouTube Live"}
                </p>
              </div>
            </div>

            {/* Center — Countdown */}
            <div className="flex items-center gap-2">
              {cells.map((cell, idx) => (
                <React.Fragment key={cell.label}>
                  <div className="text-center">
                    <div className="bg-black/40 border border-gray-800 rounded-lg px-3 py-2 min-w-[52px]">
                      <span className="text-xl md:text-2xl font-bold font-mono text-white tabular-nums">
                        {String(cell.value).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-500 mt-1.5 block uppercase tracking-wider font-semibold">
                      {cell.label}
                    </span>
                  </div>
                  {idx < cells.length - 1 && (
                    <span className="text-gray-700 font-bold text-lg -mt-5">:</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Right — CTA */}
            <button
              onClick={onSetReminder}
              className="group inline-flex items-center justify-center gap-2 px-6 h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 whitespace-nowrap w-full lg:w-auto"
            >
              <Bell className="w-4 h-4 group-hover:animate-pulse" />
              Set reminder
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}