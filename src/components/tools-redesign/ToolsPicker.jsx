import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { createPageUrl } from "@/utils";

const PAIRS = [
  { need: "Plan your next MVP", answer: "MVP Studio", path: createPageUrl("MVPStudioLP") },
  { need: "Get AI to review your code", answer: "Code Review", path: createPageUrl("CodeQualityReviewerLP") },
  { need: "Find ready-to-use API integrations", answer: "API Library", path: createPageUrl("APILibraryLP") },
  { need: "Improve your AI prompts", answer: "Prompt Analyzer", path: createPageUrl("PromptAnalyzerLP") },
  { need: "Generate perfect dev prompts", answer: "Prompt Engine", path: createPageUrl("PromptGeneratorLP") },
  { need: "Audit your app's security", answer: "KodeAudit", path: "/kodeaudit" },
  { need: "Monitor your live app 24/7", answer: "Sentinel", path: createPageUrl("Sentinel") },
];

export default function ToolsPicker() {
  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1100px] mx-auto px-6 py-20 md:py-24">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
            Find your tool
          </div>
          <h2 className="font-tools text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            What do you want to do?
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">Tell us your goal — we'll point you to the right tool.</p>
        </div>

        <div className="rounded-2xl bg-[#161b22] border border-gray-800 overflow-hidden divide-y divide-gray-800/80">
          {PAIRS.map((p) => (
            <Link
              key={p.need}
              to={p.path}
              className="group flex items-center justify-between gap-4 px-6 py-5 hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="text-gray-500 text-sm font-mono shrink-0">→</span>
                <span className="text-gray-200 text-sm md:text-base">{p.need}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 group-hover:gap-2.5 transition-all shrink-0">
                {p.answer}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}