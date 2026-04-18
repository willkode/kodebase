import React from "react";
import { BarChart3, Target, Shield, DollarSign, Zap, Check, Sparkles, AlertTriangle } from "lucide-react";
import { createPageUrl } from "@/utils";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const goToTool = () => window.location.href = createPageUrl("PromptAnalyzer");

const items = [
  { icon: Target, title: "Quality Scoring", desc: "Composite score across 8 key dimensions: clarity, control, reusability, and more." },
  { icon: Shield, title: "Safety Detection", desc: "Identify potential risks, bias, and safety issues before deployment." },
  { icon: DollarSign, title: "Cost Optimization", desc: "Reduce token usage and costs with intelligent suggestions." },
  { icon: Zap, title: "Performance Insights", desc: "Understand how your prompts perform and why." },
  { icon: Check, title: "Optimization Suggestions", desc: "Actionable recommendations to improve every prompt." },
  { icon: Sparkles, title: "Variant Generation", desc: "Get multiple prompt versions to test." },
  { icon: AlertTriangle, title: "Risk & Bias Flags", desc: "Catch problematic patterns before they hit production." },
  { icon: BarChart3, title: "Export Reports", desc: "Share analysis reports with your team." },
];

export default function PromptAnalyzerLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="PromptAnalyzerLP" title="Prompt Analyzer — Optimize Your AI Prompts" />

      <ServiceHero
        badge="Prompt Quality Analysis"
        badgeIcon={BarChart3}
        headline="Optimize your prompts"
        highlightedText="for better results"
        subheadline="Analyze your AI prompts across 8 quality dimensions. Get safety checks, cost estimates, and optimization suggestions to maximize your AI investment."
        priceCallout="Free — Analyze Unlimited Prompts"
        buttons={[
          { label: "Analyze My Prompt", onClick: goToTool },
          { label: "How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What You Get" items={items} />

      <ServiceBestFit items={[
        "Developers refining their AI prompts",
        "Teams standardizing prompt quality",
        "Builders cutting LLM costs",
        "Anyone getting inconsistent AI results",
        "Power users of ChatGPT, Claude, or Gemini",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Paste your prompt", desc: "Drop any prompt into the analyzer." },
          { title: "AI evaluates 8 dimensions", desc: "Clarity, control, safety, efficiency, and more." },
          { title: "Review your score", desc: "See exactly where your prompt falls short." },
          { title: "Apply suggestions", desc: "Get actionable, AI-generated improvements." },
          { title: "Re-test and iterate", desc: "Refine until your score is where you want it." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "What are the 8 dimensions?", a: "Clarity, Control, Reusability, Efficiency, Determinism, Faithfulness, Style, and Safety." },
        { q: "Does it support every AI model?", a: "Yes. Cost estimates adjust based on the target model (GPT, Claude, Gemini, etc.)." },
        { q: "Is my prompt stored?", a: "No. Prompts are analyzed in memory and never retained." },
        { q: "Can I save my best prompts?", a: "Yes. Saved prompts flow into the Prompt Library for reuse." },
      ]} />

      <ServiceCTA
        headline="Ready to perfect your prompts?"
        subheadline="Get instant analysis and actionable improvements in seconds."
        buttons={[
          { label: "Analyze Now", onClick: goToTool },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}