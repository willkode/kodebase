import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ComingSoonBackground from "@/components/ComingSoonBackground";
import GlitchTransition from "@/components/GlitchTransition";
import GlitchDigit from "@/components/GlitchDigit";
import { base44 } from "@/api/base44Client";

const TARGET_DATE = new Date("2026-03-12T00:00:00");

function useCountdown(target) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calc = () => {
      const diff = target - new Date();
      if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [target]);

  return timeLeft;
}

function Pad(n) {
  return String(n ?? 0).padStart(2, "0");
}

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [error, setError] = useState("");
  const { days, hours, minutes, seconds } = useCountdown(TARGET_DATE);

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
    <div className="fixed inset-0 bg-[#060810] overflow-hidden">
      {/* Glitch transition overlay */}
      <GlitchTransition active={glitching} />

      {/* Full-screen background — hooded figure + data rain */}
      <ComingSoonBackground className="fixed inset-0" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 1 }} />

      {/* Light overlay for text readability */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: "rgba(0,0,0,0.2)", zIndex: 2 }}
      />

      {/* Content */}
      <div
        className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center"
        style={{ zIndex: 3 }}
      >
        {/* Main Title */}
        <motion.h1
          className="font-black text-white uppercase leading-none tracking-widest mb-2"
          style={{
            fontSize: "clamp(2rem, 6vw, 5.5rem)",
            textShadow: "0 0 30px rgba(255,255,255,0.3)",
          }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          THE CODE BASE PROJECT
        </motion.h1>

        {/* Red subtitle */}
        <motion.h2
          className="font-black uppercase tracking-widest mb-6"
          style={{
            fontSize: "clamp(1.2rem, 4vw, 3.2rem)",
            color: "#e03030",
            textShadow: "0 0 20px rgba(220,40,40,0.6)",
          }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          INITIALIZING GLOBAL LAUNCH
        </motion.h2>

        {/* Date line */}
        <motion.p
          className="text-white uppercase tracking-widest text-sm md:text-base font-semibold mb-8"
          style={{ textShadow: "0 0 10px rgba(255,255,255,0.4)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          DATA ACQUISITION: MARCH 12, 2026
        </motion.p>

        {/* Countdown */}
        <motion.div
          className="flex items-center gap-2 md:gap-4 mb-10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          {[
            { value: Pad(days), label: "DAYS" },
            { value: Pad(hours), label: "HOURS" },
            { value: Pad(minutes), label: "MINUTES" },
            { value: Pad(seconds), label: "SECONDS" },
          ].map((item, i) => (
            <React.Fragment key={item.label}>
              {i > 0 && (
                <div className="flex flex-col items-center gap-4 pb-5">
                  <span
                    className="text-3xl md:text-5xl font-black text-red-500"
                    style={{ textShadow: "0 0 12px rgba(220,40,40,0.7)" }}
                  >
                    :
                  </span>
                </div>
              )}
              <div className="flex flex-col items-center">
                <GlitchDigit
                  value={item.value}
                  fontSize="clamp(2.5rem, 7vw, 5.5rem)"
                />
                <span
                  className="text-red-500 text-xs md:text-sm font-bold tracking-widest mt-1"
                  style={{ textShadow: "0 0 8px rgba(220,40,40,0.5)" }}
                >
                  {item.label}
                </span>
              </div>
            </React.Fragment>
          ))}
        </motion.div>

        {/* Email form */}
        <motion.div
          className="w-full max-w-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex gap-0 rounded-lg overflow-hidden border border-gray-600/50"
                exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your credentials (email)..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-black/60 px-5 py-4 text-white placeholder-gray-500 focus:outline-none text-sm md:text-base"
                />
                <button
                  type="submit"
                  disabled={glitching}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-4 uppercase tracking-widest text-sm transition-colors whitespace-nowrap disabled:opacity-70"
                >
                  {glitching ? "..." : "NOTIFY"}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-green-900/30 border border-green-700/50 rounded-lg p-4"
              >
                <p className="text-green-300 font-semibold" style={{ textShadow: "0 0 10px rgba(74,222,128,0.4)" }}>
                  ACCESS GRANTED. You're on the list.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          {error && (
            <p className="text-red-400 text-sm mt-3" style={{ textShadow: "0 0 6px rgba(220,40,40,0.4)" }}>
              {error}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}