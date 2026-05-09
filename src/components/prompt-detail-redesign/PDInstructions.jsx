import React from "react";
import ReactMarkdown from "react-markdown";
import { BookOpen } from "lucide-react";

export default function PDInstructions({ instructions }) {
  if (!instructions) return null;

  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden mb-8">
      <div className="flex items-center gap-2.5 px-6 py-4 border-b border-gray-800 bg-[#0d1117]">
        <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center">
          <BookOpen className="w-4 h-4 text-blue-300" />
        </div>
        <h2 className="text-xs font-bold text-blue-200 uppercase tracking-widest">
          How to use this prompt
        </h2>
      </div>
      <div className="p-6">
        <ReactMarkdown
          className="text-gray-300 text-sm leading-relaxed prose prose-sm prose-invert max-w-none
            [&_strong]:text-white [&_strong]:font-semibold
            [&_ul]:list-disc [&_ul]:ml-4 [&_ul]:mt-2 [&_ul]:space-y-1
            [&_ol]:list-decimal [&_ol]:ml-4 [&_ol]:mt-2 [&_ol]:space-y-1
            [&_li]:text-gray-300
            [&_p]:mb-3 [&_p:last-child]:mb-0
            [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-white [&_h2]:mt-4 [&_h2]:mb-2
            [&_h3]:text-sm [&_h3]:font-bold [&_h3]:text-white [&_h3]:mt-3 [&_h3]:mb-1
            [&_a]:text-blue-300 [&_a]:underline"
        >
          {instructions}
        </ReactMarkdown>
      </div>
    </div>
  );
}