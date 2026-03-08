import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function CyberHeroHeader({ items }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30 px-6 py-5 sm:px-10 md:px-14 lg:px-16 lg:py-7">
      <div className="flex items-center justify-between">
        {/* Logo — left */}
        <div className="flex items-center gap-3">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png"
            alt="KodeBase"
            className="h-8 w-auto"
          />
          <span className="text-[11px] font-bold uppercase tracking-[0.42em] sm:text-xs">
            <span className="text-white">KODE</span><span className="text-red-500">BASE</span>
          </span>
        </div>

        {/* Nav — center (desktop) */}
        <nav className="hidden items-center gap-8 md:flex">
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`relative text-[11px] uppercase tracking-[0.18em] transition-colors ${
                item.active
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute -bottom-1 left-0 h-[1px] w-full bg-white" />
              )}
            </button>
          ))}
        </nav>

        {/* Spacer to keep nav centred on desktop */}
        <div className="hidden w-[100px] md:block" />

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center border border-white/10 bg-black/30 text-white md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mt-4 border border-white/10 bg-[#08111d]/95 p-3 shadow-2xl md:hidden">
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`text-left text-[11px] uppercase tracking-[0.24em] ${
                  item.active ? "text-white" : "text-gray-300"
                }`}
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