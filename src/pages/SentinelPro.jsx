import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Shield, Zap, CheckCircle2, ArrowRight, Lock, Eye, Server } from "lucide-react";
import SEO from "@/components/SEO";
import { base44 } from "@/api/base44Client";

export default function SentinelPro() {
  const [formData, setFormData] = useState({ name: "", email: "", appUrl: "", details: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.integrations.Core.SendEmail({
      to: "will@kodeagency.us",
      subject: `Sentinel Pro Request — ${formData.name}`,
      body: `Name: ${formData.name}\nEmail: ${formData.email}\nApp URL: ${formData.appUrl}\nDetails: ${formData.details}`
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="SentinelPro" title="Sentinel Pro — Custom Setup + Security Audit" />

      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-8">
              <Shield className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-300">Premium Security Package</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Sentinel </span>
              <span className="bg-gradient-to-r from-red-400 to-purple-400 bg-clip-text text-transparent">Pro</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Get a fully customized Sentinel security system set up for your app, plus a comprehensive security audit — all done by Will Kode.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-lg mx-auto">
            <div className="relative bg-gradient-to-br from-red-600/20 to-purple-600/20 border border-red-500/40 rounded-2xl p-10 text-center">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-gradient-to-r from-red-500 to-purple-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">All-In-One</span>
              </div>
              <Shield className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-200 mb-2">Sentinel Pro Package</h3>
              <div className="text-6xl font-bold text-white mb-2">$250</div>
              <p className="text-sm text-red-300 mb-8">One-time fee</p>
              <ul className="space-y-3 text-left max-w-sm mx-auto">
                {[
                  "Full security audit of your app",
                  "Custom Sentinel agent setup",
                  "Console app configured for you",
                  "Protected entities defined",
                  "Entity automations wired up",
                  "Allowlists & ignore rules set",
                  "Email alerts configured",
                  "All security issues fixed",
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" /><span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What's Included</h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Shield, title: "Custom Sentinel Setup", desc: "Fully configured agent, console, automations, and monitoring tailored to your app." },
              { icon: Eye, title: "Security Audit", desc: "Deep review of permissions, auth, data exposure, and backend vulnerabilities." },
              { icon: Lock, title: "All Issues Fixed", desc: "Every vulnerability found during the audit is patched and verified." },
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

      {/* Form */}
      <section className="py-20" id="request">
        <div className="container mx-auto px-6">
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-white text-center mb-8">Get Sentinel Pro</h2>
            {submitted ? (
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Request Sent!</h3>
                <p className="text-gray-300">Will will reach out to get started within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8">
                <Input placeholder="Your Name" className="bg-[#0d1117] border-gray-700 text-white" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                <Input type="email" placeholder="Your Email" className="bg-[#0d1117] border-gray-700 text-white" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                <Input placeholder="App URL" className="bg-[#0d1117] border-gray-700 text-white" value={formData.appUrl} onChange={(e) => setFormData({ ...formData, appUrl: e.target.value })} required />
                <Textarea placeholder="Tell us about your app and any specific needs..." className="bg-[#0d1117] border-gray-700 text-white min-h-[120px]" value={formData.details} onChange={(e) => setFormData({ ...formData, details: e.target.value })} />
                <Button type="submit" disabled={submitting} className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-semibold">
                  {submitting ? "Sending..." : "Request Sentinel Pro"} <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}