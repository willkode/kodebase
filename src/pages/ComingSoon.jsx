import React, { useState } from "react";
import { motion } from "framer-motion";
import GlitchTransition from "@/components/GlitchTransition";
import CyberGlitchHeadline from "@/components/coming-soon/CyberGlitchHeadline";
import CyberCountdown from "@/components/coming-soon/CyberCountdown";
import { base44 } from "@/api/base44Client";

const BG_IMAGE_URL =
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/a9e2f3b9d_unnamed1.jpg";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || glitching) return;
    setError("");
    setGlitching(true);

    const res = await base44.functions.invoke("comingSoonSubscribe", { email });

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

      <div className="relative min-h-screen flex items-center justify-center p-6" style={{ padding: "100px", paddingTop: "75px" }}>
      <div className="relative w-full max-w-[1190px] mx-auto flex flex-col lg:flex-row rounded-lg overflow-hidden" style={{ minHeight: "calc(100vh - 300px)" }}>
        {/* ── LEFT COLUMN — text content ── */}
        <div className="relative z-10 flex flex-col justify-center w-full lg:w-1/2 px-8 py-16 sm:px-12 md:px-16 lg:px-20 xl:px-24">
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
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/7feb47fe7_kode-base-logo-white.png"
                alt="KodeBase"
                className="h-9 w-auto"
              />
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
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="min-w-0 flex-1 border border-white/10 bg-[#06101b] px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:border-red-500/70 focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={glitching}
                        className="border border-red-500/80 bg-red-600/90 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white transition-colors hover:bg-red-500 disabled:opacity-70"
                      >
                        {glitching ? "Wait" : "Notify Me"}
                      </button>
                    </div>
                    {error && (
                      <p className="mt-3 text-xs text-red-300">{error}</p>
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
          </div>
        </div>

        {/* ── RIGHT COLUMN — image that fades into left ── */}
        <div className="hidden lg:block relative w-1/2">
          {/* Main image */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${BG_IMAGE_URL})`,
              backgroundPosition: "center center",
              backgroundSize: "cover",
              filter: "brightness(0.5) saturate(0.9)",
            }}
          />
          {/* Red chromatic shift */}
          <div
            className="absolute inset-0 opacity-25 mix-blend-screen"
            style={{
              backgroundImage: `url(${BG_IMAGE_URL})`,
              backgroundPosition: "center center",
              backgroundSize: "cover",
              transform: "translateX(5px)",
              filter: "blur(1.5px) brightness(0.5)",
              backgroundColor: "rgba(200, 20, 20, 0.12)",
            }}
          />
          {/* Fade into dark left side */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a] via-[#0a0e1a]/60 to-transparent" />
          {/* Top/bottom vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a]/50 via-transparent to-[#0a0e1a]/50" />
        </div>

        {/* Mobile: show image as background behind text */}
        <div
          className="lg:hidden absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${BG_IMAGE_URL})`,
            backgroundPosition: "70% center",
            backgroundSize: "cover",
            filter: "brightness(0.2) saturate(0.7)",
          }}
        />
      </div>
      </div>
    </div>
  );
}