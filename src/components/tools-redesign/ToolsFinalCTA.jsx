import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ToolsFinalCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[900px] mx-auto px-6 py-24 md:py-32 text-center">
        <h2 className="font-tools text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05] mb-5">
          Run your first audit.
          <br />
          <span className="text-gray-500">It's free.</span>
        </h2>
        <p className="font-tools text-lg text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
          No signup. No credit card. Get a security report in under 60 seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/kodeaudit/tool">
            <button className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 w-full sm:w-auto">
              Run KodeAudit free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </Link>
          <Link to="/Contact">
            <button className="inline-flex items-center justify-center gap-2 px-7 h-14 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full sm:w-auto">
              Talk to Will
            </button>
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
          <Link to="/PromptLibrary" className="text-gray-400 hover:text-white transition-colors">
            Browse Prompt Library →
          </Link>
          <span className="text-gray-700">·</span>
          <Link to="/learn/ai-llm-guide" className="text-gray-400 hover:text-white transition-colors">
            Read AI LLM Guide →
          </Link>
        </div>
      </div>
    </section>
  );
}