import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Shield, ChevronRight, AlertTriangle, Eye, Lock, Server,
  UserX, Database, Code2, ArrowRight, Sparkles, Zap, Bell
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import SoftwareAppSchema from "@/components/seo/SoftwareAppSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { ROUTE_SEO } from "@/components/seo/seoConfig";
import SentinelPromptsSection from "@/components/sentinel/SentinelPromptsSection";
import SuperAgentFeatures from "@/components/sentinel/SuperAgentFeatures";
import SensitiveTargets from "@/components/sentinel/SensitiveTargets";
import ConsoleOverview from "@/components/sentinel/ConsoleOverview";
import WebhookEndpoints from "@/components/sentinel/WebhookEndpoints";
import EmailAlertPreview from "@/components/sentinel/EmailAlertPreview";
import SentinelAnalystLauncher from "@/components/agents/launchers/SentinelAnalystLauncher";

const THREAT_PATTERNS = [
  { icon: Lock, title: "Unauthorized Entity Writes", desc: "Detects creates, updates, or deletes by unauthenticated or unpermitted actors on protected entities." },
  { icon: UserX, title: "Suspicious Signups", desc: "Flags disposable emails, fake usernames, burst signups, and malformed identity patterns." },
  { icon: Database, title: "Bulk Data Abuse", desc: "Catches actors creating too many records in short time windows across monitored entities." },
  { icon: Shield, title: "Admin Entity Tampering", desc: "Alerts when non-admin actors write to User, Settings, Config, Permissions, Roles, or other sensitive entities." },
  { icon: Code2, title: "Backend Function Abuse", desc: "Monitors for repeated calls to privileged endpoints, brute-force parameter testing, and rate abuse." },
  { icon: Eye, title: "Schema Probing", desc: "Flags junk test payloads, placeholder values, type mismatches, and exploratory field attempts." },
  { icon: AlertTriangle, title: "Privilege Escalation", desc: "Detects attempts to modify role, is_admin, permissions, tenant_id, owner_id, or other security-sensitive fields." },
  { icon: Server, title: "Cross-Tenant Drift", desc: "Catches records written with tenant, company, or owner scope that doesn't match the actor's allowed scope." },
];

const SEVERITY_LEVELS = [
  { level: "CRITICAL", dot: "bg-red-500", text: "text-red-300", border: "border-red-500/30", bg: "bg-red-500/5", desc: "Active breach, privilege escalation, cross-tenant access" },
  { level: "HIGH", dot: "bg-orange-500", text: "text-orange-300", border: "border-orange-500/30", bg: "bg-orange-500/5", desc: "Confirmed unauthorized write or strong abuse signal" },
  { level: "MEDIUM", dot: "bg-yellow-500", text: "text-yellow-300", border: "border-yellow-500/30", bg: "bg-yellow-500/5", desc: "Suspicious pattern, not fully confirmed" },
  { level: "LOW", dot: "bg-blue-500", text: "text-blue-300", border: "border-blue-500/30", bg: "bg-blue-500/5", desc: "Anomaly worth logging" },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Build the Sentinel Console", desc: "Copy the console prompt and paste it into a new Base44 app to generate a full security dashboard with 6 pages." },
  { step: "02", title: "Enable Service Token", desc: "In Console app settings, generate a Service Token so the Super Agent can write SecurityEvents, MonitoredApps, and more without login." },
  { step: "03", title: "Copy the Super Agent Prompt", desc: "Sign up below and copy the complete Sentinel agent specification." },
  { step: "04", title: "Create a Base44 Agent", desc: "In the app you want to protect, create an agent named 'Sentinel' and paste the Super Agent prompt." },
  { step: "05", title: "Provide Console App ID & Webhooks", desc: "When Sentinel asks, provide the Console App ID and webhook endpoint URLs so it knows where to push data." },
  { step: "06", title: "Configure Protected Entities", desc: "Tell Sentinel which apps and entities to monitor, set your owner email, and define your allowlisted users." },
  { step: "07", title: "Set Up Entity Automations", desc: "Create entity automations that trigger on create/update/delete for your protected entities." },
  { step: "08", title: "Get Alerts Automatically", desc: "Sentinel evaluates events in real time, logs to the Console, and emails you for HIGH and CRITICAL threats." },
];

