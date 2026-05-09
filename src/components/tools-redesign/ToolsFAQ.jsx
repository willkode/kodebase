import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQ = [
  { q: "Are these tools really free?", a: "Yes. Code Review, API Library, Prompt Analyzer, Prompt Engine, KodeAudit, and Sentinel are all free. MVP Studio is the only Pro tool." },
  { q: "Do I need a Base44 account?", a: "Most tools are optimized for Base44 apps, but Prompt Analyzer, Prompt Engine, and API Library work with any platform." },
  { q: "Which tool should I start with?", a: "Planning a new app? Start with MVP Studio. Have an existing app? Run KodeAudit or Code Review first." },
  { q: "Can I use these on other platforms?", a: "Prompt tools and API Library are platform-agnostic. Code Review works with any GitHub repo. KodeAudit and Sentinel are Base44-specific." },
  { q: "Do the tools integrate with each other?", a: "Yes. MVP Studio ties everything together — maps, tasks, prompts, and code review — in one connected workflow." },
];

export default function ToolsFAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[800px] mx-auto px-6 py-20 md:py-24">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">FAQ</div>
          <h2 className="font-tools text-3xl md:text-4xl font-bold text-white tracking-tight">
            Common questions.
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ.map((item, i) => {
            const open = openIdx === i;
            return (
              <div
                key={i}
                className={`rounded-xl border transition-colors ${
                  open ? "bg-[#161b22] border-red-500/30" : "bg-[#161b22] border-gray-800 hover:border-gray-700"
                }`}
              >
                <button
                  onClick={() => setOpenIdx(open ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-white font-medium">{item.q}</span>
                  {open ? (
                    <Minus className="w-4 h-4 text-red-400 shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-gray-500 shrink-0" />
                  )}
                </button>
                {open && (
                  <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed">{item.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}