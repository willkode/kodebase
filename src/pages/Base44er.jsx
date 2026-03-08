import React from "react";
import { motion } from "framer-motion";
import { Shield, Code, Bug, Wrench, Star, ExternalLink, CheckCircle2, Clock, Zap, Terminal, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import TerminalPanel from "@/components/base44er/TerminalPanel";
import PlanCard from "@/components/base44er/PlanCard";

const includes = [
  {
    title: "Security Check",
    icon: Shield,
    prompt: "scan security --surface app",
    items: ["Common vulnerabilities", "Unsafe patterns", "Data exposure risks", "Auth and permission issues"]
  },
  {
    title: "Code Quality Check",
    icon: Code,
    prompt: "analyze code --quality",
    items: ["Structural problems", "Maintainability issues", "Anti-patterns", "Scalability concerns"]
  },
  {
    title: "Debugging & Issue Review",
    icon: Bug,
    prompt: "trace issues --deep",
    items: ["Review all reported issues", "Identify additional issues", "Root cause analysis", "Performance bottlenecks"]
  },
  {
    title: "Actionable Fixes",
    icon: Wrench,
    prompt: "output fixes --clear",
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

const credibility = [
  "Moderator for Base44 subreddit and Discord",
  "Full-stack developer since 1997",
  "27+ years building, shipping, breaking, and fixing production systems",
  "Tested with 150+ Base44 users"
];

export default function Base44er() {
  return (
    <div className="min-h-screen bg-[#020604] text-white">
      <SEO pageName="Base44er" />

      <section className="relative overflow-hidden border-b border-[#11301f] bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.08),transparent_32%),linear-gradient(180deg,#031008_0%,#020604_100%)] pt-24 pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(34,197,94,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.12)_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.18)_50%,transparent_100%)] bg-[length:100%_5px] opacity-20" />

        <div className="container relative mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-6xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1f3a2e] bg-[#07110c] px-4 py-2 text-sm text-[#d2f8df]">
              <Terminal className="h-4 w-4 text-[#7ee787]" />
              <span>Terminal-grade app review service</span>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
              <TerminalPanel title="session: base44-er" prompt="boot review-suite --platform base44">
                <div className="space-y-6">
                  <div>
                    <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-[#7ee787]">Live diagnostic session</p>
                    <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
                      Base44 <span className="text-[#7ee787]">ER</span>
                    </h1>
                  </div>

                  <p className="max-w-2xl text-base leading-8 text-gray-200 md:text-xl">
                    Real human review from a full-stack developer with 27+ years of experience. Not an AI audit — a thorough, hands-on look at your Base44 app.
                  </p>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#1f3a2e] bg-black/25 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm text-[#7ee787]"><CheckCircle2 className="h-4 w-4" />Human review</div>
                      <p className="text-sm leading-6 text-gray-300">Experienced eyes on the actual problems in your app.</p>
                    </div>
                    <div className="rounded-xl border border-[#1f3a2e] bg-black/25 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm text-[#7ee787]"><Clock className="h-4 w-4" />Fast turnaround</div>
                      <p className="text-sm leading-6 text-gray-300">Designed to help you move quickly instead of staying stuck.</p>
                    </div>
                    <div className="rounded-xl border border-[#1f3a2e] bg-black/25 p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm text-[#7ee787]"><Shield className="h-4 w-4" />27+ years</div>
                      <p className="text-sm leading-6 text-gray-300">Production experience across building, breaking, and fixing systems.</p>
                    </div>
                  </div>
                </div>
              </TerminalPanel>

              <TerminalPanel title="output.log" prompt="tail -f service-summary.log">
                <div className="space-y-4 font-mono text-sm leading-7 text-gray-300">
                  <div><span className="text-[#39d353]">[ok]</span> Review of app structure, logic, and security risks</div>
                  <div><span className="text-[#39d353]">[ok]</span> Clear breakdown of what is wrong and why</div>
                  <div><span className="text-[#39d353]">[ok]</span> Actionable fixes you can actually apply</div>
                  <div><span className="text-red-300">[hot]</span> March special for review + fix</div>
                  <div className="rounded-xl border border-[#1f3a2e] bg-black/30 p-4 text-[#d2f8df]">
                    <div className="mb-1 text-xs uppercase tracking-[0.3em] text-[#7ee787]">Use when</div>
                    <p>Your app feels off, something is broken, or you want experienced feedback before launch.</p>
                  </div>
                </div>
              </TerminalPanel>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <PlanCard
                title="Review Only"
                price="$50"
                description="Comprehensive review and report with clear findings."
                href="https://kodeagency.us/base44er"
                cta="Get Reviewed"
              />
              <PlanCard
                title="Review + Fix"
                price="$50"
                oldPrice="$150"
                note="Ends April 1st"
                description="Hands-on review plus direct help fixing the most important issues."
                href="https://kodeagency.us/base44er"
                cta="Get Reviewed & Fixed"
                featured
                badge="March Special"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-[#11301f] bg-[#030806] py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-[#7ee787]">Included modules</p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">What’s included in every review</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
              A practical look at your Base44 app covering security, code quality, debugging, and usable fixes.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {includes.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                viewport={{ once: true }}
              >
                <TerminalPanel title={item.title.toLowerCase()} prompt={item.prompt} className="h-full">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#245039] bg-[#0b1711] text-[#7ee787]">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-4 text-lg font-semibold text-white">{item.title}</h3>
                  <ul className="space-y-3">
                    {item.items.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-6 text-gray-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#7ee787]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </TerminalPanel>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#11301f] bg-[#020604] py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-[#7ee787]">Operator profile</p>
              <h2 className="text-3xl font-bold text-white md:text-4xl">Why work with me?</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <TerminalPanel title="credentials" prompt="cat operator_profile.txt">
                <div className="space-y-4">
                  {credibility.map((point, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-xl border border-[#173224] bg-black/20 p-4">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#7ee787]" />
                      <span className="text-gray-200">{point}</span>
                    </div>
                  ))}
                </div>
              </TerminalPanel>

              <div className="space-y-6">
                <TerminalPanel title="scope" prompt="cat what_this_is.md">
                  <ul className="space-y-3 text-sm leading-6 text-gray-200">
                    <li>✓ A fast, affordable way to sanity-check your app</li>
                    <li>✓ A second set of experienced eyes</li>
                    <li>✓ Useful when something feels off but you can’t pinpoint why</li>
                  </ul>
                </TerminalPanel>
                <TerminalPanel title="limits" prompt="cat what_this_is_not.md">
                  <ul className="space-y-3 text-sm leading-6 text-gray-200">
                    <li>✕ Not a replacement for long-term consulting</li>
                    <li>✕ Not a promise your app is perfect afterward</li>
                    <li>✕ Not an upsell funnel — no hidden tiers</li>
                  </ul>
                </TerminalPanel>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#11301f] bg-[#030806] py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-[#7ee787]">Client logs</p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">What clients are saying</h2>
            <p className="mt-4 text-lg text-gray-300">Real feedback from Base44 builders.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <TerminalPanel title="review.log" prompt={`echo \"${t.name}\"`} className="h-full">
                  <div className="mb-4 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#facc15] text-[#facc15]" />
                    ))}
                  </div>
                  <p className="mb-4 text-sm leading-7 text-gray-200">“{t.text}”</p>
                  <p className="font-mono text-sm uppercase tracking-[0.25em] text-[#7ee787]">{t.name}</p>
                </TerminalPanel>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#020604_0%,#07110c_100%)] py-20">
        <div className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(34,197,94,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.16)_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="container relative mx-auto px-6">
          <div className="mx-auto max-w-4xl">
            <TerminalPanel title="deploy" prompt="open review-request --priority high">
              <div className="text-center">
                <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">Ready to get your app reviewed?</h2>
                <p className="mx-auto mb-8 max-w-2xl text-lg leading-8 text-gray-200 md:text-xl">
                  Catch problems early. Save hours of frustration. Ship better, safer apps.
                </p>
                <a href="https://kodeagency.us/base44er" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-red-600 px-8 text-white hover:bg-red-700">
                    <ExternalLink className="mr-2 h-5 w-5" />
                    Start Review Request
                  </Button>
                </a>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-[#d2f8df]">
                  <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#7ee787]" /> Real human review</span>
                  <span className="inline-flex items-center gap-2"><ArrowRight className="h-4 w-4 text-[#7ee787]" /> Clear next steps</span>
                  <span className="inline-flex items-center gap-2"><Zap className="h-4 w-4 text-[#7ee787]" /> Fast help when you need it</span>
                </div>
              </div>
            </TerminalPanel>
          </div>
        </div>
      </section>
    </div>
  );
}