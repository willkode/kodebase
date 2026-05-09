import React from "react";
import { AlertTriangle, Bug, Clock, Terminal } from "lucide-react";

const ERRORS = [
  {
    code: "ERR_0x01",
    icon: Bug,
    title: "Your AI app keeps breaking",
    body: "It worked yesterday. Now the database is fried, the auth is broken, and you have no idea why.",
  },
  {
    code: "ERR_0x02",
    icon: Clock,
    title: "Stuck in tutorial loop",
    body: "Course after course. Rabbit hole after rabbit hole. Still nothing shipped.",
  },
  {
    code: "ERR_0x03",
    icon: Terminal,
    title: "Prompts won't behave",
    body: "You ask for X. AI builds Y. You re-prompt. It breaks Z. The cycle never ends.",
  },
  {
    code: "ERR_0x04",
    icon: AlertTriangle,
    title: "Devs ghost or overcharge",
    body: "You're tired of agencies, freelancers, and quotes that go nowhere. You just want it built.",
  },
];

export default function H3Problem() {
  return (
    <section className="relative border-b border-cyan-500/20 bg-[#05060d]">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,45,146,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,146,0.06) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-rose-400 mb-4 flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.9)]" />
            SYSTEM_FAILURE_LOG
          </div>
          <h2 className="font-h3 text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.05] mb-5">
            Vibe coding rules.
            <br />
            <span className="text-slate-500">Until it crashes.</span>
          </h2>
          <p className="font-h3 text-lg text-slate-400 leading-relaxed">
            Every builder hits the same walls. You're not the problem — these are.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ERRORS.map((e) => {
            const Icon = e.icon;
            return (
              <div
                key={e.code}
                className="group relative p-6 md:p-7 bg-[#0a0e17] border border-rose-500/20 hover:border-rose-500/60 transition-all"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-rose-500/10 border border-rose-500/40 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-rose-400" />
                  </div>
                  <div className="flex-1">
                    <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-rose-400/70 mb-1">
                      {e.code}
                    </div>
                    <h3 className="font-h3 text-lg font-bold text-white mb-2">{e.title}</h3>
                    <p className="text-slate-400 leading-relaxed text-sm">{e.body}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}