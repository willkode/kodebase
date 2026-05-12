import React from "react";
import { AlertCircle, Bug, Clock, MessageSquareWarning } from "lucide-react";

const PAINS = [
  {
    icon: Bug,
    title: "Your Base44 app is breaking in production",
    body: "Failed flows, broken auth, RLS holes, prompts drifting. Every fix creates two new bugs. You need a senior who actually understands the platform.",
  },
  {
    icon: AlertCircle,
    title: "You hired the wrong AI builder",
    body: "Prompt-only developers ship apps that look great until real users hit them. No architecture, no security, no scale. You're left holding broken software.",
  },
  {
    icon: MessageSquareWarning,
    title: "Your app isn't secure — and you know it",
    body: "Exposed entities, weak roles, admin functions any user can call, leaky backend endpoints. One audit away from a serious incident.",
  },
  {
    icon: Clock,
    title: "You're stuck and burning time",
    body: "Founders ship. Agencies ghost. Cheap freelancers vanish mid-project. You don't need another voice — you need execution from someone who's done this for 20+ years.",
  },
];

export default function V2Problem() {
  return (
    <section className="border-b border-gray-800/50">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
            Why most Base44 apps fail
          </div>
          <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
            Prompts won't save
            <br />
            <span className="text-gray-500">a broken app.</span>
          </h2>
          <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
            Execution beats prompting. Architecture beats vibes. If any of this sounds familiar, you're not stuck — you're hiring the wrong help.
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