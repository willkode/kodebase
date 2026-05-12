import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "What makes you a Base44 Expert versus another AI builder?",
    a: "I've been full-stack since 1997 — 20+ years of production apps, 15+ years in marketing, and I've shipped 500+ projects. I'm a certified Base44 Expert, OG Partner, and Founding Ambassador. I know the platform's internals — RLS, entities, backend functions, agents, integrations — at the level needed to debug, secure, and scale real apps. Most builders prompt. I architect, audit, and ship production-ready systems.",
  },
  {
    q: "I already have a broken Base44 app. Can you fix it?",
    a: "Yes. I run an ER Service specifically for broken apps — failed flows, RLS misconfigurations, performance issues, messy entities, broken auth, prompt outputs producing wrong data. You get a written report grouped by severity plus every fix implemented directly in your app.",
  },
  {
    q: "Is my Base44 app actually secure?",
    a: "Probably not. Most Base44 apps I audit have at least one serious issue — exposed entities, weak RLS, admin-only functions callable by regular users, or unprotected backend endpoints. My Security Audit + Fix covers all of it: role enforcement, entity access rules, privilege escalation paths, backend function auth, and sensitive data exposure. Findings are patched in-app, not just listed in a PDF.",
  },
  {
    q: "Can you build a complete SaaS or AI app from scratch?",
    a: "Yes — that's the Hire Me service. Full architecture, AI integrations, payments, authentication, admin tooling, automations, and CRO-aware UX. I bring both the developer side (20+ years) and the marketing side (15+ years) so the app you launch is built to convert, not just function.",
  },
  {
    q: "How fast can you start, and how do you charge?",
    a: "Most one-off audits and ER work start within 3–5 business days. Larger custom projects are scoped and quoted up front — fixed pricing, not hourly surprises. Ongoing support is available via KodeCare (monthly retainer) or Sentinel Pro (24/7 security monitoring).",
  },
  {
    q: "Why hire you instead of a cheaper freelancer or AI builder?",
    a: "Cheap builders often cost more in the long run — broken architecture, insecure RLS, prompts that drift, and apps that can't scale past 50 users. I deliver production-ready systems backed by 30 years of shipping software. You're not paying for prompts. You're paying for execution, judgment, and code that doesn't break when real users show up.",
  },
];

function FaqItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="rounded-2xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all duration-200 overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-start gap-4 text-left p-6 md:p-7"
      >
        <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
          <HelpCircle className="w-5 h-5 text-red-400" />
        </div>
        <h3 className="flex-1 font-h2v2 text-base md:text-lg font-semibold text-white leading-snug pt-2">
          {q}
        </h3>
        <ChevronDown
          className={`w-5 h-5 text-gray-500 shrink-0 mt-2 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-red-400" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-6 md:px-7 pb-6 md:pb-7 -mt-1 pl-[72px] md:pl-[88px]">
          <p className="text-gray-400 leading-relaxed text-sm md:text-base">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function V2HireFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-b border-gray-800/50 bg-[#0d1117]">
      <div className="max-w-[1300px] mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-4">
            FAQ
          </div>
          <h2 className="font-h2v2 text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-5">
            What serious clients ask first.
          </h2>
          <p className="font-h2v2 text-lg text-gray-400 leading-relaxed">
            Straight answers. No sales fluff.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {FAQS.map((faq, idx) => (
            <FaqItem
              key={idx}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}