import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Sparkles, Lightbulb } from "lucide-react";

const TOOL_LABELS = {
  general: "General",
  base44: "Base44",
  chatgpt: "ChatGPT",
  claude: "Claude",
  cursor: "Cursor",
};

export default function PEResults({ result }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.engineered_prompt || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (_e) { /* non-blocking */ }
  };

  const toolLabel = TOOL_LABELS[result.target_tool] || "General";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-5"
    >
      {/* Summary */}
      <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-red-400" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-red-400 uppercase tracking-widest">
                Engineered Prompt
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/5 border border-gray-800 text-gray-300 text-[10px] font-semibold uppercase tracking-wider">
                {toolLabel}
              </span>
            </div>
            <h3 className="font-h2v2 text-xl md:text-2xl font-bold text-white mb-1">
              Ready to copy.
            </h3>
            {result.summary && (
              <p className="text-sm text-gray-400 leading-relaxed">{result.summary}</p>
            )}
          </div>
        </div>
      </div>

      {/* Engineered prompt */}
      <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
        <div className="p-6 md:p-8 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="font-h2v2 text-lg font-bold text-white mb-1">Your prompt</h3>
            <p className="text-xs text-gray-400">
              Paste this into {toolLabel} for noticeably better output.
            </p>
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
          <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-5 text-sm text-gray-200 leading-relaxed whitespace-pre-wrap font-mono max-h-[500px] overflow-y-auto">
            {result.engineered_prompt}
          </div>
        </div>
      </div>

      {/* Improvements */}
      {result.improvements?.length > 0 && (
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-red-400" />
            </div>
            <h3 className="font-h2v2 text-lg font-bold text-white">What was added</h3>
          </div>
          <ul className="space-y-3">
            {result.improvements.map((imp, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-200 leading-relaxed">
                <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                {imp}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}