import React from "react";
import { cn } from "@/lib/utils";

export default function TerminalPanel({ title, prompt, children, className }) {
  return (
    <div className={cn("overflow-hidden rounded-[22px] border border-[#172231] bg-[#0b1420] shadow-[0_20px_60px_rgba(0,0,0,0.35)]", className)}>
      <div className="flex items-center justify-between border-b border-[#13202d] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        </div>
        {title ? <span className="text-xs font-semibold text-[#8a95a5]">{title}</span> : <span />}
        <div className="w-[52px]" />
      </div>
      <div className="p-5 md:p-6">
        {prompt && (
          <div className="mb-4 font-mono text-sm text-[#8fe04e]">
            <span className="text-[#4aa8ff]">~</span>
            <span className="mx-2 text-[#8fe04e]">&gt;</span>
            <span className="text-[#d8d2c3]">{prompt}</span>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}