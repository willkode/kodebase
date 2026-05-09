import React from "react";
import { Map, Sparkles, SearchCode, Terminal, Shield, BookOpen, MonitorCheck, Zap } from "lucide-react";

const PROPS = [
  {
    icon: Map,
    title: "Plan it before you build it",
    desc: "MVP Mapper lays out every feature, user flow, audience, and technical requirement in minutes — so you stop burning credits on apps that fall apart at step three.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/44072cc52_generated_image.png",
  },
  {
    icon: Sparkles,
    title: "Stop rewriting the same prompt 12 times",
    desc: "Prompt Studio engineers, scores, and refines prompts that actually ship working features — saved to your personal library so you never start from scratch.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/3c2aff301_generated_image.png",
  },
  {
    icon: SearchCode,
    title: "Find what's broken before your users do",
    desc: "AI-powered code analysis surfaces bugs, security holes, and architecture issues across your entire codebase — uncapped.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/3ef8da7ff_generated_image.png",
  },
  {
    icon: Terminal,
    title: "High-leverage prompts on demand",
    desc: "Prompt Engine generates, organizes, and reuses prompts that get results across every project — with no monthly cap.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/00e2a1149_generated_image.png",
  },
  {
    icon: Sparkles,
    title: "Know if your prompt will work before you run it",
    desc: "Prompt Analyzer scores any prompt against a strict rubric and hands back the optimized version — unlimited runs, every project.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/f30cc134e_generated_image.png",
  },
  {
    icon: Shield,
    title: "Catch security holes before they cost you",
    desc: "Run AI-driven security and RLS audits on your apps as often as you need — no per-scan fees, no waiting.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/ac06fee01_generated_image.png",
  },
  {
    icon: MonitorCheck,
    title: "Always-on protection for shipped apps",
    desc: "Sentinel runs continuous security monitoring with full Pro access to events, actor logs, and console controls — so threats don't sit unnoticed.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/b75a01104_generated_image.png",
  },
  {
    icon: BookOpen,
    title: "Skip the integration grind",
    desc: "A curated library of ready-to-use API prompts you can drop straight into your builds — with no monthly request cap.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/66c96eb6b_generated_image.png",
  },
  {
    icon: Zap,
    title: "What we ship next is already yours",
    desc: "Every tool we release after launch is included in Pro automatically — no upgrade prompts, no upsells, ever.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/98f9a3c41_generated_image.png",
  },
];

export default function PMValueProps() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Idea to product. Without the credit drain.</h2>
          <p className="text-gray-400 text-base md:text-lg">
            Most builders waste hundreds of credits rebuilding broken AI apps. Pro gives you the planning, prompt, and audit stack that gets it right before you spend a single credit on a bad build.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {PROPS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border bg-[#161b22] border-gray-800 hover:border-gray-700 transition-colors overflow-hidden"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#0a0e17] border-b border-gray-800">
                  <img
                    src={p.image}
                    alt={`${p.title} featured image`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl border bg-red-500/10 border-red-500/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white mb-1.5">{p.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
                    </div>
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