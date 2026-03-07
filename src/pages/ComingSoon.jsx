import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import MatrixRainBackground from "@/components/MatrixRainBackground";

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
  const { days, hours, minutes, seconds } = useCountdown(TARGET_DATE);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-[#060810] overflow-hidden">
      <MatrixRainBackground />

      {/* Hooded figure — centered, anchored to bottom */}
      <div
        className="fixed inset-0 pointer-events-none flex items-center justify-center"
        style={{ zIndex: 2 }}
      >
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/e57e88908_unnamed-removebg-preview.png"
          alt=""
          style={{
            height: "100vh",
            width: "auto",
            objectFit: "contain",
            opacity: 0.65,
            filter: "drop-shadow(0 0 60px rgba(180,20,20,0.5))",
          }}
        />
      </div>

      {/* Dark gradient overlay so text stays readable */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.65) 100%)",
          zIndex: 3,
        }}
      />

      {/* Content */}
      <div
        className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center"
        style={{ zIndex: 4 }}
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
                <span
                  className="font-black text-white tabular-nums"
                  style={{
                    fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                    textShadow: "0 0 20px rgba(255,255,255,0.5)",
                    lineHeight: 1,
                  }}
                >
                  {item.value}
                </span>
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
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex gap-0 rounded-lg overflow-hidden border border-gray-600/50">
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
                className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-4 uppercase tracking-widest text-sm transition-colors whitespace-nowrap"
              >
                NOTIFY
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-900/30 border border-green-700/50 rounded-lg p-4"
            >
              <p className="text-green-300 font-semibold">ACCESS GRANTED. You're on the list.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}