import React, { useState, useEffect } from 'react';
import { X, GraduationCap, ArrowRight } from 'lucide-react';

const STORAGE_KEY = 'kb_prompted_banner_dismissed';
const BANNER_HEIGHT = 40; // px

export default function PromptedAcademyBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (localStorage.getItem(STORAGE_KEY)) {
        setVisible(false);
        document.documentElement.style.setProperty('--prompted-banner-h', '0px');
        return;
      }
    } catch (e) {
      // ignore
    }
    setVisible(true);
    document.documentElement.style.setProperty('--prompted-banner-h', `${BANNER_HEIGHT}px`);
  }, []);

  const handleDismiss = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch (err) {
      // ignore
    }
    document.documentElement.style.setProperty('--prompted-banner-h', '0px');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-center px-4 border-b border-[#e8dfd1]"
      style={{
        height: `${BANNER_HEIGHT}px`,
        backgroundColor: '#f5efe6',
      }}
    >
      <a
        href="https://promptedacademy.com"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-[13px] sm:text-sm font-medium text-[#1a1410] hover:text-black transition-colors"
      >
        <GraduationCap className="w-4 h-4 shrink-0 text-[#1a1410]" strokeWidth={2.5} />
        <span className="hidden sm:inline">
          Level up your prompting skills at <span className="font-bold text-[#c97a35] underline underline-offset-2 decoration-[#c97a35]">Prompted Academy</span>
        </span>
        <span className="sm:hidden font-bold text-[#c97a35] underline underline-offset-2 decoration-[#c97a35]">
          Visit Prompted Academy
        </span>
        <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#c97a35]" />
      </a>

      <button
        onClick={handleDismiss}
        aria-label="Dismiss banner"
        className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[#1a1410] hover:bg-black/10 transition-colors"
      >
        <X className="w-3.5 h-3.5" strokeWidth={2.5} />
      </button>
    </div>
  );
}