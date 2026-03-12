import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "@/utils";
import { BookOpen, Wrench } from "lucide-react";

export default function LaunchCountdown() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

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
            Work In Progress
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
          We're <span className="text-red-500">Building</span> Something Great
        </motion.h2>

        <motion.p
          className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          We're currently working on our platform. In the meantime, explore our free resources to start learning and building today.
        </motion.p>

        {/* Resource CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            to={createPageUrl("Resources")}
            className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white text-sm font-bold uppercase tracking-[0.15em] px-8 py-4 rounded-lg transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            Explore Resources
          </Link>
          <Link
            to={createPageUrl("Tools")}
            className="inline-flex items-center justify-center gap-2 bg-[#0f1524] border border-gray-700 hover:border-red-500/50 text-white text-sm font-bold uppercase tracking-[0.15em] px-8 py-4 rounded-lg transition-colors"
          >
            <Wrench className="w-4 h-4" />
            Try Our Tools
          </Link>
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