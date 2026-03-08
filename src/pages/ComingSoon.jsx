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
    <div className="fixed inset-0 overflow-hidden bg-[#03101f]">
      <GlitchTransition active={glitching} />

      <ComingSoonBackground className="fixed inset-0" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 1 }} />

      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 2,
          background: "linear-gradient(90deg, rgba(3,10,22,0.92) 0%, rgba(3,10,22,0.72) 35%, rgba(3,10,22,0.38) 100%)",
        }}
      />

      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 2,
          background: "radial-gradient(circle at left center, rgba(220,40,40,0.16), transparent 28%), radial-gradient(circle at right center, rgba(0,180,255,0.10), transparent 26%)",
        }}
      />

      <div className="relative min-h-screen px-4 py-4 md:px-8 md:py-8 flex items-center justify-center" style={{ zIndex: 3 }}>
        <motion.div
          className="relative w-full max-w-6xl overflow-hidden border border-white/10 bg-[#041021]/78 backdrop-blur-sm"
          style={{ boxShadow: "0 0 80px rgba(0,0,0,0.45)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#041021]/98 via-[#041021]/88 to-[#041021]/40" />
          <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-red-500/80 to-transparent" />
          <div className="absolute top-0 left-0 w-20 h-20 border-l border-t border-red-500/70" />
          <div className="absolute bottom-0 right-0 w-20 h-20 border-r border-b border-cyan-300/35" />

          <div className="relative grid min-h-[720px] lg:grid-cols-[1.02fr_0.98fr]">
            <div className="relative z-10 flex flex-col justify-between p-7 md:p-10 lg:p-14">
              <div className="flex items-center justify-between gap-6 mb-8">
                <div className="text-xs md:text-sm font-bold tracking-[0.35em] uppercase text-white">
                  Kode<span className="text-red-500">Base</span>
                </div>
                <div className="hidden md:flex items-center gap-5 text-[11px] uppercase tracking-[0.28em] text-gray-400">
                  <span className="text-white underline decoration-red-500 underline-offset-4">Launch</span>
                  <span>Notify</span>
                  <span>Access</span>
                  <span>Drop</span>
                </div>
              </div>

              <div className="max-w-xl">
                <motion.div
                  className="space-y-1 md:space-y-2"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                >
                  {["COMING", "SOON", "ONLINE"].map((line) => (
                    <div key={line} className="relative inline-block">
                      <span
                        aria-hidden
                        className="absolute inset-0 text-red-500/80"
                        style={{ transform: "translate(3px, 2px)" }}
                      >
                        {line}
                      </span>
                      <span
                        aria-hidden
                        className="absolute inset-0 text-cyan-300/60"
                        style={{ transform: "translate(-3px, -1px)" }}
                      >
                        {line}
                      </span>
                      <h1
                        className="relative font-black uppercase leading-[0.9] tracking-tight text-white"
                        style={{ fontSize: "clamp(3rem, 8vw, 6.1rem)", textShadow: "0 0 24px rgba(255,255,255,0.12)" }}
                      >
                        {line}
                      </h1>
                    </div>
                  ))}
                </motion.div>

                <motion.p
                  className="mt-7 max-w-md text-sm md:text-lg leading-relaxed text-gray-200"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  Join the drop list and be first to know when the next evolution of KodeBase goes live.
                </motion.p>

                <motion.div
                  className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                >
                  {[
                    { value: Pad(days), label: "Days" },
                    { value: Pad(hours), label: "Hours" },
                    { value: Pad(minutes), label: "Minutes" },
                    { value: Pad(seconds), label: "Seconds" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="border border-white/10 bg-black/25 px-3 py-4 text-center backdrop-blur-sm"
                    >
                      <GlitchDigit value={item.value} fontSize="clamp(2rem, 4vw, 3.2rem)" />
                      <div className="mt-2 text-[11px] uppercase tracking-[0.28em] text-red-400">{item.label}</div>
                    </div>
                  ))}
                </motion.div>
              </div>

              <motion.div
                className="mt-8 w-full max-w-xl"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="border border-white/12 bg-[#061223]/85 p-2 md:p-3"
                      exit={{ opacity: 0, scale: 0.98, filter: "blur(3px)" }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex flex-col gap-2 md:flex-row">
                        <input
                          type="email"
                          required
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="flex-1 border border-white/10 bg-black/35 px-4 py-4 text-white placeholder:text-gray-400 focus:border-red-500/70 focus:outline-none"
                        />
                        <button
                          type="submit"
                          disabled={glitching}
                          className="min-w-[160px] bg-red-600 px-6 py-4 text-sm font-bold uppercase tracking-[0.25em] text-white transition-colors hover:bg-red-500 disabled:opacity-70"
                        >
                          {glitching ? "Sending" : "Notify Me"}
                        </button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="border border-emerald-400/40 bg-emerald-500/10 px-5 py-4"
                    >
                      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-300">
                        Access granted — you're on the list.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && (
                  <p className="mt-3 text-sm text-red-300">{error}</p>
                )}
              </motion.div>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-l from-[#041021]/10 via-transparent to-[#041021]/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_45%,rgba(220,40,40,0.2),transparent_22%)]" />
              <div className="absolute left-0 top-[18%] h-px w-full bg-red-500/20" />
              <div className="absolute left-0 top-[62%] h-px w-full bg-red-500/15" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}