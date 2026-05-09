import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { trackEvent } from "@/components/GoogleAnalytics";
import {
  Sparkles, Zap, ArrowRight, Loader2, Lock, ShieldCheck,
  Layers, RefreshCw, Code, Wand2
} from "lucide-react";
import PEResults from "@/components/prompt-engine/PEResults";
import SEO from "@/components/SEO";
import SoftwareAppSchema from "@/components/seo/SoftwareAppSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { ROUTE_SEO } from "@/components/seo/seoConfig";

const FEATURES = [
  { icon: Sparkles, title: "Context-aware", desc: "Engine reads your idea and builds a prompt with role, task, constraints, and output format." },
  { icon: Layers, title: "Tool-optimized", desc: "Pick your target — Base44, ChatGPT, Claude, or Cursor — and get tool-specific structure." },
  { icon: RefreshCw, title: "Iterate fast", desc: "Don't like the result? Tweak your idea and regenerate in seconds. No credit limits." },
  { icon: Code, title: "Code-aware", desc: "Knows programming patterns, edit boundaries, and how to write prompts that produce shippable code." },
];

const STEPS = [
  { num: "01", title: "Describe what you want", desc: "Type your goal in plain English. The engine doesn't need a perfect brief — just intent." },
  { num: "02", title: "Pick your AI tool", desc: "Choose Base44, ChatGPT, Claude, Cursor, or general. The engine adapts the structure to fit." },
  { num: "03", title: "Copy the engineered prompt", desc: "Get a structured, ready-to-paste prompt that produces dramatically better output." },
];

const TOOL_OPTIONS = [
  { id: "general", label: "General" },
  { id: "base44", label: "Base44" },
  { id: "chatgpt", label: "ChatGPT" },
  { id: "claude", label: "Claude" },
  { id: "cursor", label: "Cursor" },
];

