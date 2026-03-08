import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlitchTransition from "@/components/GlitchTransition";
import CyberHeroHeader from "@/components/coming-soon/CyberHeroHeader";
import CyberGlitchHeadline from "@/components/coming-soon/CyberGlitchHeadline";
import { base44 } from "@/api/base44Client";

const BG_IMAGE_URL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/a9e2f3b9d_unnamed1.jpg";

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
    <div className="relative min-h-screen overflow-hidden bg-[#020816] text-white">
      <GlitchTransition active={glitching} />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${BG_IMAGE_URL})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          filter: "blur(1px) saturate(0.78) brightness(0.3)",
        }}
      />
      <div
        className="absolute inset-0 opacity-25 mix-blend-screen"
        style={{
          backgroundImage: `url(${BG_IMAGE_URL})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          transform: "translateX(10px)",
          filter: "blur(3px)",
          backgroundColor: "rgba(255, 30, 30, 0.08)",
        }}
      />
      <div
        className="absolute inset-0 opacity-20 mix-blend-screen"
        style={{
          backgroundImage: `url(${BG_IMAGE_URL})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          transform: "translateX(-10px)",
          filter: "blur(3px)",
          backgroundColor: "rgba(0, 195, 255, 0.08)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_24%,rgba(1,6,14,0.5)_68%,rgba(1,4,10,0.92)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,8,18,0.5),rgba(1,8,18,0.82))]" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.8)_0px,rgba(255,255,255,0.8)_1px,transparent_1px,transparent_3px)]" />
      <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(rgba(255,255,255,0.9)_0.55px,transparent_0.55px)] [background-size:4px_4px]" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-4 sm:px-8 sm:py-8 lg:px-12">
        <motion.section
          className="relative w-full max-w-[1240px] overflow-hidden border border-white/10 bg-[#040a14]/78 shadow-[0_30px_120px_rgba(0,0,0,0.58)] backdrop-blur-[2px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <CyberHeroHeader items={navItems} />

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,20,0.1),rgba(4,10,20,0.36))]" />
          <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-red-500/80 to-transparent" />
          <div className="absolute left-0 right-0 top-[23%] h-px bg-red-500/10" />
          <div className="absolute left-0 right-0 top-[61%] h-px bg-cyan-300/5" />

          <div className="absolute inset-0 lg:left-[42%]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${BG_IMAGE_URL})`,
                backgroundPosition: "68% center",
                backgroundSize: "cover",
                filter: "brightness(0.52) contrast(1.04)",
              }}
            />
            <div
              className="absolute inset-0 opacity-35 mix-blend-screen"
              style={{
                backgroundImage: `url(${BG_IMAGE_URL})`,
                backgroundPosition: "68% center",
                backgroundSize: "cover",
                transform: "translateX(9px)",
                filter: "blur(1px)",
                backgroundColor: "rgba(255, 30, 30, 0.06)",
              }}
            />
            <div
              className="absolute inset-0 opacity-25 mix-blend-screen"
              style={{
                backgroundImage: `url(${BG_IMAGE_URL})`,
                backgroundPosition: "68% center",
                backgroundSize: "cover",
                transform: "translateX(-9px)",
                filter: "blur(1px)",
                backgroundColor: "rgba(0, 195, 255, 0.05)",
              }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,10,20,0.98)_0%,rgba(4,10,20,0.78)_18%,rgba(4,10,20,0.18)_46%,rgba(4,10,20,0.48)_100%)] lg:bg-[linear-gradient(90deg,rgba(4,10,20,0.98)_0%,rgba(4,10,20,0.72)_22%,rgba(4,10,20,0.14)_54%,rgba(4,10,20,0.52)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_62%_44%,rgba(220,40,40,0.18),transparent_18%)]" />
          </div>

          <div className="relative flex min-h-[780px] items-center">
            <div className="relative z-20 w-full px-6 pb-10 pt-28 sm:px-10 sm:pb-12 sm:pt-32 md:px-14 md:pt-36 lg:w-[51%] lg:px-16 lg:pb-16 lg:pt-32">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.08 }}
              >
                <CyberGlitchHeadline lines={["CYBER SECURITY", "CONFERENCES", "OF 2017"]} />
              </motion.div>

              <motion.p
                className="mt-7 max-w-[320px] text-sm leading-[1.35] text-gray-100 sm:text-[15px]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16 }}
              >
                Join the community and be part of the future of the information security industry
              </motion.p>

              <motion.div
                className="mt-8"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24 }}
              >
                <motion.button
                  type="button"
                  aria-label="Open signup"
                  onClick={() => {
                    setShowSignup(true);
                    setError("");
                  }}
                  whileHover={{ x: 2, y: -2 }}
                  className="group flex h-12 w-12 items-center justify-center border border-red-500/75 bg-black/15 text-sm font-mono text-red-400 shadow-[0_0_0_rgba(239,68,68,0)] transition-all hover:shadow-[0_0_18px_rgba(239,68,68,0.28)]"
                >
                  <span className="transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]">[]</span>
                </motion.button>
              </motion.div>

              <AnimatePresence mode="wait">
                {(showSignup || submitted || error) && (
                  <motion.div
                    key={submitted ? "success" : "signup"}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6 max-w-[360px]"
                  >
                    {!submitted ? (
                      <form onSubmit={handleSubmit} className="border border-white/10 bg-black/35 p-2 backdrop-blur-sm">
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
                            className="border border-red-500/80 bg-red-600/90 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white transition-colors hover:bg-red-500 disabled:opacity-70"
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
        </motion.section>
      </div>
    </div>
  );
}