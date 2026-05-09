import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

/**
 * Sidebar Hire Me CTA — Certified Base44 Partner positioning.
 * Top of the BlogPostDetail right sidebar.
 */
export default function BlogSidebarHireCTA() {
  return (
    <div className="bg-gradient-to-br from-red-600/20 via-[#0d1117] to-orange-600/10 border border-red-500/30 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4 h-4 text-red-400" />
        </div>
        <span className="text-[10px] uppercase tracking-widest text-red-300 font-bold">
          Certified Base44 Partner
        </span>
      </div>
      <h4 className="text-white font-bold text-base leading-snug mb-2">
        Need help shipping your Base44 app?
      </h4>
      <p className="text-gray-400 text-xs leading-relaxed mb-4">
        Work 1-on-1 with Will Kode — 30-year developer and Base44 expert. Build, debug, or ship faster.
      </p>
      <Link
        to="/services/hire-me"
        className="group inline-flex items-center justify-center gap-1.5 w-full bg-red-600 hover:bg-red-500 text-white text-xs font-bold py-2.5 px-4 rounded-lg transition-colors"
      >
        Hire Me
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}