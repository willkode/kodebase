import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function CyberHeroHeader({ items }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30 px-6 py-6 sm:px-10 md:px-14 lg:px-16 lg:py-8">
      <div className="flex items-center justify-between gap-6">
        <div className="text-[11px] font-bold uppercase tracking-[0.42em] text-white sm:text-xs">
          ANONYM<span className="text-red-500">OUS</span>
        </div>

        <nav className="hidden items-center gap-7 md:flex">
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`relative text-[11px] uppercase tracking-[0.2em] transition-colors ${
                item.active ? "text-red-400" : "text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
              {item.active && <span className="absolute -bottom-1 left-0 h-px w-full bg-red-500" />}
            </button>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center border border-white/10 bg-black/30 text-white md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="mt-4 border border-white/10 bg-[#08111d]/95 p-3 shadow-2xl md:hidden">
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`text-left text-[11px] uppercase tracking-[0.24em] ${item.active ? "text-red-400" : "text-gray-300"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}