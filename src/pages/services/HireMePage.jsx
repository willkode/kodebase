import React from "react";
import { Rocket, Code, Users, Zap, Wrench, Shield, Sparkles, Monitor, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceForm from "@/components/services/ServiceForm";
import { trackEvent } from "@/components/GoogleAnalytics";
import { Button } from "@/components/ui/button";

const scrollToForm = () => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });

const helpWith = [
  { icon: Code, title: "Custom App Builds", desc: "Full-stack apps from scratch" },
  { icon: Wrench, title: "Architecture Cleanup", desc: "Restructure messy codebases" },
  { icon: Zap, title: "Feature Development", desc: "Build specific features fast" },
  { icon: Monitor, title: "Debugging & Rescue", desc: "Fix broken or stuck projects" },
  { icon: Sparkles, title: "Advanced Prompts", desc: "Complex AI prompt systems" },
  { icon: Shield, title: "Security Hardening", desc: "Lock down your app properly" },
  { icon: Rocket, title: "Product Strategy", desc: "Plan your build before you code" },
  { icon: Users, title: "UI & Workflow", desc: "Refine user experience and flows" },
];

const formFields = [
  { name: "full_name", label: "Full Name", placeholder: "Your full name", required: true },
  { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com", required: true },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "(555) 555-5555" },
  { name: "company_name", label: "Company Name", placeholder: "Company (optional)" },
  { name: "project_name", label: "Project Name", placeholder: "What's the project called?", required: true },
  { name: "project_type", label: "Project Type", type: "select", placeholder: "Select project type", options: [
    { value: "new-build", label: "New Build" },
    { value: "feature-add", label: "Feature Addition" },
    { value: "bug-fix", label: "Bug Fix / Rescue" },
    { value: "architecture", label: "Architecture Cleanup" },
    { value: "security", label: "Security Hardening" },
    { value: "other", label: "Other" },
  ]},
  { name: "needs_strategy_or_build", label: "Strategy, Build, or Both?", type: "select", placeholder: "Select one", options: [
    { value: "strategy", label: "Strategy only" },
    { value: "build", label: "Build only" },
    { value: "both", label: "Both" },
  ]},
  { name: "budget_range", label: "Budget Range", type: "select", placeholder: "Select budget", options: [
    { value: "under-1k", label: "Under $1,000" },
    { value: "1k-5k", label: "$1,000 – $5,000" },
    { value: "5k-10k", label: "$5,000 – $10,000" },
    { value: "10k-plus", label: "$10,000+" },
    { value: "not-sure", label: "Not sure yet" },
  ]},
  { name: "timeline", label: "Timeline", type: "select", placeholder: "Select timeline", options: [
    { value: "asap", label: "ASAP" },
    { value: "1-2-weeks", label: "1–2 weeks" },
    { value: "1-month", label: "1 month" },
    { value: "flexible", label: "Flexible" },
  ]},
  { name: "project_description", label: "Project Description", type: "textarea", placeholder: "Describe your project — what do you need built?", required: true, fullWidth: true },
  { name: "links_or_docs", label: "Links, Docs, or References", type: "textarea", placeholder: "Links, docs, mockups, or reference materials", fullWidth: true },
  { name: "notes", label: "Anything Else?", type: "textarea", placeholder: "Extra context, questions, or notes", fullWidth: true },
];

export default function HireMePage() {
  React.useEffect(() => {
    try {
      trackEvent('view_item', {
        currency: 'USD',
        items: [{
          item_name: 'Hire Me',
          item_category: 'service',
          item_id: 'hire-me',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white overflow-hidden">
      <SEO pageName="HireMe" title="Hire Will Kode for Custom Projects" />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Hire Will Kode — Custom Projects",
        "description": "Custom development work, advanced fixes, scoped builds, architecture cleanup, and AI integrations from a 30-year developer.",
        "provider": { "@id": "https://kodebase.us/#organization" },
        "serviceType": "Custom Software Development",
        "areaServed": "Worldwide",
        "url": "https://kodebase.us/services/hire-me"
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" },
          { "@type": "ListItem", "position": 3, "name": "Hire Me", "item": "https://kodebase.us/services/hire-me" }
        ]
      }} />

      {/* Premium Hero */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
        {/* Ambient Background */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-500/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-red-500/5 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-2 mb-8"
            >
              <Rocket className="w-4 h-4 text-red-400" />
              <span className="text-sm font-semibold text-red-300">Custom Development</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="text-white">Custom projects built by a</span>
              <br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                30-year developer
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed"
            >
              Need custom help beyond audits and live sessions? Tell me what you're building and I'll quote the work. From MVPs to architecture cleanup, I handle complex projects end-to-end.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <button
                onClick={scrollToForm}
                className="group inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-600/40 hover:-translate-y-1"
              >
                Request a Quote
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={scrollToForm}
                className="group inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                Tell Me About Your Project
              </button>
            </motion.div>

            {/* Price Callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-5 py-3 backdrop-blur-sm"
            >
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <span className="text-gray-200">
                <span className="font-semibold text-white">Custom Quote</span> — Tailored to your scope & timeline
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What I Help With - Redesigned */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">What I Help With</h2>
            <p className="text-gray-400 text-lg">From full-stack builds to specialized fixes, here's what I tackle.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {helpWith.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="group bg-gradient-to-br from-white/8 to-white/3 border border-white/10 hover:border-red-500/40 rounded-xl p-6 transition-all duration-300 hover:bg-red-500/10 hover:shadow-lg hover:shadow-red-500/10 hover:-translate-y-2"
                >
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500/30 transition-colors">
                    <Icon className="w-6 h-6 text-red-400" />
                  </div>
                  <h3 className="font-bold text-white mb-2 group-hover:text-red-300 transition-colors">{item.title}</h3>
                  <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Stats - Premium Redesign */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/3 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
          >
            30 Years of{" "}
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Proven Results
            </span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { value: "30+", label: "Years Experience", icon: "📅" },
              { value: "130+", label: "Apps Built", icon: "🚀" },
              { value: "500+", label: "Clients Served", icon: "👥" },
              { value: "16+", label: "Years Marketing", icon: "📈" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-gradient-to-br from-white/8 to-white/3 border border-white/10 hover:border-red-500/40 rounded-2xl p-8 text-center transition-all duration-300 hover:bg-red-500/10 hover:shadow-lg hover:shadow-red-500/10 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-orange-500/0 group-hover:from-red-500/5 group-hover:to-orange-500/5 transition-all duration-300" />
                <div className="relative">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent mb-3">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm font-medium group-hover:text-gray-300 transition-colors">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Fit Section */}
      <ServiceBestFit items={[
        "Ongoing project work",
        "Complex builds",
        "Larger fixes",
        "Teams needing expert help",
        "Founders who need hands-on guidance",
      ]} />

      {/* Process Steps - Enhanced */}
      <section className="relative py-20 md:py-28">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">How It Works</h2>
            <p className="text-gray-400 text-lg">A straightforward process from inquiry to delivery.</p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {[
              { title: "Submit your project details", desc: "Fill out the intake form with everything you need." },
              { title: "Will reviews the scope", desc: "Assessment of requirements and feasibility." },
              { title: "If it's a fit, we connect", desc: "Schedule a call or move straight to quote." },
              { title: "Proposal and timeline shared", desc: "Clear scope, pricing, and delivery timeline." },
              { title: "Work begins", desc: "Kick off development once approved." },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6 pb-8 last:pb-0"
              >
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-600 text-white font-bold text-lg">
                    {i + 1}
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 pt-1">
                  <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                </div>

                {/* Connector Line */}
                {i < 4 && (
                  <div className="absolute left-[26px] top-[60px] w-0.5 h-20 bg-gradient-to-b from-red-600 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <ServiceForm
        title="Request a Quote"
        subtitle="Tell me about your project and I'll get back to you within 48 hours with next steps."
        serviceType="Hire Me"
        fields={formFields}
        thankYouPath="/services/thank-you/inquiry"
        accentClass="bg-red-600 hover:bg-red-500"
        twoColumn
      />

      {/* FAQ Section */}
      <section className="relative py-20 md:py-28">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Common Questions</h2>
            <p className="text-gray-400 text-lg">Everything you need to know about working together.</p>
          </motion.div>

          <ServiceFAQ items={[
            { q: "What types of projects do you take?", a: "Web apps, MVPs, SaaS products, internal tools, AI integrations, security hardening, and architecture cleanup." },
            { q: "How soon do you respond?", a: "Typically within 48 hours for quote requests." },
            { q: "Do you offer fixed quotes?", a: "Yes, for well-defined scope. For exploratory work, I offer hourly Kode Sessions first." },
            { q: "Can I start with a session first?", a: "Absolutely. Many clients start with a Kode Session to define scope before moving to a full project." },
            { q: "Do you work with agencies?", a: "Yes. I work with agencies, founders, and teams of all sizes." },
          ]} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 md:py-28">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to ship something great?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Send over your project details and I'll get back to you with next steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={scrollToForm}
                className="group inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-600/40 hover:-translate-y-1"
              >
                Request a Quote
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => window.location.href = "/services/kode-sessions"}
                className="group inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                Book a Kode Session Instead
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}