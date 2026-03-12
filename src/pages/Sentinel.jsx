import React, { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Copy, Check, ChevronRight, AlertTriangle, Eye, Bell, Lock, Zap, Server, UserX, Database, Code2, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import SEO from "@/components/SEO";
import SentinelPromptBlock from "@/components/sentinel/SentinelPromptBlock";
import SentinelConsolePromptBlock from "@/components/sentinel/SentinelConsolePromptBlock";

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
  { level: "CRITICAL", color: "bg-red-500", textColor: "text-red-400", desc: "Active breach, privilege escalation, cross-tenant access" },
  { level: "HIGH", color: "bg-orange-500", textColor: "text-orange-400", desc: "Confirmed unauthorized write or strong abuse signal" },
  { level: "MEDIUM", color: "bg-yellow-500", textColor: "text-yellow-400", desc: "Suspicious pattern, not fully confirmed" },
  { level: "LOW", color: "bg-blue-500", textColor: "text-blue-400", desc: "Anomaly worth logging" },
];

export default function Sentinel() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white" style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}>
      <link href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      <SEO pageName="Sentinel" title="Base44 Sentinel — Intrusion Detection & Security Monitoring" description="AI-powered security monitoring for your Base44 apps. Detect unauthorized access, privilege escalation, and suspicious activity automatically." />

      {/* Hero */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-[150px]" />

        <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.3em] font-bold text-red-400 border border-red-500/30 bg-red-500/5 rounded-full mb-6">
              <Shield className="w-3 h-3" /> Super Agent Prompt
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="text-white">Base44 </span>
            <span className="text-red-500">Sentinel</span>
          </motion.h1>

          <motion.p
            className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          >
            A complete Intrusion Detection &amp; Security Monitoring System for Base44 apps.
            Paste the prompt into your Base44 agent and Sentinel will monitor your apps for unauthorized access, privilege escalation, bulk abuse, and more.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
            <a href="#get-prompt">
              <Button className="bg-red-600 hover:bg-red-500 text-white px-10 py-6 text-base font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-red-500/25">
                Get the Prompt
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* What Sentinel Detects */}
      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-4">
            <span className="text-white">8 Threat Patterns </span>
            <span className="text-red-500">Detected</span>
          </h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-12">
            Sentinel evaluates every entity event and backend function call against these threat models in real time.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {THREAT_PATTERNS.map((t, i) => (
              <motion.div
                key={t.title}
                className="bg-[#0f1524] border border-white/5 rounded-xl p-5 hover:border-red-500/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <t.icon className="w-6 h-6 text-red-400 mb-3" />
                <h3 className="text-white font-bold text-sm mb-2">{t.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Severity Model */}
      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-12">
            <span className="text-white">Severity </span>
            <span className="text-red-500">Classification</span>
          </h2>
          <div className="space-y-4">
            {SEVERITY_LEVELS.map((s) => (
              <div key={s.level} className="flex items-center gap-4 bg-[#0f1524] border border-white/5 rounded-lg p-4">
                <div className={`w-3 h-3 rounded-full ${s.color} flex-shrink-0`} />
                <div>
                  <span className={`font-bold text-sm ${s.textColor}`}>{s.level}</span>
                  <p className="text-gray-400 text-xs mt-0.5">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-12">
            <span className="text-white">How It </span>
            <span className="text-red-500">Works</span>
          </h2>
          <div className="space-y-6">
            {[
              { step: "01", title: "Build the Sentinel Console", desc: "Copy the console prompt and paste it into your Base44 app builder to generate a full security dashboard.", link: true },
              { step: "02", title: "Copy the Sentinel Agent Prompt", desc: "Sign up for free and copy the complete Sentinel agent specification below." },
              { step: "03", title: "Create a Base44 Agent", desc: "In your Base44 app, create a new agent named 'Sentinel' and paste the prompt as the agent instructions." },
              { step: "04", title: "Configure Your Apps", desc: "Tell Sentinel which apps to monitor, set your owner email, and define your allowlisted users." },
              { step: "05", title: "Set Up Entity Automations", desc: "Create entity automations that trigger on create/update/delete for your protected entities." },
              { step: "06", title: "Get Alerts Automatically", desc: "Sentinel evaluates events in real time, logs security events, and emails you for HIGH and CRITICAL threats." },
            ].map((s) => (
              <div key={s.step} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-sm">
                  {s.step}
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm mb-1">{s.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{s.desc}</p>
                  {s.link && (
                    <Link to={createPageUrl("SentinelConsole")} className="inline-flex items-center gap-1.5 mt-2 text-xs text-red-400 hover:text-red-300 font-bold uppercase tracking-wider">
                      <Monitor className="w-3.5 h-3.5" /> View Console & Get Prompt <ChevronRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get the Prompts */}
      <section id="get-prompt" className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-4">
            <span className="text-white">Get the </span>
            <span className="text-red-500">Sentinel Prompts</span>
          </h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-10 text-sm">
            Two prompts to set up Sentinel: one builds the console UI, the other powers the SuperAgent.
          </p>

          <div className="space-y-10">
            {/* Prompt #1 — Console */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-xs">1</span>
                <div>
                  <h3 className="text-white font-bold text-sm uppercase tracking-wide">Console Prompt</h3>
                  <p className="text-gray-500 text-xs">Paste into your Base44 app builder to generate the full security dashboard.</p>
                </div>
              </div>
              <SentinelConsolePromptBlock />
            </div>

            {/* Prompt #2 — SuperAgent */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-xs">2</span>
                <div>
                  <h3 className="text-white font-bold text-sm uppercase tracking-wide">SuperAgent Prompt</h3>
                  <p className="text-gray-500 text-xs">Paste into a Base44 Agent to power Sentinel's intrusion detection and alerting.</p>
                </div>
              </div>
              <SentinelPromptBlock />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}