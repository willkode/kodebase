import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Rocket, CheckCircle2, ArrowRight, Code, Users, Zap, Star } from "lucide-react";
import SEO from "@/components/SEO";
import { base44 } from "@/api/base44Client";

export default function CustomProject() {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", budget: "", timeline: "", description: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.integrations.Core.SendEmail({
      to: "will@kodeagency.us",
      subject: `Custom Project Quote — ${formData.name}`,
      body: `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nBudget: ${formData.budget}\nTimeline: ${formData.timeline}\nDescription: ${formData.description}`
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="CustomProject" title="Hire Will Kode — Custom Projects" />

      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 rounded-full px-4 py-2 mb-8">
              <Rocket className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-300">Custom Development</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Hire </span>
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Will Kode</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Need a custom app, feature, or full project built? 30+ years experience, 130+ apps shipped. Let's talk about what you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What I Build */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What I Build</h2>
          <div className="grid sm:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Code, title: "Web Apps", desc: "Full-stack SaaS, dashboards, internal tools" },
              { icon: Rocket, title: "MVPs", desc: "Idea to launch fast — validated and working" },
              { icon: Users, title: "Integrations", desc: "APIs, automations, third-party connections" },
              { icon: Zap, title: "AI Features", desc: "LLM agents, AI workflows, smart automation" },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#161b22] border border-gray-800 rounded-xl p-6 text-center">
                <item.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-4xl mx-auto">
            {[
              { value: "30+", label: "Years Experience" },
              { value: "130+", label: "Apps Built" },
              { value: "500+", label: "Clients Served" },
              { value: "16+", label: "Years Marketing" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">{stat.value}</div>
                <div className="text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-20" id="quote">
        <div className="container mx-auto px-6">
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-white text-center mb-8">Get a Quote</h2>
            {submitted ? (
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Quote Request Sent!</h3>
                <p className="text-gray-300">Will will review your project and send a quote within 48 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8">
                <Input placeholder="Your Name" className="bg-[#0d1117] border-gray-700 text-white" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                <Input type="email" placeholder="Your Email" className="bg-[#0d1117] border-gray-700 text-white" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                <Input placeholder="Company (optional)" className="bg-[#0d1117] border-gray-700 text-white" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} />
                <Select value={formData.budget} onValueChange={(v) => setFormData({ ...formData, budget: v })}>
                  <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white"><SelectValue placeholder="Budget Range" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-1k">Under $1,000</SelectItem>
                    <SelectItem value="1k-5k">$1,000 – $5,000</SelectItem>
                    <SelectItem value="5k-10k">$5,000 – $10,000</SelectItem>
                    <SelectItem value="10k-plus">$10,000+</SelectItem>
                    <SelectItem value="not-sure">Not sure yet</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={formData.timeline} onValueChange={(v) => setFormData({ ...formData, timeline: v })}>
                  <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white"><SelectValue placeholder="Timeline" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asap">ASAP</SelectItem>
                    <SelectItem value="1-2-weeks">1–2 weeks</SelectItem>
                    <SelectItem value="1-month">1 month</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea placeholder="Describe your project — what do you need built?" className="bg-[#0d1117] border-gray-700 text-white min-h-[150px]" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
                <Button type="submit" disabled={submitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold">
                  {submitting ? "Sending..." : "Request Quote"} <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}