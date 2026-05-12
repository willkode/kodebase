import React from "react";
import { AlertCircle, Bug, Clock, MessageSquareWarning } from "lucide-react";

const PAINS = [
  {
    icon: Bug,
    title: "Your AI app is broken",
    body: "It worked yesterday. Now it's throwing errors, the database is a mess, and you have no idea why.",
  },
  {
    icon: Clock,
    title: "You're stuck in tutorial hell",
    body: "Course after course. YouTube rabbit hole after rabbit hole. Still no shipped app to show for it.",
  },
  {
    icon: MessageSquareWarning,
    title: "Your prompts don't work",
    body: "You tell the AI what you want. It builds the wrong thing. You re-prompt. It breaks something else.",
  },
  {
    icon: AlertCircle,
    title: "You're not a developer",
    body: "But you're tired of waiting on dev shops, agencies, and freelancers who ghost or overcharge.",
  },
];

export default function V2Problem() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
            The Problem
          </div>
          <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
            Vibe coding is amazing.
            <br />
            <span className="text-gray-500">Until it isn't.</span>
          </h2>
          <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
            Most builders hit the same walls. You're not alone — and these walls are exactly what I help you break through.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {PAINS.map((pain) => {
            const Icon = pain.icon;
            return (
              <div
                key={pain.title}
                className="group relative p-6 md:p-7 rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:bg-red-500/20 transition-colors">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-h2v2 text-lg font-semibold text-white mb-2">{pain.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{pain.body}</p>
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