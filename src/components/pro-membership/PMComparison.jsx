import React from "react";
import { Check, Map, Sparkles, SearchCode, Terminal, Shield, BookOpen, MonitorCheck } from "lucide-react";

const TOOLS = [
  {
    icon: Map,
    name: "MVP Mapper",
    desc: "Plan unlimited apps — features, flows, requirements, and priorities.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/fb4706493_generated_image.png",
  },
  {
    icon: Sparkles,
    name: "Prompt Studio",
    desc: "Engineer, analyze, and refine production-grade prompts on demand.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/6e740b1fa_generated_image.png",
  },
  {
    icon: SearchCode,
    name: "Code Review",
    desc: "AI-powered code analysis for bugs, security, and architecture.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/252d02a04_generated_image.png",
  },
  {
    icon: Terminal,
    name: "Prompt Engine",
    desc: "Generate and manage high-leverage prompts across projects.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/ec7cb8a24_generated_image.png",
  },
  {
    icon: Sparkles,
    name: "Prompt Analyzer",
    desc: "Score and optimize any prompt with a strict quality rubric.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/53147b7e8_generated_image.png",
  },
  {
    icon: Shield,
    name: "KodeAudit",
    desc: "AI security and RLS audits for your Base44 apps.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/cc7ec0ba8_generated_image.png",
  },
  {
    icon: MonitorCheck,
    name: "Sentinel",
    desc: "Continuous security monitoring with full console access.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/28c695eed_generated_image.png",
  },
  {
    icon: BookOpen,
    name: "API Library",
    desc: "Curated, ready-to-use API prompts with no request cap.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0fb5ca96a_generated_image.png",
  },
];

export default function PMComparison() {
  return (
    <section className="py-16 bg-[#0d1117]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            One subscription. Every tool. Zero caps.
          </h2>
          <p className="text-gray-400 text-base md:text-lg">
            No tiers. No add-ons. No "upgrade for full access." If it's a KodeBase tool, Pro unlocks all of it.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                className="rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/30 transition-colors overflow-hidden"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#0a0e17] border-b border-gray-800">
                  <img
                    src={tool.image}
                    alt={`${tool.name} featured image`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-red-400" />
                    </div>
                    <h3 className="text-base font-bold text-white">{tool.name}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">{tool.desc}</p>
                  <div className="flex items-center gap-2 text-xs text-green-400">
                    <Check className="w-3.5 h-3.5" />
                    <span>Unlimited on Pro</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Plus first access to every new tool we ship — included the moment it goes live.
        </p>
      </div>
    </section>
  );
}