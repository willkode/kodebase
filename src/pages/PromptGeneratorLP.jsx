import React from "react";
import { Wand2, Brain, Target, FileCode, Zap, Sparkles, Layers, CheckSquare } from "lucide-react";
import { createPageUrl } from "@/utils";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const goToTool = () => window.location.href = createPageUrl("PromptEngine");

const items = [
  { icon: Brain, title: "AI-Optimized Prompts", desc: "Generate prompts that get the best results from AI coding assistants." },
  { icon: Target, title: "Context-Aware", desc: "Includes relevant context, constraints, and requirements for your use case." },
  { icon: FileCode, title: "Multi-Platform Support", desc: "Optimized for Base44, Lovable, Bolt.new, Cursor, and more." },
  { icon: Zap, title: "Instant Generation", desc: "Go from vague idea to production-ready prompt in seconds." },
  { icon: Sparkles, title: "Variant Generation", desc: "Get multiple prompt versions to test and compare." },
  { icon: Layers, title: "Prompt Library", desc: "Save and reuse your best prompts." },
  { icon: CheckSquare, title: "Quality Analysis", desc: "Auto-score for clarity, specificity, and effectiveness." },
  { icon: Wand2, title: "Three Modes", desc: "Expert, Guided, and Single Prompt Generator." },
];

export default function PromptGeneratorLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="PromptGeneratorLP" title="Prompt Engine — Generate Perfect Dev Prompts" />

      <ServiceHero
        badge="AI-Powered Prompt Generation"
        badgeIcon={Wand2}
        headline="Generate perfect prompts"
        highlightedText="every time"
        subheadline="Stop wasting time crafting the perfect prompt. Prompt Engine uses AI to generate optimized, context-rich prompts that get you exactly the code you need."
        priceCallout="Free — Unlimited Prompt Generation"
        buttons={[
          { label: "Generate a Prompt", onClick: goToTool },
          { label: "How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What You Get" items={items} />

      <ServiceBestFit items={[
        "Developers using AI coding assistants daily",
        "Vibe coders who want consistent results",
        "Teams standardizing prompt workflows",
        "Base44 and Lovable builders",
        "Anyone shipping AI-generated code",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Describe what you're building", desc: "Plain English, no technical jargon required." },
          { title: "Pick your mode", desc: "Expert for speed, Guided for assistance, or Single Prompt for quick wins." },
          { title: "Select your platform", desc: "Tailor the output for Base44, Cursor, Claude, or any AI tool." },
          { title: "Get your prompt", desc: "Copy-paste ready with full context and constraints." },
          { title: "Save and iterate", desc: "Store your best prompts in the library for reuse." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "Which AI tools does this work with?", a: "All of them. Prompts can be optimized for ChatGPT, Claude, Cursor, Base44, Lovable, Bolt.new, and more." },
        { q: "Is it free?", a: "Yes. Unlimited prompt generation at no cost." },
        { q: "Can I save and reuse prompts?", a: "Yes. All generated prompts can be saved to your Prompt Library." },
        { q: "Does it analyze prompt quality?", a: "Yes. Every generated prompt is auto-scored for clarity and effectiveness." },
      ]} />

      <ServiceCTA
        headline="Ready to master AI prompts?"
        subheadline="Stop struggling with prompt engineering. Let AI do the heavy lifting."
        buttons={[
          { label: "Launch Prompt Engine", onClick: goToTool },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}