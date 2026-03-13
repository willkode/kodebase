import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bug, Shield, Code, Wrench, CheckCircle2, ArrowRight, Zap, FileText } from "lucide-react";
import SEO from "@/components/SEO";
import { base44 } from "@/api/base44Client";

export default function ERService() {
  const [formData, setFormData] = useState({ name: "", email: "", appUrl: "", plan: "", details: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.integrations.Core.SendEmail({
      to: "will@kodeagency.us",
      subject: `ER Service Request — ${formData.plan} — ${formData.name}`,
      body: `Name: ${formData.name}\nEmail: ${formData.email}\nApp URL: ${formData.appUrl}\nPlan: ${formData.plan}\nDetails: ${formData.details}`
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="ERService" title="Base44 ER Service — App Audit & Fix" />

      {/* Hero */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-8">
              <Bug className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">Professional App Audit</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Base44 </span>
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">ER Service</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              A thorough audit of your Base44 app — find every issue, get a detailed report with prompts to fix them, and optionally have Will fix everything for you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-8 text-center">
              <FileText className="w-8 h-8 text-orange-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-300 mb-2">Audit Only</h3>
              <div className="text-5xl font-bold text-white mb-2">$50</div>
              <p className="text-sm text-gray-400 mb-6">Full audit + report with fix prompts</p>
              <ul className="space-y-2 text-left">
                {["Complete app review", "All issues identified", "Detailed report", "Copy-paste fix prompts"].map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" /><span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative bg-gradient-to-br from-red-600/20 to-orange-600/20 border border-red-500/40 rounded-2xl p-8 text-center">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">Most Popular</span>
              </div>
              <Wrench className="w-8 h-8 text-red-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-200 mb-2">Audit + Fix</h3>
              <div className="text-5xl font-bold text-white mb-2">$125</div>
              <p className="text-sm text-red-300 mb-6">$50 audit + $75 fix add-on</p>
              <ul className="space-y-2 text-left">
                {["Everything in Audit Only", "Will fixes all issues found", "Same-day turnaround", "Verified working after fix"].map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" /><span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What's Covered */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What the Audit Covers</h2>
          <div className="grid sm:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Shield, title: "Security", desc: "Vulnerabilities, data exposure, auth issues" },
              { icon: Code, title: "Code Quality", desc: "Structure, anti-patterns, maintainability" },
              { icon: Bug, title: "Bug Hunting", desc: "All reported + hidden issues found" },
              { icon: Wrench, title: "Fix Prompts", desc: "Copy-paste prompts to resolve every issue" },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#161b22] border border-gray-800 rounded-xl p-6 text-center">
                <item.icon className="w-8 h-8 text-red-400 mx-auto mb-3" />
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Request Form */}
      <section className="py-20" id="request">
        <div className="container mx-auto px-6">
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-white text-center mb-8">Request an Audit</h2>
            {submitted ? (
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Request Sent!</h3>
                <p className="text-gray-300">Will will review your request and get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8">
                <Input placeholder="Your Name" className="bg-[#0d1117] border-gray-700 text-white" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                <Input type="email" placeholder="Your Email" className="bg-[#0d1117] border-gray-700 text-white" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                <Input placeholder="App URL" className="bg-[#0d1117] border-gray-700 text-white" value={formData.appUrl} onChange={(e) => setFormData({ ...formData, appUrl: e.target.value })} required />
                <Select value={formData.plan} onValueChange={(v) => setFormData({ ...formData, plan: v })}>
                  <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white"><SelectValue placeholder="Select Plan" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="audit">Audit Only ($50)</SelectItem>
                    <SelectItem value="audit-fix">Audit + Fix ($125)</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea placeholder="Describe any known issues or concerns..." className="bg-[#0d1117] border-gray-700 text-white min-h-[120px]" value={formData.details} onChange={(e) => setFormData({ ...formData, details: e.target.value })} />
                <Button type="submit" disabled={submitting} className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold">
                  {submitting ? "Sending..." : "Submit Request"} <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}