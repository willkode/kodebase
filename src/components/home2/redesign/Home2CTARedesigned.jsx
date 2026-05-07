import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ShieldCheck, ChevronRight, Sparkles, Lock } from "lucide-react";

export default function Home2CTARedesigned() {
  return (
    <section className="relative py-24 lg:py-32 bg-[#0a0e17] border-t border-white/5 overflow-hidden">
      {/* Multi-layer ambient glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/15 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-[400px] h-[400px] bg-rose-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[400px] h-[400px] bg-orange-500/8 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 text-[10px] uppercase tracking-[0.28em] font-bold text-red-300 border border-red-500/30 bg-red-500/10 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="w-3 h-3" />
            Security Audit + Fix
          </span>

          <h2
            className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase mb-5 leading-[1.05] tracking-tight"
            style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
          >
            <span className="text-white">Lock Down </span>
            <span className="bg-gradient-to-r from-red-500 via-rose-400 to-orange-400 bg-clip-text text-transparent">
              Your Base44 App
            </span>
          </h2>

          <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Get a full expert-led security audit by Will Kode — every entity, RLS rule, role, and backend function reviewed and hardened. All issues fixed, not just reported.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/services/security-audit">
              <Button className="bg-red-600 hover:bg-red-500 text-white px-8 py-7 text-base font-bold uppercase tracking-wider rounded-xl shadow-2xl shadow-red-600/40 hover:shadow-red-600/60 transition-all hover:-translate-y-0.5">
                <ShieldCheck className="w-5 h-5 mr-2" />
                Get Security Audit + Fix
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button
                variant="outline"
                className="border-white/15 bg-white/5 backdrop-blur-md text-white hover:bg-white/10 hover:text-white px-8 py-7 text-base font-bold uppercase tracking-wider rounded-xl transition-all hover:-translate-y-0.5"
              >
                <Lock className="w-5 h-5 mr-2" />
                View All Services
              </Button>
            </Link>
          </div>

          {/* Trust strip */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-gray-500">
            <span className="uppercase tracking-wider font-semibold">Full RLS + CRUD Audit</span>
            <span className="hidden sm:block w-px h-3 bg-gray-700" />
            <span className="uppercase tracking-wider font-semibold">All Issues Fixed</span>
            <span className="hidden sm:block w-px h-3 bg-gray-700" />
            <span className="uppercase tracking-wider font-semibold">By a 30-Year Developer</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}