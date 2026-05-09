import React from "react";
import { MessageSquare, Code, Rocket } from "lucide-react";

const STEPS = [
  { n: "01", icon: MessageSquare, title: "We talk it through", desc: "Book a session or send your project. I review your stack, your problem, your goal — no fluff.", color: "#00f0ff" },
  { n: "02", icon: Code, title: "I do the work", desc: "Whether it's a fix, an audit, or a full build — I write the code, run the tests, document everything.", color: "#b026ff" },
  { n: "03", icon: Rocket, title: "You ship", desc: "Working app. Clean handoff. Something that actually runs in production.", color: "#ff2d92" },
];

export default function H3Process() {
  return (
    <section className="relative border-b border-cyan-500/20 bg-[#070912]">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.2)_50%)] bg-[length:100%_3px] opacity-30" />
      <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-cyan-400 mb-4 flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            DEPLOYMENT_SEQUENCE
          </div>
          <h2 className="font-h3 text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.05] mb-5">
            Three steps. No surprises.
          </h2>
          <p className="font-h3 text-lg text-slate-400 leading-relaxed">
            Simple because that's what works. No discovery decks. No 6-week kickoffs.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.n}
                className="relative p-7 bg-[#0a0e17] border"
                style={{
                  borderColor: `${step.color}33`,
                  clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))",
                }}
              >
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className="w-14 h-14 flex items-center justify-center border-2 shrink-0"
                    style={{
                      borderColor: step.color,
                      backgroundColor: `${step.color}15`,
                      boxShadow: `0 0 25px ${step.color}55`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: step.color }} />
                  </div>
                  <div
                    className="font-h3 text-5xl font-black tracking-tighter leading-none"
                    style={{ color: `${step.color}33` }}
                  >
                    {step.n}
                  </div>
                </div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase mb-2" style={{ color: step.color }}>
                  STEP_{step.n}
                </div>
                <h3 className="font-h3 text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}