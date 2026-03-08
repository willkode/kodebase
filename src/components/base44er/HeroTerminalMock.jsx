import React from "react";

export default function HeroTerminalMock() {
  return (
    <div className="overflow-hidden rounded-[22px] border border-[#172231] bg-[#0b1420] shadow-[0_25px_80px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between border-b border-[#13202d] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="text-xs font-semibold text-[#8a95a5]">base44_er</span>
        <div className="w-[52px]" />
      </div>

      <div className="flex min-h-[360px] items-center px-8 py-10 md:px-12">
        <div className="font-mono text-[clamp(2rem,4.8vw,3.8rem)] leading-tight tracking-[-0.03em] text-[#f3efe3]">
          <span className="mr-3 text-[#4aa8ff]">~</span>
          <span className="mr-3 text-[#8fe04e]">&gt;</span>
          <span>cd </span>
          <span className="text-white">base44_er</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 border-t border-[#13202d] bg-[#0a111a] px-4 py-3 text-[11px] font-medium text-[#93a0b3]">
        <div className="truncate"><span className="text-[#ff8b8b]">◧</span> 33GB</div>
        <div className="truncate"><span className="text-[#8bd5ca]">◉</span> 17%</div>
        <div className="truncate"><span className="text-[#d7aefb]">▱</span> 1.0 kB↓</div>
        <div className="truncate text-right"><span className="text-[#f38ba8]">▰</span> 1.0 kB↑</div>
      </div>
    </div>
  );
}