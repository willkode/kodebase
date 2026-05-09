import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Library } from "lucide-react";

export default function PPFreeLibraryCTA() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl px-6 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
              <Library className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base sm:text-lg leading-tight">
                Looking for free prompts to get started?
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                Browse the free Prompt Library — handpicked prompts by Will Kode.
              </p>
            </div>
          </div>
          <Link
            to="/PromptLibrary"
            className="group inline-flex items-center gap-2 px-5 h-11 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl border border-white/15 hover:border-white/25 transition-all shrink-0"
          >
            Browse free library
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}