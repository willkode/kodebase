import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Clock, Globe, ArrowRight } from "lucide-react";

export default function ABHero() {
  return (
    <section className="relative overflow-hidden border-b border-gray-800/50">
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-rose-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-24 relative">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-center">
          {/* LEFT — text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-3 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-500/30 rounded-full px-4 py-1.5 mb-6">
              <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
              <span className="text-xs font-semibold text-red-300 tracking-wider uppercase">
                Base44 Expert · OG Partner · Founding Ambassador
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05] mb-5">
              Hi, I'm William Burgess,<br />AKA Will Kode.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-4">
              I'm the{" "}
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent font-semibold">
                Base44 Expert
              </span>{" "}
              — OG Partner (one of the first 3 signups), Founding Ambassador, and trusted Discord & Reddit Moderator. Full-stack developer shipping production software since 1997.
            </p>
            <p className="text-base text-gray-400 leading-relaxed max-w-2xl mb-8">
              Featured by Base44 across their social media and newsletter. I have direct access to the Base44 development team and spend 10–12 hours a day inside the Base44 communities helping founders ship apps that work.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Link to="/services/hire-me">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-5 text-sm font-semibold rounded-lg">
                  Hire Me
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button
                  variant="outline"
                  className="border-gray-700 bg-transparent text-white hover:bg-white/5 hover:text-white px-6 py-5 text-sm font-semibold rounded-lg"
                >
                  See My Work
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span>Available for new projects</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-red-400" />
                <span>Worldwide</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-400" />
                <span>Replies within 24h</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — photo (kept) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-2 order-1 lg:order-2"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-red-600/20 to-rose-500/10 rounded-3xl blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden border border-gray-800 bg-[#161b22]">
                <video
                  src="https://media.base44.com/videos/public/6929fb00a7a87c74088419c3/fa68bd2bc_generated_video.mp4"
                  poster="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/34518ff87_Gemini_Generated_Image_cf74oacf74oacf74.png"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Will Kode — Base44 Expert"
                  className="w-full aspect-square object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17]/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating credential */}
              <div className="absolute -bottom-3 -right-3 bg-[#161b22] border border-red-500/40 rounded-xl px-3 py-2 shadow-xl">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-red-400" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-400 leading-none">
                      Certified
                    </div>
                    <div className="text-xs font-bold text-white leading-tight mt-0.5">
                      Base44 Expert
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}