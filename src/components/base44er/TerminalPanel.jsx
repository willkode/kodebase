import React from "react";
import { cn } from "@/lib/utils";

export default function TerminalPanel({ title, prompt, children, className }) {
  return (
    <div className={cn("rounded-2xl border border-[#1f3a2e] bg-[#07110c] shadow-[0_0_0_1px_rgba(16,185,129,0.06),0_0_40px_rgba(16,185,129,0.08)]", className)}>
      <div className="flex items-center justify-between border-b border-[#173224] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        </div>
        {title && <span className="text-xs uppercase tracking-[0.3em] text-[#7ee787]">{title}</span>}
      </div>
      <div className="p-5 md:p-6">
        {prompt && (
          <div className="mb-4 font-mono text-sm text-[#7ee787]">
            <span className="text-[#39d353]">$</span> {prompt}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}