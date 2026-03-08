import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlitchTransition from "@/components/GlitchTransition";
import CyberHeroHeader from "@/components/coming-soon/CyberHeroHeader";
import CyberGlitchHeadline from "@/components/coming-soon/CyberGlitchHeadline";
import { base44 } from "@/api/base44Client";

const BG_IMAGE_URL =
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/a9e2f3b9d_unnamed1.jpg";

const navItems = [
  { label: "Home", active: true },
  { label: "About", active: false },
  { label: "Speakers", active: false },
  { label: "Partners", active: false },
  { label: "Contact", active: false },
];

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [error, setError] = useState("");
  const [showSignup, setShowSignup] = useState(false);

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
    <div className="min-h-screen bg-[#060a12] flex items-center justify-center p-4 sm:p-8 md:p-12" style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}>
      <link href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
    <div className="relative w-full max-w-[1200px] aspect-[16/10] overflow-hidden bg-[#0a0e1a] text-white rounded-lg shadow-2xl shadow-black/50">
      <GlitchTransition active={glitching} />

      {/* ── Background image ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${BG_IMAGE_URL})`,
          backgroundPosition: "65% center",
          backgroundSize: "cover",
          filter: "brightness(0.45) saturate(0.9)",
        }}
      />
      {/* Red chromatic shift */}
      <div
        className="absolute inset-0 opacity-30 mix-blend-screen"
        style={{
          backgroundImage: `url(${BG_IMAGE_URL})`,
          backgroundPosition: "65% center",
          backgroundSize: "cover",
          transform: "translateX(6px)",
          filter: "blur(1.5px) brightness(0.5)",
          backgroundColor: "rgba(200, 20, 20, 0.12)",
        }}
      />
      {/* Dark gradient from left to let text breathe */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,14,26,0.88)_0%,rgba(10,14,26,0.55)_35%,rgba(10,14,26,0.08)_60%,rgba(10,14,26,0.2)_100%)]" />
      {/* Subtle top-bottom vignette */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,26,0.5)_0%,transparent_25%,transparent_75%,rgba(10,14,26,0.5)_100%)]" />

      {/* ── Navigation ── */}
      <CyberHeroHeader items={navItems} />

      {/* ── Hero content ── */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="w-full px-6 sm:px-10 md:px-14 lg:px-16 xl:px-20">
          <div className="max-w-2xl pt-24 pb-16 lg:pt-0 lg:pb-0">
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
              className="mt-8 max-w-[340px] text-sm leading-relaxed text-gray-300/90 sm:text-[15px] italic"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
            >
              We're building the next evolution of KodeBase. Be the first to know when it drops.
            </motion.p>

            {/* REGISTER NOW button */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28 }}
            >
              <button
                type="button"
                onClick={() => {
                  setShowSignup(true);
                  setError("");
                }}
                className="group relative px-8 py-3 text-[12px] font-bold uppercase tracking-[0.28em] text-white transition-all hover:text-red-400"
              >
                {/* Corner brackets */}
                <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-red-500" />
                <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-red-500" />
                <span className="absolute left-0 bottom-0 h-3 w-3 border-l-2 border-b-2 border-red-500" />
                <span className="absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-red-500" />
                REGISTER NOW
              </button>
            </motion.div>

            {/* Signup form (appears after clicking REGISTER NOW) */}
            <AnimatePresence mode="wait">
              {(showSignup || submitted || error) && (
                <motion.div
                  key={submitted ? "success" : "signup"}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 max-w-[380px]"
                >
                  {!submitted ? (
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
                          {glitching ? "Wait" : "Notify"}
                        </button>
                      </div>
                      {error && <p className="mt-3 text-xs text-red-300">{error}</p>}
                    </form>
                  ) : (
                    <div className="border border-emerald-400/35 bg-emerald-500/10 px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
                        Access granted — you're on the list.
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}