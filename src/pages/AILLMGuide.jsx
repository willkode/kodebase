import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Sparkles, Brain, Wrench, Bug, Zap, Cpu, Layers, ArrowRight } from 'lucide-react';

const models = [
  {
    name: 'Gemini 3.1 Pro',
    icon: Sparkles,
    color: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/30',
    accent: 'text-blue-400',
    badge: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    bestAt: 'UI design, visual thinking, multimodal work, creative front-end concepts',
    useFor: 'Landing page designs, dashboard layouts, image-to-UI analysis, product mockups, screenshot redesigns, visual branding ideas, app experience planning.',
    note: 'Google positions Gemini 3.1 Pro around deep reasoning, multimodal understanding, software engineering behavior, agentic workflows, and large-context work.',
  },
  {
    name: 'Sonnet 4.6',
    icon: Wrench,
    color: 'from-orange-500/20 to-amber-500/20',
    border: 'border-orange-500/30',
    accent: 'text-orange-400',
    badge: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    bestAt: 'Best daily builder',
    useFor: 'Normal Base44 builds, feature prompts, CRUD flows, admin panels, refactors, debugging, app logic, permission fixes, and front-end polish. It is the "get work done" model: fast enough, smart enough, and usually the best default.',
    note: 'Anthropic describes Sonnet 4.6 as upgraded across coding, computer use, long-context reasoning, agent planning, knowledge work, and design.',
    highlight: true,
  },
  {
    name: 'Opus 4.6',
    icon: Bug,
    color: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    accent: 'text-purple-400',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    bestAt: 'Deep debugging and architecture',
    useFor: 'Hard bugs, messy apps, large codebase reviews, security audits, permission logic, complex backend flows, and long multi-step planning. Use it when Sonnet keeps missing the issue.',
    note: 'Anthropic says Opus 4.6 improved coding, planning, long-running agentic tasks, larger-codebase reliability, code review, and debugging.',
  },
  {
    name: 'Opus 4.7',
    icon: Brain,
    color: 'from-fuchsia-500/20 to-pink-500/20',
    border: 'border-fuchsia-500/30',
    accent: 'text-fuchsia-400',
    badge: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30',
    bestAt: 'Hardest coding problems and long-running agentic work',
    useFor: 'Deep app rebuilds, advanced debugging, complex architecture, multi-page system planning, and "I need this done right, not fast" tasks.',
    note: 'Anthropic describes Opus 4.7 as its most capable generally available model for complex reasoning and agentic coding, with a step-change improvement over Opus 4.6.',
  },
  {
    name: 'GPT-5.4',
    icon: Zap,
    color: 'from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/30',
    accent: 'text-green-400',
    badge: 'bg-green-500/15 text-green-300 border-green-500/30',
    bestAt: 'Agent workflows, tool use, software interaction, structured production work',
    useFor: 'Planning systems, building agents, testing workflows, analyzing app behavior, product documents, spreadsheets, presentations, and task automation.',
    note: 'OpenAI describes GPT-5.4 as strong for coding, reasoning, agentic workflows, computer use, tools, and professional work.',
  },
  {
    name: 'GPT-5.5',
    icon: Layers,
    color: 'from-teal-500/20 to-cyan-500/20',
    border: 'border-teal-500/30',
    accent: 'text-teal-400',
    badge: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    bestAt: 'High-level reasoning, polished planning, complex professional coding',
    useFor: 'PRDs, build plans, security strategy, architecture, product-spec-to-prompt workflows, long-context analysis, audits, and clean final explanations.',
    note: 'OpenAI describes GPT-5.5 as its newest frontier model for complex professional work, coding, tool-heavy agents, long-context retrieval, and polished customer-facing workflows.',
  },
];