export default function PromptEngine() {
  const [idea, setIdea] = useState("");
  const [targetTool, setTargetTool] = useState("general");
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const isLoggedIn = !!user;

  const handleGenerate = async () => {
    setError("");

    if (!isLoggedIn) {
      base44.auth.redirectToLogin();
      return;
    }

    const trimmed = idea.trim();
    if (!trimmed) {
      setError("Please describe what you want to build.");
      return;
    }
    if (trimmed.length < 10) {
      setError("Add a bit more detail so the engine can build a real prompt.");
      return;
    }

    setSubmitting(true);
    setResult(null);

    try {
      try {
        trackEvent("tool_started", {
          tool_name: "Prompt Engine",
          tool_id: "prompt_engine",
          target_tool: targetTool,
        });
      } catch (_e) { /* non-blocking */ }

      const res = await base44.functions.invoke("engineerPrompt", {
        idea: trimmed,
        target_tool: targetTool,
      });

      if (res.data?.error) {
        setError(res.data.error);
      } else if (res.data?.result) {
        setResult(res.data.result);
        try {
          trackEvent("tool_completed", {
            tool_name: "Prompt Engine",
            tool_id: "prompt_engine",
            target_tool: targetTool,
          });
        } catch (_e) { /* non-blocking */ }

        setTimeout(() => {
          const el = document.getElementById("pe-results");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      } else {
        setError("Generation failed. Please try again.");
      }
    } catch (e) {
      setError(e?.response?.data?.error || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen text-white">
      <SEO
        pageName="PromptEngine"
        title={ROUTE_SEO.promptEngine.title}
        description={ROUTE_SEO.promptEngine.description}
        url="https://kodebase.us/PromptEngine"
      />
      <SoftwareAppSchema
        name="Prompt Engine"
        description={ROUTE_SEO.promptEngine.description}
        url="/PromptEngine"
      />
      <BreadcrumbSchema items={ROUTE_SEO.promptEngine.breadcrumbs} />
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`.font-h2v2 { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }`}</style>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-[1300px] mx-auto px-6 pt-20 md:pt-28 pb-20 md:pb-24">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 rounded-full bg-red-500/10 border border-red-500/30"
            >
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
                Free Tool · Sign In to Generate
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
              className="font-h2v2 text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[0.95] mb-6"
            >
              From rough idea to
              <br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                production-grade prompt.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="font-h2v2 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Describe what you want. Pick your AI tool. Get a structured, ready-to-paste prompt that actually works — in seconds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-3 items-center justify-center"
            >
              <a href="#engine" className="w-full sm:w-auto">
                <button className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/45 hover:-translate-y-0.5 w-full">
                  <Zap className="w-4 h-4" />
                  Build a Prompt
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </a>
              <a href="#how-it-works" className="w-full sm:w-auto">
                <button className="inline-flex items-center justify-center gap-2 px-7 h-14 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full">
                  See how it works
                </button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-gray-500"
            >
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span>Built by a Base44 Expert</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-gray-800" />
              <div>Unlimited generations</div>
              <div className="hidden sm:block w-px h-4 bg-gray-800" />
              <div>Tool-specific output</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="border-b border-gray-800/50 scroll-mt-20">
        <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              How it works
            </div>
            <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              Three steps. Zero guesswork.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              You bring the intent. The engine handles the structure, role, constraints, and output format.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 md:gap-5">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.05, 0.15), ease: "easeOut" }}
                className="group relative bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl p-6 md:p-7 transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <span className="font-h2v2 text-base font-bold text-red-300">
                      {s.num.split('')[1]}
                    </span>
                  </div>
                  <span className="font-h2v2 text-3xl font-bold text-gray-700 group-hover:text-red-500/40 transition-colors">
                    {s.num}
                  </span>
                </div>
                <h3 className="font-h2v2 text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="border-b border-gray-800/50 bg-[#0d1117]">
        <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              What you get
            </div>
            <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              Engineered output.<br />Not template fluff.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.35, delay: Math.min(i * 0.05, 0.15), ease: "easeOut" }}
                  className="group bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
                >
                  <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="font-h2v2 text-base font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGINE — working tool */}
      <section id="engine" className="relative border-b border-gray-800/50 scroll-mt-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="max-w-3xl mx-auto"
          >
            <div className="text-center mb-8">
              <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
                Build your prompt
              </div>
              <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
                Describe it. Generate it.
              </h2>
              <p className="font-h2v2 text-lg text-gray-400 leading-relaxed max-w-xl mx-auto">
                The engine turns rough intent into a structured, copy-ready prompt for your AI tool of choice.
              </p>
            </div>

            <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 md:p-8">
              {/* Tool selector */}
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-3">
                Target AI tool
              </label>
              <div className="flex flex-wrap gap-2 mb-6">
                {TOOL_OPTIONS.map((opt) => {
                  const isActive = targetTool === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTargetTool(opt.id)}
                      disabled={submitting}
                      className={`inline-flex items-center px-4 h-10 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-red-600 hover:bg-red-500 text-white border border-red-500 shadow-lg shadow-red-600/25'
                          : 'bg-[#0d1117] hover:bg-[#1d242e] text-gray-300 hover:text-white border border-gray-800 hover:border-gray-700'
                      } ${submitting ? 'opacity-60 cursor-not-allowed' : ''}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Idea textarea */}
              <label
                htmlFor="idea-input"
                className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-3"
              >
                What do you want to build?
              </label>
              <textarea
                id="idea-input"
                className="w-full bg-[#0d1117] border border-gray-700 hover:border-gray-600 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none min-h-[180px] resize-none transition-colors text-sm leading-relaxed"
                placeholder="Example: A landing page hero for a SaaS that helps freelancers send invoices. Should feel premium, conversion-focused, with a clear primary CTA."
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                maxLength={4000}
                disabled={submitting}
              />
              <div className="flex items-center justify-between mt-2 text-[11px] text-gray-500">
                <span>{idea.length} / 4000</span>
                <span>Be specific — better input = better output</span>
              </div>

              {error && (
                <div className="mt-4 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-sm text-red-300">
                  {error}
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={submitting}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 h-14 bg-red-600 hover:bg-red-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/45 hover:-translate-y-0.5"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Engineering your prompt...
                  </>
                ) : isLoggedIn ? (
                  <>
                    <Wand2 className="w-4 h-4" />
                    Generate Prompt
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Sign in to Generate
                  </>
                )}
              </button>

              <p className="text-[11px] text-gray-500 text-center mt-4">
                Free to use. Unlimited generations.
              </p>
            </div>

            {/* Results */}
            {result && (
              <div id="pe-results" className="mt-8 scroll-mt-20">
                <PEResults result={result} />
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* CROSS-SELL */}
      <section className="relative">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative max-w-3xl mx-auto rounded-3xl border border-gray-800 bg-[#0d1117] overflow-hidden"
          >
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative p-8 md:p-12 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full bg-red-500/10 border border-red-500/30">
                <ShieldCheck className="w-3 h-3 text-red-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-300">
                  100% Free
                </span>
              </div>

              <h2 className="font-h2v2 text-3xl md:text-4xl font-bold text-white tracking-tight leading-[1.05] mb-4">
                Want to score the prompts you write?
              </h2>
              <p className="font-h2v2 text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-8 leading-relaxed">
                Pair the Engine with the Prompt Analyzer to grade and refine — or browse 100+ pre-built prompts in the Prompt Library.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/PromptAnalyzer">
                  <button className="group inline-flex items-center justify-center gap-2 h-14 px-8 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/45 hover:-translate-y-0.5">
                    Try Prompt Analyzer
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </Link>
                <Link to="/PromptLibrary">
                  <button className="inline-flex items-center justify-center gap-2 h-14 px-7 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all">
                    Browse Prompt Library
                  </button>
                </Link>
              </div>

              <p className="text-xs text-gray-500 mt-6">
                Built by Will Kode · 30-year developer · Base44 Expert
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}