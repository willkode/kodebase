import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Sparkles, Lightbulb } from "lucide-react";

function scoreColor(score) {
  if (score >= 80) return { text: "text-green-300", bg: "bg-green-500/15", border: "border-green-500/30", bar: "from-green-500 to-emerald-400" };
  if (score >= 60) return { text: "text-orange-300", bg: "bg-orange-500/15", border: "border-orange-500/30", bar: "from-orange-500 to-yellow-400" };
  return { text: "text-red-300", bg: "bg-red-500/15", border: "border-red-500/30", bar: "from-red-500 to-orange-500" };
}

function SubScore({ label, score, feedback }) {
  const c = scoreColor(score * 10);
  const pct = Math.max(0, Math.min(100, score * 10));
  return (
    <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">{label}</span>
        <span className={`text-sm font-bold ${c.text}`}>{score}/10</span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden mb-3">
        <div
          className={`h-full bg-gradient-to-r ${c.bar} rounded-full transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 leading-relaxed">{feedback}</p>
    </div>
  );
}

export default function PAResults({ analysis }) {
  const [copied, setCopied] = useState(false);
  const overall = Math.round(analysis.overall_score || 0);
  const c = scoreColor(overall);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(analysis.improved_prompt || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (_e) { /* non-blocking */ }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-5"
    >
      {/* Overall score */}
      <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex items-center gap-5">
            <div className={`w-24 h-24 rounded-2xl ${c.bg} ${c.border} border flex items-center justify-center`}>
              <div className="text-center">
                <div className={`font-h2v2 text-3xl font-bold ${c.text} leading-none`}>{overall}</div>
                <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-1">/ 100</div>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-red-400 uppercase tracking-widest mb-1">Overall Score</div>
              <h3 className="font-h2v2 text-xl md:text-2xl font-bold text-white mb-1">
                {overall >= 80 ? "Strong prompt" : overall >= 60 ? "Decent — room to improve" : "Needs work"}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed max-w-xl">{analysis.summary}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-scores */}
      <div className="grid sm:grid-cols-2 gap-3">
        <SubScore label="Clarity" score={analysis.sub_scores?.clarity?.score ?? 0} feedback={analysis.sub_scores?.clarity?.feedback} />
        <SubScore label="Specificity" score={analysis.sub_scores?.specificity?.score ?? 0} feedback={analysis.sub_scores?.specificity?.feedback} />
        <SubScore label="Context" score={analysis.sub_scores?.context?.score ?? 0} feedback={analysis.sub_scores?.context?.feedback} />
        <SubScore label="Actionability" score={analysis.sub_scores?.actionability?.score ?? 0} feedback={analysis.sub_scores?.actionability?.feedback} />
      </div>

      {/* Suggestions */}
      {analysis.suggestions?.length > 0 && (
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-red-400" />
            </div>
            <h3 className="font-h2v2 text-lg font-bold text-white">Suggestions to improve</h3>
          </div>
          <ul className="space-y-3">
            {analysis.suggestions.map((s, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-200 leading-relaxed">
                <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Improved prompt */}
      {analysis.improved_prompt && (
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
          <div className="p-6 md:p-8 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-red-400" />
              </div>
              <div>
                <h3 className="font-h2v2 text-lg font-bold text-white">Improved version</h3>
                <p className="text-xs text-gray-400">A rewritten prompt addressing the feedback above</p>
              </div>
            </div>
            <button
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded-lg transition-all shadow-lg shadow-red-600/25"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
          </div>
          <div className="px-6 md:px-8 pb-6 md:pb-8">
            <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-5 text-sm text-gray-200 leading-relaxed whitespace-pre-wrap font-mono">
              {analysis.improved_prompt}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}