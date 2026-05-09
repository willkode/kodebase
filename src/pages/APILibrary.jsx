import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import {
  Library, ArrowRight, Search, Copy, Check, Sparkles, Zap,
  Loader2, Star, Layers, BookOpen, Code2
} from "lucide-react";
import SEO from "@/components/SEO";
import SoftwareAppSchema from "@/components/seo/SoftwareAppSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { ROUTE_SEO } from "@/components/seo/seoConfig";

const FEATURES = [
  { icon: Layers, title: "Ready-to-paste prompts", desc: "Each prompt is pre-engineered for the API it targets — no rewriting required." },
  { icon: Code2, title: "Covers real integrations", desc: "Stripe, OpenAI, SendGrid, Twilio, Slack, and dozens more — categorized and searchable." },
  { icon: Sparkles, title: "Built for AI builders", desc: "Optimized for Base44, ChatGPT, Claude, Cursor, and any AI coding workflow." },
  { icon: BookOpen, title: "Always growing", desc: "New prompts are added regularly. Bookmark this page and check back often." },
];

export default function APILibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  const { data: prompts = [], isLoading } = useQuery({
    queryKey: ['apiPrompts'],
    queryFn: () => base44.entities.APIPrompt.list(),
  });

  const categories = useMemo(() => {
    const counts = prompts.reduce((acc, prompt) => {
      const cat = prompt.category || 'Uncategorized';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});
    return [
      { name: 'All', count: prompts.length },
      ...Object.entries(counts).map(([name, count]) => ({ name, count }))
    ];
  }, [prompts]);

  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      const matchesCategory = activeCategory === 'All' || prompt.category === activeCategory;
      const matchesSearch = prompt.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           prompt.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [prompts, activeCategory, searchQuery]);

  const featuredPrompts = useMemo(() => {
    return prompts.filter(p => p.is_featured).slice(0, 4);
  }, [prompts]);

  const handleCopy = (prompt) => {
    navigator.clipboard.writeText(prompt.prompts || '');
    setCopiedId(prompt.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const totalCount = prompts.length;

  return (
    <div className="bg-[#0a0e17] min-h-screen text-white">
      <SEO
        pageName="APILibrary"
        title={ROUTE_SEO.apiLibrary.title}
        description={ROUTE_SEO.apiLibrary.description}
        url="https://kodebase.us/APILibrary"
      />
      <SoftwareAppSchema
        name="API Library"
        description={ROUTE_SEO.apiLibrary.description}
        url="/APILibrary"
      />
      <BreadcrumbSchema items={ROUTE_SEO.apiLibrary.breadcrumbs} />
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
              <Library className="w-3.5 h-3.5 text-red-400" />
              <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
                Free Tool · No Signup Wall
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
              className="font-h2v2 text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[0.95] mb-6"
            >
              Stop wrestling with
              <br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                API integrations.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="font-h2v2 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              {totalCount > 0 ? `${totalCount}+ ` : ''}ready-to-use API prompts for Stripe, OpenAI, Slack, Twilio, and more. Copy, paste, ship faster.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-3 items-center justify-center"
            >
              <a href="#browse" className="w-full sm:w-auto">
                <button className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/45 hover:-translate-y-0.5 w-full">
                  <Zap className="w-4 h-4" />
                  Browse the Library
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </a>
              <Link to="/PromptLibrary" className="w-full sm:w-auto">
                <button className="inline-flex items-center justify-center gap-2 px-7 h-14 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full">
                  Explore Prompt Library
                </button>
              </Link>
            </motion.div>

            {/* Trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-gray-500"
            >
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span>100% free, forever</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-gray-800" />
              <div>Curated by Will Kode</div>
              <div className="hidden sm:block w-px h-4 bg-gray-800" />
              <div>Updated regularly</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="border-b border-gray-800/50 bg-[#0d1117]">
        <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              Why this library
            </div>
            <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              Skip the docs.<br />Ship the integration.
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

      {/* BROWSE — Search + categories + grid */}
      <section id="browse" className="relative border-b border-gray-800/50 scroll-mt-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-[1300px] mx-auto px-6 py-20 md:py-24">
          {/* Section header */}
          <div className="max-w-2xl mb-10 text-center mx-auto">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              Browse
            </div>
            <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              Find the prompt you need.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Search by name or filter by category. Click copy and paste into your AI tool.
            </p>
          </div>

          {/* Search bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder={`Search ${totalCount > 0 ? `${totalCount}+ ` : ''}API prompts...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#161b22] border border-gray-700 hover:border-gray-600 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-xl pl-12 pr-4 h-14 text-white placeholder-gray-500 focus:outline-none text-sm transition-colors"
              />
            </div>
          </div>

          {/* Category pills */}
          {categories.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`inline-flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-red-600 hover:bg-red-500 text-white border border-red-500 shadow-lg shadow-red-600/25'
                        : 'bg-[#161b22] hover:bg-[#1d242e] text-gray-300 hover:text-white border border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    {cat.name}
                    <span className={`text-xs ${isActive ? 'text-red-100' : 'text-gray-500'}`}>
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Featured prompts */}
          {activeCategory === 'All' && !searchQuery && featuredPrompts.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-5">
                <Star className="w-4 h-4 text-yellow-400" />
                <h3 className="font-h2v2 text-sm font-bold text-yellow-300 uppercase tracking-widest">
                  Featured
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {featuredPrompts.map((prompt, i) => (
                  <motion.div
                    key={prompt.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.15), ease: "easeOut" }}
                    className="group bg-gradient-to-br from-[#161b22] to-[#1a1410] border border-yellow-500/20 hover:border-yellow-500/50 rounded-2xl p-6 transition-all hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center flex-shrink-0">
                          <Star className="w-4 h-4 text-yellow-400" />
                        </div>
                        <h4 className="font-h2v2 text-base font-bold text-white leading-snug">
                          {prompt.title}
                        </h4>
                      </div>
                      <button
                        onClick={() => handleCopy(prompt)}
                        aria-label="Copy prompt"
                        className="flex-shrink-0 w-9 h-9 rounded-lg bg-white/5 hover:bg-red-500/20 border border-gray-800 hover:border-red-500/40 flex items-center justify-center text-gray-400 hover:text-red-300 transition-all"
                      >
                        {copiedId === prompt.id ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {prompt.description && (
                      <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">
                        {prompt.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-red-500/10 border border-red-500/20 text-red-300 text-xs font-semibold">
                        {prompt.category || 'Uncategorized'}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* All prompts */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-h2v2 text-sm font-bold text-gray-300 uppercase tracking-widest">
                {activeCategory === 'All' ? 'All Prompts' : activeCategory}
              </h3>
              {!isLoading && (
                <span className="text-xs text-gray-500">
                  {filteredPrompts.length} {filteredPrompts.length === 1 ? 'prompt' : 'prompts'}
                </span>
              )}
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <Loader2 className="w-8 h-8 animate-spin text-red-400 mb-3" />
                <span className="text-sm">Loading prompts...</span>
              </div>
            ) : filteredPrompts.length === 0 ? (
              <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-12 text-center">
                <Search className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-300 font-medium mb-1">No prompts found</p>
                <p className="text-sm text-gray-500">
                  Try a different search term or category.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPrompts.map((prompt, i) => (
                  <motion.div
                    key={prompt.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.2), ease: "easeOut" }}
                    className="group bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl p-5 transition-all hover:-translate-y-0.5 flex flex-col"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h4 className="font-h2v2 text-base font-bold text-white leading-snug line-clamp-2 min-w-0">
                        {prompt.title}
                      </h4>
                      <button
                        onClick={() => handleCopy(prompt)}
                        aria-label="Copy prompt"
                        className="flex-shrink-0 w-9 h-9 rounded-lg bg-white/5 hover:bg-red-500/20 border border-gray-800 hover:border-red-500/40 flex items-center justify-center text-gray-400 hover:text-red-300 transition-all"
                      >
                        {copiedId === prompt.id ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {prompt.description && (
                      <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-3 flex-1">
                        {prompt.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between gap-2 mt-auto">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-red-500/10 border border-red-500/20 text-red-300 text-xs font-semibold">
                        {prompt.category || 'Uncategorized'}
                      </span>
                      {copiedId === prompt.id && (
                        <span className="text-xs text-green-400 font-medium">Copied!</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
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
                <Sparkles className="w-3 h-3 text-red-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-300">
                  Need More?
                </span>
              </div>

              <h2 className="font-h2v2 text-3xl md:text-4xl font-bold text-white tracking-tight leading-[1.05] mb-4">
                Want a custom integration built?
              </h2>
              <p className="font-h2v2 text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-8 leading-relaxed">
                If you need a specific API wired up — Stripe webhooks, OAuth flows, or a custom service integration — I can build it for you.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/services/hire-me">
                  <button className="group inline-flex items-center justify-center gap-2 h-14 px-8 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/45 hover:-translate-y-0.5">
                    Hire Me to Build It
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