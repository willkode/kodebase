import React from "react";
import { motion } from "framer-motion";
import { Shield, Code, Bug, Wrench, Star, ExternalLink, CheckCircle2, Clock, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

const includes = [
  {
    title: "Security Check",
    icon: Shield,
    gradient: "from-red-500 to-orange-500",
    items: ["Common vulnerabilities", "Unsafe patterns", "Data exposure risks", "Auth and permission issues"]
  },
  {
    title: "Code Quality Check",
    icon: Code,
    gradient: "from-blue-500 to-cyan-500",
    items: ["Structural problems", "Maintainability issues", "Anti-patterns", "Scalability concerns"]
  },
  {
    title: "Debugging & Issue Review",
    icon: Bug,
    gradient: "from-purple-500 to-pink-500",
    items: ["Review all reported issues", "Identify additional issues", "Root cause analysis", "Performance bottlenecks"]
  },
  {
    title: "Actionable Fixes",
    icon: Wrench,
    gradient: "from-green-500 to-emerald-500",
    items: ["Clear explanations", "Step-by-step prompts", "Copy-paste solutions", "No vague advice"]
  }
];

const testimonials = [
  { name: "James K.", text: "Will found issues I never would have caught. The fix was done same day. Worth every penny." },
  { name: "Sarah M.", text: "My app was completely broken and I was stuck for days. One session with Will and everything was working perfectly." },
  { name: "David R.", text: "The security audit alone saved me from a huge mistake. Super thorough and actionable." },
  { name: "Emily T.", text: "Fast, professional, and actually fixed my problems instead of just pointing them out. Highly recommend." },
  { name: "Michael B.", text: "I was skeptical at first but the review uncovered 12 issues I had no idea existed. Great service." },
  { name: "Amanda L.", text: "Will explained everything in a way I could understand. My app runs 10x better now." },
];

export default function Base44er() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="Base44er" noindex />

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-24">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-red-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-orange-600/15 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full text-sm mb-8">
              <Zap className="w-4 h-4 text-red-400" />
              <span className="text-gray-200">Professional App Reviews & Debugging</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Base44</span>{" "}
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">ER</span>
            </h1>

            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Real human review from a full-stack developer with 27+ years of experience. 
              Not an AI audit — a thorough, hands-on look at your Base44 app.
            </p>

            {/* Pricing Cards */}
            <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
              {/* Review Only */}
              <div className="bg-[#161b22] border border-gray-700 rounded-2xl p-8 text-center">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Review Only</h3>
                <div className="text-5xl font-bold text-white mb-2">$50</div>
                <p className="text-sm text-gray-400 mb-6">Comprehensive review & report</p>
                <a href="https://kodeagency.us/base44er" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-white/10 border border-gray-600 text-white hover:bg-white/20 py-6 rounded-xl text-lg">
                    Get Reviewed
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>

              {/* Review + Fix */}
              <div className="relative bg-gradient-to-br from-red-600/20 to-orange-600/20 border border-red-500/40 rounded-2xl p-8 text-center">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
                    March Special
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-200 mb-2">Review + Fix</h3>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-2xl text-gray-500 line-through">$150</span>
                  <span className="text-5xl font-bold text-white">$50</span>
                </div>
                <p className="text-sm text-red-300 mb-6">Ends April 1st</p>
                <a href="https://kodeagency.us/base44er" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white py-6 rounded-xl text-lg shadow-lg shadow-red-500/25">
                    Get Reviewed & Fixed
                    <Zap className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Real human review</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>Fast turnaround</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-red-400" />
                <span>27+ years experience</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">What's Included in Every Review</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A comprehensive look at your Base44 app covering security, code quality, and actionable fixes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {includes.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-4">{item.title}</h3>
                <ul className="space-y-2">
                  {item.items.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Me */}
      <section className="py-24 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Why Me?</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 mb-16">
              <div className="space-y-4">
                {[
                  "Moderator for Base44 subreddit and Discord",
                  "Full-stack developer since 1997",
                  "27+ years building, shipping, breaking, and fixing production systems",
                  "Tested with 150+ Base44 users"
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{point}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <div className="bg-[#161b22] border border-gray-800 rounded-xl p-6">
                  <h4 className="font-semibold text-white mb-3">What This Is</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>✓ A fast, affordable way to sanity-check your app</li>
                    <li>✓ A second set of experienced eyes</li>
                    <li>✓ Useful when something "feels off" but you can't pinpoint why</li>
                  </ul>
                </div>
                <div className="bg-[#161b22] border border-gray-800 rounded-xl p-6">
                  <h4 className="font-semibold text-white mb-3">What This Isn't</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>✕ Not a replacement for long-term consulting</li>
                    <li>✕ Not a promise your app is "perfect" afterward</li>
                    <li>✕ Not an upsell funnel — no hidden tiers</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">What Clients Are Saying</h2>
            <p className="text-gray-400 text-lg">Real feedback from Base44 builders.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">"{t.text}"</p>
                <p className="text-white font-semibold text-sm">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-orange-900/20" />
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Your App Reviewed?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Catch problems early. Save hours of frustration. Ship better, safer apps.
            </p>
            <a href="https://kodeagency.us/base44er" target="_blank" rel="noopener noreferrer">
              <Button className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white px-10 py-6 text-lg rounded-xl font-semibold shadow-lg shadow-red-500/25">
                <ExternalLink className="w-5 h-5 mr-2" />
                Start Review Request
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}