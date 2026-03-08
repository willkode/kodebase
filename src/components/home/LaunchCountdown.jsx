import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";

const LAUNCH_DATE = new Date("2026-03-12T00:00:00-05:00"); // March 12, 2026 CST

function getTimeLeft() {
  const now = new Date();
  const diff = LAUNCH_DATE - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center bg-[#0f1524] border border-red-500/20 rounded-lg">
        <span
          className="text-3xl sm:text-4xl md:text-5xl font-black text-white tabular-nums"
          style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
        >
          {String(value).padStart(2, "0")}
        </span>
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/5" />
      </div>
      <span className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.25em] text-gray-500 font-semibold">
        {label}
      </span>
    </div>
  );
}

export default function LaunchCountdown() {
  const [time, setTime] = useState(getTimeLeft);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || status === "loading") return;
    setStatus("loading");
    setErrorMsg("");

    const res = await base44.functions.invoke("comingSoonSubscribe", { email });

    if (res.data?.success) {
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMsg(res.data?.error || "Something went wrong. Try again.");
    }
  };

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-[#0a0e17]">
      <link
        href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@400;600;700;800;900&display=swap"
        rel="stylesheet"
      />

      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold text-red-400 border border-red-500/30 bg-red-500/5 rounded-full mb-6">
            Launch Date — March 12, 2026
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white mb-4"
          style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          We Go <span className="text-red-500">Live</span> In
        </motion.h2>

        <motion.p
          className="text-gray-400 text-sm sm:text-base max-w-md mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          The next evolution of KodeBase is almost here. Don't miss it.
        </motion.p>

        {/* Countdown */}
        <motion.div
          className="flex justify-center gap-3 sm:gap-5 md:gap-8 mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CountdownUnit value={time.days} label="Days" />
          <CountdownUnit value={time.hours} label="Hours" />
          <CountdownUnit value={time.minutes} label="Minutes" />
          <CountdownUnit value={time.seconds} label="Seconds" />
        </motion.div>

        {/* Newsletter CTA */}
        <motion.div
          className="max-w-lg mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3
            className="text-lg sm:text-xl font-bold text-white mb-2 uppercase tracking-wide"
            style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
          >
            Get Notified at Launch
          </h3>
          <p className="text-gray-500 text-sm mb-6">
            Join the newsletter and be first in line when we go live.
          </p>

          {status === "success" ? (
            <div className="border border-emerald-500/30 bg-emerald-500/10 rounded-lg px-6 py-4">
              <p className="text-emerald-300 text-sm font-semibold uppercase tracking-wide">
                You're on the list — see you on launch day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-[#0f1524] border border-gray-700 rounded-lg px-5 py-3.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-red-500/60 transition-colors"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="bg-red-600 hover:bg-red-500 text-white text-sm font-bold uppercase tracking-[0.15em] px-7 py-3.5 rounded-lg transition-colors disabled:opacity-60"
              >
                {status === "loading" ? "Subscribing..." : "Notify Me"}
              </button>
            </form>
          )}

          {status === "error" && (
            <p className="mt-3 text-xs text-red-400">{errorMsg}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}