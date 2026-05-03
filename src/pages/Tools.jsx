import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Rocket,
  Bug,
  BookOpen,
  BarChart3,
  Wand2,
  Shield,
  ScanSearch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const tools = [
  { icon: Rocket, title: "MVP Studio", desc: "AI-powered control center for mapping ideas, generating tasks, reviewing code, and creating perfect dev prompts.", price: "Pro", cta: "Learn More", path: createPageUrl("MVPStudioLP") },
  { icon: Bug, title: "Code Review", desc: "Connect your GitHub repo and get instant AI-powered code reviews. Security, performance, architecture — all analyzed in seconds.", price: "Free", cta: "Learn More", path: createPageUrl("CodeQualityReviewerLP") },
  { icon: BookOpen, title: "API Library", desc: "500+ ready-to-use API integration prompts. Stop writing from scratch — start with battle-tested templates.", price: "Free", cta: "Learn More", path: createPageUrl("APILibraryLP") },
  { icon: BarChart3, title: "Prompt Analyzer", desc: "Score your prompts across 8 quality dimensions and get actionable suggestions for better AI results.", price: "Free", cta: "Learn More", path: createPageUrl("PromptAnalyzerLP") },
  { icon: Wand2, title: "Prompt Engine", desc: "Generate context-rich prompts optimized for ChatGPT, Claude, or any AI coding assistant.", price: "Free", cta: "Learn More", path: createPageUrl("PromptGeneratorLP") },
  { icon: Shield, title: "KodeAudit", desc: "Scan your Base44 app for RLS misconfigurations, code vulnerabilities, and security gaps. Get AI-powered fix prompts.", price: "Free", cta: "Run Audit", path: "/kodeaudit" },
  { icon: ScanSearch, title: "Sentinel", desc: "Real-time security monitoring for your Base44 app. Watch for abuse, role escalation, and suspicious activity.", price: "Free", cta: "Learn More", path: createPageUrl("Sentinel") },
];

const guidePairs = [
  { need: "Need to plan your next MVP?", answer: "MVP Studio", path: createPageUrl("MVPStudioLP") },
  { need: "Want AI to review your code?", answer: "Code Review", path: createPageUrl("CodeQualityReviewerLP") },
  { need: "Need ready-to-use API integrations?", answer: "API Library", path: createPageUrl("APILibraryLP") },
  { need: "Want to improve your AI prompts?", answer: "Prompt Analyzer", path: createPageUrl("PromptAnalyzerLP") },
  { need: "Need to generate perfect dev prompts?", answer: "Prompt Engine", path: createPageUrl("PromptGeneratorLP") },
  { need: "Worried about app security?", answer: "KodeAudit", path: "/kodeaudit" },
  { need: "Want ongoing security monitoring?", answer: "Sentinel", path: createPageUrl("Sentinel") },
];

const faqItems = [
  { q: "Are these tools really free?", a: "Yes. Code Review, API Library, Prompt Analyzer, Prompt Engine, KodeAudit, and Sentinel are all free. MVP Studio is our Pro tool." },
  { q: "Do I need a Base44 account?", a: "Most tools are optimized for Base44 apps, but Prompt Analyzer, Prompt Engine, and API Library work with any platform." },
  { q: "Which tool should I start with?", a: "If you're planning a new app, start with MVP Studio. If you have an existing app, run Code Review or KodeAudit first." },
  { q: "Can I use these on other platforms?", a: "Prompt tools and API Library are platform-agnostic. Code Review works with any GitHub repo. KodeAudit and Sentinel are Base44-specific." },
  { q: "Do the tools integrate with each other?", a: "Yes. MVP Studio ties everything together — maps, tasks, prompts, and code review — in one connected workflow." },
];

export default function Tools() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white">
      <SEO pageName="Tools" />

      <ServiceHero
        badge="AI-Powered Developer Tools"
        badgeIcon={Sparkles}
        headline="Your complete"
        highlightedText="AI toolkit"
        subheadline="From idea to launch, our AI-powered toolkit helps you plan, build, and ship quality software in record time."
        priceCallout="6 Tools Free · Pro Tool Available"
        buttons={[
          { label: "Browse All Tools", onClick: () => document.getElementById("tools-grid")?.scrollIntoView({ behavior: "smooth" }) },
          { label: "How It Works", onClick: () => document.getElementById("workflow")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <section className="py-16" id="tools-grid">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {tools.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-2xl p-6 flex flex-col hover:border-slate-300 dark:hover:border-gray-700 transition-colors shadow-sm dark:shadow-none"
              >
                <t.icon className="w-8 h-8 text-red-700 dark:text-red-400 mb-4" />
                <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-2">{t.title}</h3>
                <p className="text-slate-700 dark:text-gray-400 text-sm mb-4 flex-1">{t.desc}</p>
                <p className="text-slate-900 dark:text-gray-200 font-semibold text-sm mb-4">{t.price}</p>
                <Link to={t.path}>
                  <Button className="w-full bg-slate-100 border border-slate-300 text-slate-900 hover:bg-slate-200 dark:bg-white/10 dark:border-white/20 dark:text-white dark:hover:bg-white/20">
                    {t.cta} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 dark:bg-[#0d1117]">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-10">Which Tool Is Right for You?</h2>
          <div className="space-y-3">
            {guidePairs.map((g, i) => (
              <Link to={g.path} key={i} className="flex items-center justify-between bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-xl px-6 py-4 hover:border-slate-300 dark:hover:border-gray-700 transition-colors group shadow-sm dark:shadow-none">
                <span className="text-slate-700 dark:text-gray-300 text-sm">{g.need}</span>
                <span className="text-red-700 dark:text-red-400 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  {g.answer} <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div id="workflow">
        <ServiceProcess
          title="From idea to launch"
          steps={[
            { title: "Plan", desc: "Map your MVP visually with AI guidance." },
            { title: "Generate", desc: "AI creates your tasks and dev prompts." },
            { title: "Build", desc: "Use prompts to code with any AI assistant." },
            { title: "Review", desc: "AI analyzes your code for issues." },
            { title: "Ship", desc: "Launch with confidence and monitor live." },
          ]}
        />
      </div>

      <ServiceFAQ items={faqItems} />

      <ServiceCTA
        headline="Ready to build something amazing?"
        subheadline="Start with any free tool — or unlock the full MVP Studio workflow."
        buttons={[
          { label: "Browse All Tools", onClick: () => document.getElementById("tools-grid")?.scrollIntoView({ behavior: "smooth" }) },
          { label: "Try KodeAudit Free", onClick: () => window.location.href = "/kodeaudit" },
        ]}
      />

      {/* Power-user direct tool links */}
      <section className="pb-20 -mt-4 bg-white dark:bg-transparent">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-white dark:bg-[#161b22] border border-slate-200 dark:border-gray-800 rounded-2xl p-6 text-center shadow-sm dark:shadow-none">
            <p className="text-slate-700 dark:text-gray-300 text-sm mb-3">Already know what you need? Jump straight in:</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
              <Link to="/kodeaudit/tool" className="text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-semibold">Run KodeAudit →</Link>
              <span className="text-slate-400 dark:text-gray-700">·</span>
              <Link to="/PromptLibrary" className="text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-semibold">Browse Prompt Library →</Link>
              <span className="text-slate-400 dark:text-gray-700">·</span>
              <Link to="/learn/ai-llm-guide" className="text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-semibold">AI LLM Guide →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}