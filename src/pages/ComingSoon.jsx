import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import GlitchTransition from "@/components/GlitchTransition";
import CyberGlitchHeadline from "@/components/coming-soon/CyberGlitchHeadline";
import CyberCountdown from "@/components/coming-soon/CyberCountdown";
import AboutSection from "@/components/coming-soon/AboutSection";
import { base44 } from "@/api/base44Client";

const BG_IMAGE_URL =
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/a9e2f3b9d_unnamed1.jpg";

export default function ComingSoon() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [error, setError] = useState("");
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    navigate("/");
  }, [navigate]);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mql.matches);
    const handler = (e) => setIsDesktop(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || glitching) return;
    setError("");
    setGlitching(true);

    const res = await base44.functions.invoke("comingSoonSubscribe", { email, website: honeypot });

    if (res.data?.success) {
      setTimeout(() => {
        setSubmitted(true);
        setTimeout(() => setGlitching(false), 300);
      }, 600);
    } else {
      setGlitching(false);
      setError(res.data?.error || "Something went wrong. Try again.");
    }
  };

  return (
    <div
      className="min-h-screen bg-[#0a0e1a] text-white"
      style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@300;400;500;600;700;800;900&display=swap"
        rel="stylesheet"
      />
      <GlitchTransition active={glitching} />

      <div className="relative min-h-screen flex items-center justify-center px-4 py-10 sm:px-8 sm:py-14 md:px-12 lg:px-16 lg:py-16 xl:px-[100px] xl:pt-[75px]">
      <div className="relative w-full max-w-[1190px] mx-auto flex flex-col lg:flex-row rounded-lg lg:min-h-[calc(100vh-300px)]">
        {/* ── LEFT COLUMN — text content ── */}
        <div className="relative z-10 flex flex-col justify-center w-full lg:w-1/2 px-5 py-10 sm:px-8 sm:py-14 md:px-12 lg:px-16 xl:px-24">
          {/* Solid dark background for left column */}
          <div className="absolute inset-0 bg-[#0a0e1a] z-0" />

          <div className="relative z-10">
            {/* Logo */}
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png"
                  alt="KodeBase"
                  className="h-9 w-auto"
                />
                <span className="text-2xl font-black uppercase tracking-wide">
                  <span className="text-white">Kode</span><span className="text-red-500">Base</span>
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.08 }}
            >
              <CyberGlitchHeadline lines={["COMING"]} redLine="SOON" />
            </motion.div>

            {/* Sub-copy */}
            <motion.p
              className="mt-6 max-w-[360px] text-sm leading-relaxed text-gray-300/90 sm:text-[15px] italic"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
            >
              We're building the next evolution of KodeBase. Be the first to
              know when it drops.
            </motion.p>

            {/* ETA Countdown */}
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.35em] text-red-400/80 font-bold mb-3">
                Launching March 12, 2026
              </p>
              <CyberCountdown />
            </motion.div>

            {/* Newsletter CTA */}
            <motion.div
              className="mt-10 max-w-[420px]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              {!submitted ? (
                <div>
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-gray-400 mb-3">
                    Get notified at launch
                  </p>
                  <form
                    onSubmit={handleSubmit}
                    className="border border-white/10 bg-black/40 p-2 backdrop-blur-sm"
                  >
                    {/* Honeypot field - hidden from real users, bots fill it */}
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        aria-label="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="min-w-0 flex-1 border border-white/10 bg-[#06101b] px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:border-red-500/70 focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={glitching}
                        aria-label={glitching ? "Submitting your email" : "Subscribe for launch notification"}
                        className="border border-red-500/80 bg-red-600/90 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white transition-colors hover:bg-red-500 disabled:opacity-70 min-h-[44px]"
                      >
                        {glitching ? "Wait" : "Notify Me"}
                      </button>
                    </div>
                    {error && (
                      <p className="mt-3 text-xs text-red-300" role="alert">{error}</p>
                    )}
                  </form>
                </div>
              ) : (
                <div className="border border-emerald-400/35 bg-emerald-500/10 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
                    Access granted — you're on the list.
                  </p>
                </div>
              )}
            </motion.div>

            {/* Social Icons (visible on all screens) */}
            <motion.div
              className="mt-8 flex items-center gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42 }}
            >
              <a href="https://www.tiktok.com/@kodebase" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-gray-400 hover:text-red-400 transition-colors p-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </a>
              <a href="https://www.youtube.com/@kodebaseofficial" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-gray-400 hover:text-red-500 transition-colors p-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://x.com/iamwillkode" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="text-gray-400 hover:text-white transition-colors p-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://discord.com/invite/cwEv93EwBA" target="_blank" rel="noopener noreferrer" aria-label="Discord" className="text-gray-400 hover:text-[#5865F2] transition-colors p-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/></svg>
              </a>
            </motion.div>
          </div>
        </div>

        {/* ── RIGHT COLUMN — video (conditionally rendered to prevent mobile download) ── */}
        {isDesktop && (
          <div className="relative w-1/2 overflow-hidden bg-[#0a0e1a]">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-[-2px] w-[calc(100%+4px)] h-[calc(100%+4px)] object-cover"
              style={{ filter: "brightness(0.5) saturate(0.9)" }}
              src="https://prod-ao-ext.cdn.opus.pro/motion-graphics/copy-motion/69adc47b0afea7b7ebbc3f91/videos/video_e5da8127-0e5a-4f2d-93a6-e5b633ca1fcb.mp4"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a] via-[#0a0e1a]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a]/50 via-transparent to-[#0a0e1a]/50" />
          </div>
        )}

        {/* Mobile: dimmed background image */}
        {!isDesktop && (
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${BG_IMAGE_URL})`,
              backgroundPosition: "70% center",
              backgroundSize: "cover",
              filter: "brightness(0.15) saturate(0.7)",
            }}
          />
        )}
      </div>
      </div>

      {/* About Section */}
      <AboutSection />
    </div>
  );
}