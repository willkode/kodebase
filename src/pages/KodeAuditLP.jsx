import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, ShieldAlert, ShieldCheck, Github, Sparkles, ArrowRight, CheckCircle2, Zap, Code, Eye, Lock, FileCode, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const features = [
  {
    icon: ShieldAlert,
    title: 'RLS Security Scan',
    desc: 'Automatically analyze every entity\u2019s Row Level Security rules to find open endpoints, missing ownership checks, and privilege escalation risks.',
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
  },
  {
    icon: Github,
    title: 'Deep Code Review',
    desc: 'Connect your GitHub repo for AI-powered static analysis that finds security vulnerabilities, code quality issues, and product logic flaws.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
  {
    icon: Sparkles,
    title: 'AI Fix Prompts',
    desc: 'Get copy-paste ready fixes for every issue found. Context-aware suggestions powered by your actual codebase.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
  },
  {
    icon: Eye,
    title: 'Real-Time Progress',
    desc: 'Watch your audit run phase-by-phase — RLS scan, repo fetch, batched code review — all with live issue counts.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: Lock,
    title: 'Tenant & Ownership Checks',
    desc: 'Detects missing multi-tenant isolation, unprotected sensitive data, and self-editable role fields.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
  },
  {
    icon: FileCode,
    title: 'Saved Audit History',
    desc: 'Every scan is saved to your dashboard. Load previous results, rescan, or compare over time.',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },
];

const howItWorks = [
  { step: '1', title: 'Enter Credentials', desc: 'Paste your Base44 App ID and API key. Optionally add a public GitHub repo URL.' },
  { step: '2', title: 'Run the Audit', desc: 'KodeAudit scans every entity\u2019s RLS rules and, if a repo is provided, performs a deep AI code review.' },
  { step: '3', title: 'Review Findings', desc: 'Issues are categorized by severity — Critical, Warning, Info — with detailed abuse vectors and fix recommendations.' },
  { step: '4', title: 'Generate Fixes', desc: 'Unlock AI-generated, copy-paste ready RLS configurations and code changes tailored to your app.' },
];

const issueCategories = [
  { label: 'RLS Misconfig', color: 'bg-red-500/20 text-red-300 border-red-500/30' },
  { label: 'CRUD Exposure', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
  { label: 'Ownership Gaps', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  { label: 'Tenant Isolation', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
  { label: 'Privilege Escalation', color: 'bg-red-500/20 text-red-300 border-red-500/30' },
  { label: 'Sensitive Data', color: 'bg-pink-500/20 text-pink-300 border-pink-500/30' },
  { label: 'Audit Integrity', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  { label: 'Code Quality', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
];

export default function KodeAuditLP() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        title="KodeAudit — AI Security & Code Auditor for Base44 Apps"
        description="Scan your Base44 app for RLS misconfigurations, code vulnerabilities, and security gaps. Get AI-powered fix prompts in minutes."
      />

      {/* Hero */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        <div className="absolute top-10 left-10 w-80 h-80 bg-red-600/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-20 w-72 h-72 bg-purple-500/15 rounded-full blur-[100px]" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <Shield className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">AI-Powered App Auditor</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Kode</span>
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Audit</span>
            </h1>

            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              The most comprehensive security and code quality scanner for Base44 apps.
              Find RLS holes, code vulnerabilities, and get AI-generated fixes — all in one scan.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link to="/kodeaudit/tool">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-red-500/25">
                  <ShieldAlert className="w-5 h-5 mr-2" />
                  Run Free Audit
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button variant="outline" className="border-gray-600 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl bg-transparent">
                  How It Works
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {[
                { value: '8+', label: 'Issue Categories' },
                { value: '2', label: 'Scan Phases' },
                { value: '< 2min', label: 'Full Audit' },
                { value: 'FREE', label: 'RLS Scan' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What it catches */}
      <section className="py-20 bg-[#0d1117] border-t border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">What KodeAudit Catches</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              From open entity endpoints to hidden code vulnerabilities — nothing slips through.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-2xl mx-auto">
            {issueCategories.map((cat, i) => (
              <span key={i} className={`text-xs font-medium px-3 py-1.5 rounded-full border ${cat.color}`}>
                {cat.label}
              </span>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`bg-[#161b22] border ${f.border} rounded-xl p-6 hover:bg-[#1a2030] transition-colors`}
              >
                <div className={`w-10 h-10 rounded-lg ${f.bg} flex items-center justify-center mb-4`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">How It Works</h2>
            <p className="text-gray-400 max-w-lg mx-auto">Four steps to a fully audited Base44 app.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            {howItWorks.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex gap-5"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-phase visual */}
      <section className="py-20 bg-[#0d1117] border-t border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            <div className="bg-[#161b22] border border-red-500/20 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center mb-5">
                <ShieldAlert className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Phase 1: RLS Security Scan</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Instantly scans every entity schema for misconfigured access rules, open CRUD operations, missing ownership enforcement, tenant isolation gaps, and privilege escalation vectors.
              </p>
              <div className="flex items-center gap-2 text-xs">
                <span className="bg-green-500/20 text-green-300 border border-green-500/30 px-2 py-0.5 rounded-full font-bold">FREE</span>
                <span className="text-gray-500">No GitHub required</span>
              </div>
            </div>
            <div className="bg-[#161b22] border border-purple-500/20 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-5">
                <Github className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Phase 2: Deep Code Review</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                AI-driven analysis of your full codebase — pages, components, backend functions, and entity usage. Finds vulnerabilities that schema-only scans miss.
              </p>
              <div className="flex items-center gap-2 text-xs">
                <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full font-bold">+ GITHUB</span>
                <span className="text-gray-500">Public repo required</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-orange-900/20" />
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/15 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Don't ship blind.
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-xl mx-auto">
            Run a KodeAudit before your next deployment and know exactly where your app is exposed.
          </p>
          <Link to="/kodeaudit/tool">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-10 py-6 text-lg rounded-xl font-semibold shadow-lg shadow-red-500/20">
              <ShieldAlert className="w-5 h-5 mr-2" />
              Start Free Audit
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}