export default function AILLMGuide() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white py-16">
      <Helmet>
        <title>AI LLM Guide — Pick the Right Model for Vibe Coding | KodeBase</title>
        <meta name="description" content="A practical guide to which AI models to use for vibe coding — Gemini 3.1 Pro, Claude Sonnet & Opus, GPT-5. Know when to use each one." />
      </Helmet>

      <div className="container mx-auto px-6">
        {/* Hero */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 mb-5">
            <Cpu className="w-4 h-4 text-red-400" />
            <span className="text-xs uppercase tracking-wider font-semibold text-red-300">AI LLM Guide</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pick the Right AI Model for the Job
          </h1>
          <p className="text-lg text-gray-400">
            A practical breakdown of the top AI models for vibe coding — what each one's best at, and exactly when to reach for it.
          </p>
        </div>

        {/* Card grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {models.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.name}
                className={`relative bg-[#161b22] border ${m.border} rounded-2xl p-6 hover:border-opacity-60 transition-colors`}
              >
                {m.highlight && (
                  <div className="absolute -top-3 right-6 bg-orange-500 text-black text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Best Default
                  </div>
                )}

                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${m.color} border ${m.border} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-6 h-6 ${m.accent}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-bold text-white mb-1">{m.name}</h2>
                    <span className={`inline-block text-xs px-2 py-0.5 rounded-full border ${m.badge}`}>
                      {m.bestAt}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">Use it for</div>
                    <p className="text-sm text-gray-300 leading-relaxed">{m.useFor}</p>
                  </div>
                  <div className="pt-3 border-t border-gray-800">
                    <div className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-1">Vendor positioning</div>
                    <p className="text-xs text-gray-400 leading-relaxed italic">{m.note}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick reference table */}
        <div className="mt-16 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-5">Quick Reference</h2>
          <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#0d1117] border-b border-gray-800">
                  <tr>
                    <th className="text-left px-5 py-3 text-gray-400 font-semibold">AI Model</th>
                    <th className="text-left px-5 py-3 text-gray-400 font-semibold">Best At</th>
                    <th className="text-left px-5 py-3 text-gray-400 font-semibold">Use It For</th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((m) => (
                    <tr key={m.name} className="border-b border-gray-800/60 last:border-0 hover:bg-white/[0.02]">
                      <td className="px-5 py-4 align-top">
                        <span className={`font-semibold ${m.accent}`}>{m.name}</span>
                      </td>
                      <td className="px-5 py-4 align-top text-gray-300">{m.bestAt}</td>
                      <td className="px-5 py-4 align-top text-gray-400">{m.useFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-12 max-w-3xl mx-auto text-center text-sm text-gray-500">
          Model behavior changes over time. Always test each model on your specific task — the "best" model is the one that gets your job done with the fewest retries.
        </div>

        {/* Related KodeBase resources */}
        <div className="mt-12 max-w-4xl mx-auto bg-[#161b22] border border-gray-800 rounded-2xl p-6">
          <h3 className="text-white font-bold text-lg mb-4 text-center">Build with the right prompts, too</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link to="/PromptLibrary" className="block bg-[#0d1117] border border-gray-800 rounded-xl p-5 hover:border-red-500/40 transition-colors">
              <div className="text-red-400 font-semibold text-sm mb-1 flex items-center gap-2">
                Free Prompt Library <ArrowRight className="w-4 h-4" />
              </div>
              <p className="text-gray-400 text-xs">Battle-tested prompts by Will Kode — copy, customize, ship.</p>
            </Link>
            <Link to="/services/prompt-packages" className="block bg-[#0d1117] border border-gray-800 rounded-xl p-5 hover:border-red-500/40 transition-colors">
              <div className="text-red-400 font-semibold text-sm mb-1 flex items-center gap-2">
                Prompt Packages <ArrowRight className="w-4 h-4" />
              </div>
              <p className="text-gray-400 text-xs">Pro-grade prompt systems for marketing, content, and growth.</p>
            </Link>
          </div>
        </div>

        {/* Prompted Academy CTA */}
        <div className="mt-16 max-w-6xl mx-auto">
          <a
            href="https://promptedacademy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-[#f5efe6] border border-[#e8dfd1] rounded-2xl p-8 md:p-10 hover:border-[#c97a35]/50 transition-colors group"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Logo */}
              <div className="shrink-0">
                <img
                  src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/dd1eca7ae_prompted-academy-dark-logo.png"
                  alt="Prompted Academy"
                  className="h-16 md:h-20 w-auto"
                />
              </div>

              {/* Text */}
              <div className="flex-1 text-center md:text-left">
                <div className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#c97a35] bg-[#c97a35]/10 border border-[#c97a35]/30 rounded-full px-3 py-1 mb-3">
                  Hands-On Training for AI App Builders
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#1a1410] mb-2 leading-tight">
                  Become an Expert <span className="text-[#c97a35] italic">Prompt Engineer</span>
                </h3>
                <p className="text-[#3d3530] text-sm md:text-base leading-relaxed">
                  Knowing which model to pick is half the battle. Learn how to actually <strong>structure prompts</strong> that get the results you want — taught by full-stack devs at Prompted Academy.
                </p>
              </div>

              {/* CTA button */}
              <div className="shrink-0">
                <span className="inline-flex items-center gap-2 bg-[#1a1410] hover:bg-black text-white font-semibold px-6 py-3 rounded-lg text-sm transition-colors group-hover:gap-3">
                  Start Free
                  <svg className="w-4 h-4 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}