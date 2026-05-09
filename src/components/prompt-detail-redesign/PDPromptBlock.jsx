import React from "react";
import { Copy, Check, Terminal } from "lucide-react";

export default function PDPromptBlock({ prompt, copied, onCopy }) {
  const wordCount = (prompt.prompt || "").trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="bg-[#0d1117] border border-gray-800 rounded-2xl overflow-hidden mb-8 shadow-xl shadow-black/30">
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800 bg-[#161b22]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center">
            <Terminal className="w-3.5 h-3.5 text-red-300" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">The Prompt</span>
            <span className="text-[10px] text-gray-500 hidden sm:inline">· {wordCount.toLocaleString()} words</span>
          </div>
        </div>
        <button
          onClick={onCopy}
          className={`inline-flex items-center gap-2 px-3.5 h-9 rounded-lg text-xs font-semibold transition-all ${
            copied
              ? "bg-green-500/15 border border-green-500/40 text-green-300"
              : "bg-red-600 hover:bg-red-500 text-white shadow-md shadow-red-600/30"
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" /> Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" /> Copy prompt
            </>
          )}
        </button>
      </div>
      <pre className="p-6 text-sm text-gray-200 whitespace-pre-wrap font-mono leading-relaxed max-h-[70vh] overflow-y-auto">
        {prompt.prompt}
      </pre>
      <div className="px-5 py-3 border-t border-gray-800 bg-[#161b22] flex items-center justify-between">
        <p className="text-[11px] text-gray-500">
          Tip: paste this prompt into Base44, ChatGPT, Claude, or your AI tool of choice.
        </p>
        <button
          onClick={onCopy}
          className="text-[11px] font-semibold text-red-400 hover:text-red-300 transition-colors hidden sm:inline-flex items-center gap-1"
        >
          {copied ? "Copied" : "Copy"}
          <Copy className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}