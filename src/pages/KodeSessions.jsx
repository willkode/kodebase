import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Video, Clock, Zap, CheckCircle2, ArrowRight, Calendar, Users, Star } from "lucide-react";
import SEO from "@/components/SEO";
import { base44 } from "@/api/base44Client";

export default function KodeSessions() {
  const [formData, setFormData] = useState({ name: "", email: "", sessionType: "", hours: "", details: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await base44.integrations.Core.SendEmail({
      to: "will@kodeagency.us",
      subject: `Kode Session Request — ${formData.sessionType} — ${formData.name}`,
      body: `Name: ${formData.name}\nEmail: ${formData.email}\nSession Type: ${formData.sessionType}\nHours: ${formData.hours}\nDetails: ${formData.details}`
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="KodeSessions" title="Kode Sessions — Live 1-on-1 with Will Kode" />

      {/* Hero */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-purple-600/20 border border-purple-500/30 rounded-full px-4 py-2 mb-8">
              <Video className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Live 1-on-1 Sessions</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Kode </span>
              <span className="bg-gradient-to-r from-purple-400 to-red-400 bg-clip-text text-transparent">Sessions</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Book live 1-on-1 sessions with Will Kode. Get hands-on help building, debugging, or architecting your Base44 app.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Hourly */}
            <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-8 text-center">
              <Clock className="w-8 h-8 text-purple-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-300 mb-2">Hourly Sessions</h3>
              <div className="text-5xl font-bold text-white mb-2">$75</div>
              <p className="text-sm text-gray-400 mb-6">per hour · book in blocks</p>
              <ul className="space-y-2 text-left mb-6">
                {["Flexible scheduling", "Screen share + live coding", "Build, debug, or architect", "Book as many hours as you need"].map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Retainer */}
            <div className="relative bg-gradient-to-br from-purple-600/20 to-red-600/20 border border-purple-500/40 rounded-2xl p-8 text-center">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-gradient-to-r from-purple-500 to-red-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">Best Value</span>
              </div>
              <Calendar className="w-8 h-8 text-red-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-200 mb-2">Monthly Retainer</h3>
              <div className="text-5xl font-bold text-white mb-2">$50</div>
              <p className="text-sm text-red-300 mb-6">per hour · 10 hr minimum / month</p>
              <ul className="space-y-2 text-left mb-6">
                {["Save $25/hr vs hourly rate", "Priority scheduling", "Ongoing project support", "Dedicated weekly time slots"].map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What to Expect</h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Users, title: "1-on-1 Live", desc: "Direct screen share sessions. No recordings, no group calls — just you and Will." },
              { icon: Zap, title: "Hands-On Help", desc: "We build together. Debugging, architecture, features — whatever you need." },
              { icon: Star, title: "30+ Years Exp", desc: "Full-stack developer since '97. You're getting real production experience." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-[#161b22] border border-gray-800 rounded-xl p-6 text-center">
                <item.icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20" id="book">
        <div className="container mx-auto px-6">
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-white text-center mb-8">Book a Session</h2>
            {submitted ? (
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Request Sent!</h3>
                <p className="text-gray-300">Will will reach out to confirm your session within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 bg-[#161b22] border border-gray-800 rounded-xl p-8">
                <Input placeholder="Your Name" className="bg-[#0d1117] border-gray-700 text-white" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                <Input type="email" placeholder="Your Email" className="bg-[#0d1117] border-gray-700 text-white" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                <Select value={formData.sessionType} onValueChange={(v) => setFormData({ ...formData, sessionType: v })}>
                  <SelectTrigger className="bg-[#0d1117] border-gray-700 text-white"><SelectValue placeholder="Session Type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">Hourly Session ($75/hr)</SelectItem>
                    <SelectItem value="retainer">Monthly Retainer ($50/hr, 10hr min)</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Estimated Hours" type="number" min="1" className="bg-[#0d1117] border-gray-700 text-white" value={formData.hours} onChange={(e) => setFormData({ ...formData, hours: e.target.value })} required />
                <Textarea placeholder="What do you need help with?" className="bg-[#0d1117] border-gray-700 text-white min-h-[120px]" value={formData.details} onChange={(e) => setFormData({ ...formData, details: e.target.value })} required />
                <Button type="submit" disabled={submitting} className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg font-semibold">
                  {submitting ? "Sending..." : "Request Session"} <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}