export default function Sentinel() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <Helmet>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </Helmet>
      <style>{`.font-h2v2 { font-family: 'Inter Tight', system-ui, -apple-system, sans-serif; }`}</style>

      <SEO
        pageName="Sentinel"
        title={ROUTE_SEO.sentinel.title}
        description={ROUTE_SEO.sentinel.description}
        url="https://kodebase.us/Sentinel"
      />
      <SoftwareAppSchema
        name="Sentinel"
        description={ROUTE_SEO.sentinel.description}
        url="/Sentinel"
      />
      <BreadcrumbSchema items={ROUTE_SEO.sentinel.breadcrumbs} />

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
              <Shield className="w-3.5 h-3.5 text-red-400" />
              <span className="text-xs font-semibold text-red-300 tracking-wide uppercase">
                Free · Super Agent Prompt
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
              className="font-h2v2 text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[0.95] mb-6"
            >
              The security layer
              <br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Base44 forgot to ship.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="font-h2v2 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Sentinel is a complete intrusion detection &amp; monitoring system for Base44 apps. Drop a prompt in, get real-time alerts when someone tries to break in.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-3 items-center justify-center"
            >
              <a href="#get-prompt" className="w-full sm:w-auto">
                <button className="group inline-flex items-center justify-center gap-2 px-7 h-14 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/45 hover:-translate-y-0.5 w-full">
                  <Zap className="w-4 h-4" />
                  Get the Prompt — Free
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </a>
              <Link to="/services/sentinel-pro" className="w-full sm:w-auto">
                <button className="inline-flex items-center justify-center gap-2 px-7 h-14 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/15 hover:border-white/30 transition-all w-full">
                  <Shield className="w-4 h-4" />
                  Go Sentinel Pro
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
                <span>Built by a Base44 Expert</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-gray-800" />
              <div>Real-time alerts</div>
              <div className="hidden sm:block w-px h-4 bg-gray-800" />
              <div>8 threat patterns</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* THREAT PATTERNS */}
      <section className="border-b border-gray-800/50 bg-[#0d1117]">
        <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              What Sentinel Detects
            </div>
            <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              8 threat patterns.<br />Evaluated in real time.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Every entity event and backend function call is scored against these threat models the moment it happens.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {THREAT_PATTERNS.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.div
                  key={t.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.2), ease: "easeOut" }}
                  className="group bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
                >
                  <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="font-h2v2 text-base font-bold text-white mb-2">{t.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{t.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEVERITY MODEL */}
      <section className="border-b border-gray-800/50">
        <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              Severity Classification
            </div>
            <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              Four levels.<br />Two trigger an email.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Every event is scored. CRITICAL and HIGH alerts hit your inbox immediately. MEDIUM and LOW are logged to the Console for review.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
            {SEVERITY_LEVELS.map((s) => (
              <div
                key={s.level}
                className={`flex items-start gap-4 bg-[#161b22] border ${s.border} rounded-2xl p-5`}
              >
                <div className={`w-3 h-3 rounded-full ${s.dot} mt-1.5 flex-shrink-0`} />
                <div>
                  <div className={`font-h2v2 text-base font-bold ${s.text} mb-1`}>{s.level}</div>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Super Agent Capabilities — preserved sub-component */}
      <SuperAgentFeatures />

      {/* Detection Rules — preserved sub-component */}
      <SensitiveTargets />

      {/* Email Alert Format — preserved sub-component */}
      <EmailAlertPreview />

      {/* Console Overview — preserved sub-component */}
      <ConsoleOverview />

      {/* Webhook Endpoints — preserved sub-component */}
      <WebhookEndpoints />

      {/* HOW IT WORKS */}
      <section className="border-b border-gray-800/50">
        <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              Setup
            </div>
            <h2 className="font-h2v2 text-3xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-4">
              Eight steps to deploy.
            </h2>
            <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
              Copy a prompt, paste it into Base44, configure your monitored entities — Sentinel handles the rest.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-5">
            {HOW_IT_WORKS.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.15), ease: "easeOut" }}
                className="group bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl p-5 md:p-6 transition-all hover:-translate-y-0.5 flex gap-4"
              >
                <div className="flex-shrink-0">
                  <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <span className="font-h2v2 text-sm font-bold text-red-300">{s.step}</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-h2v2 text-base font-bold text-white mb-1.5">{s.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SENTINEL PRO CTA */}
      <section className="relative border-b border-gray-800/50">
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
                  Sentinel Pro
                </span>
              </div>

              <h2 className="font-h2v2 text-3xl md:text-4xl font-bold text-white tracking-tight leading-[1.05] mb-4">
                Don't want to set it up yourself?
              </h2>
              <p className="font-h2v2 text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-8 leading-relaxed">
                With Sentinel Pro, Will handles the entire setup — custom agent configuration, security audit, entity hardening, alert routing, and more. One-time $250.
              </p>

              <Link to="/services/sentinel-pro">
                <button className="group inline-flex items-center justify-center gap-2 h-14 px-8 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/45 hover:-translate-y-0.5">
                  <Shield className="w-4 h-4" />
                  Go Sentinel Pro
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </Link>

              <p className="text-xs text-gray-500 mt-5">
                One-time fee · Everything done for you
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* GET THE PROMPTS — preserved sub-component */}
      <SentinelPromptsSection />

      {/* RELATED — Security Audit */}
      <section className="border-t border-gray-800/50">
        <div className="max-w-[1300px] mx-auto px-6 py-12 md:py-16">
          <div className="max-w-3xl mx-auto bg-[#161b22] border border-gray-800 hover:border-red-500/40 rounded-2xl p-6 md:p-8 transition-colors">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="w-12 h-12 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                <Bell className="w-5 h-5 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-h2v2 text-lg font-bold text-white mb-1">
                  Already have an app live?
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Get a comprehensive review of your entities, RLS rules, and backend functions before going public.
                </p>
              </div>
              <Link
                to="/services/security-audit"
                className="inline-flex items-center gap-2 text-red-300 hover:text-red-200 font-semibold text-sm whitespace-nowrap"
              >
                Get a Security Audit
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <SentinelAnalystLauncher />
    </div>
  );
}