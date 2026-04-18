import React from "react";
import { Rocket, Map, CheckSquare, Bug, Sparkles, Code, Target, Layers } from "lucide-react";
import { createPageUrl } from "@/utils";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const goToTool = () => window.location.href = createPageUrl("MVPVault");

const items = [
  { icon: Map, title: "MVP Mapping", desc: "Describe your product in plain language. Map flows, features, and user journeys visually." },
  { icon: CheckSquare, title: "AI Task Generation", desc: "Convert your map into implementation-ready tasks with priorities." },
  { icon: Bug, title: "Code Review", desc: "Connect your GitHub repo and get AI-powered code reviews with fix prompts." },
  { icon: Sparkles, title: "Dev Prompts", desc: "Generate context-rich prompts for any task. One click to paste into your AI agent." },
  { icon: Layers, title: "MVP Vault", desc: "Stage-based organization, smart filtering, and progress tracking." },
  { icon: Target, title: "Duplicate as Template", desc: "Copy any MVP as a starting point for your next one." },
  { icon: Code, title: "GitHub Integration", desc: "Link repos directly to your MVP projects for end-to-end flow." },
  { icon: Rocket, title: "Ship Faster", desc: "End-to-end workflow — plan, build, review, and launch in one workspace." },
];

export default function MVPStudioLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="MVPStudioLP" title="MVP Studio — Ship MVPs Like a Pro" />

      <ServiceHero
        badge="Your AI-powered MVP control center"
        badgeIcon={Sparkles}
        headline="Ship MVPs"
        highlightedText="like a pro"
        subheadline="Map your ideas, generate tasks with AI, review your code, and create perfect dev prompts — all in one workspace."
        priceCallout="Pro Toolkit — Everything You Need to Ship"
        buttons={[
          { label: "Start Building", onClick: goToTool },
          { label: "How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What's Included" items={items} />

      <ServiceBestFit items={[
        "Solo founders managing multiple products",
        "Developers who want context-rich prompts for faster coding",
        "Small teams needing a shared source of truth",
        "Agencies scaling delivery across clients",
        "Anyone tired of juggling docs, boards, and random prompts",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Capture", desc: "Create your MVP in the vault." },
          { title: "Map", desc: "Define flows, features, and user journeys." },
          { title: "Generate", desc: "AI creates your tasks with priorities and estimates." },
          { title: "Review", desc: "Analyze your codebase for security and performance." },
          { title: "Build", desc: "Use dev prompts to code with your AI assistant." },
          { title: "Launch", desc: "Ship with confidence and iterate." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "Does it replace my other tools?", a: "It brings planning, tasks, code review, and prompt generation into one place — so yes, for most workflows." },
        { q: "Which AI platforms does it work with?", a: "Any. Generated prompts are optimized for Base44, Cursor, Claude, ChatGPT, and more." },
        { q: "Is there a free tier?", a: "Yes. Most underlying tools (Code Review, API Library, Prompt Engine, Prompt Analyzer) are free. MVP Studio bundles them with MVP Mapper and advanced features." },
        { q: "Can I duplicate an MVP as a template?", a: "Yes. Turn any MVP into a reusable starting point for your next one." },
      ]} />

      <ServiceCTA
        headline="Ready to ship your next MVP?"
        subheadline="Join builders who've traded chaos for clarity. Start mapping, generating tasks, and shipping today."
        buttons={[
          { label: "Open MVP Studio", onClick: goToTool },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}