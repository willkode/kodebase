import React from "react";
import { Bug, Shield, Zap, Target, CheckSquare, Sparkles, GitBranch, RefreshCw, Eye } from "lucide-react";
import { createPageUrl } from "@/utils";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const goToTool = () => window.location.href = createPageUrl("CodeReview");

const items = [
  { icon: Shield, title: "Security Scans", desc: "SQL injection, XSS, and unsafe patterns flagged instantly." },
  { icon: Zap, title: "Performance Analysis", desc: "N+1 queries, memory leaks, and slow algorithms spotted." },
  { icon: Target, title: "Architecture Review", desc: "Tight coupling, circular dependencies, and code smells." },
  { icon: CheckSquare, title: "Testing Gaps", desc: "Missing coverage, fragile tests, and untested paths." },
  { icon: Sparkles, title: "AI Fix Prompts", desc: "Copy-paste ready prompts for any issue found." },
  { icon: RefreshCw, title: "Continuous Review", desc: "Re-run after fixes to verify improvements." },
  { icon: GitBranch, title: "GitHub Integration", desc: "Connect your repo and scan in seconds." },
  { icon: Eye, title: "Severity Ranking", desc: "Critical, Major, and Minor — know what to fix first." },
];

export default function CodeQualityReviewerLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="CodeQualityReviewerLP" title="Code Review — AI-Powered Code Analysis" />

      <ServiceHero
        badge="AI-Powered Code Analysis"
        badgeIcon={Bug}
        headline="Find bugs"
        highlightedText="before users do"
        subheadline="Connect your GitHub repo and get instant AI-powered code reviews. Security, performance, architecture — all analyzed in under 60 seconds."
        priceCallout="Completely Free — No Credit Card Required"
        buttons={[
          { label: "Review My Code", onClick: goToTool },
          { label: "How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What We Catch" items={items} />

      <ServiceBestFit items={[
        "Solo developers who want a senior reviewer",
        "Small teams catching issues pre-code-review",
        "Base44 builders mixing low-code with QA",
        "Founders checking tech debt before launch",
        "Anyone shipping to production",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Connect your repo", desc: "Link your GitHub repo in one click." },
          { title: "AI scans everything", desc: "Full codebase analysis runs in under 60 seconds." },
          { title: "Review prioritized issues", desc: "See critical, major, and minor findings with file locations." },
          { title: "Copy AI fix prompts", desc: "One-click fix prompts ready for any AI coding assistant." },
          { title: "Re-run to verify", desc: "Scan again after fixes to confirm improvements." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "Is it really free?", a: "Yes. Code Review is completely free with no credit card required." },
        { q: "What languages are supported?", a: "JavaScript, TypeScript, Python, and more. Works with any GitHub repo." },
        { q: "Does it store my code?", a: "No. Code is analyzed in memory and not retained after the review." },
        { q: "Can I convert issues to tasks?", a: "Yes. Every finding can be converted into a tracked task in MVP Studio." },
        { q: "How long does a review take?", a: "Typically under 60 seconds for most repos." },
      ]} />

      <ServiceCTA
        headline="Ship with confidence"
        subheadline="Stop wondering what's lurking in your codebase. Get a full AI review in under a minute."
        buttons={[
          { label: "Start Code Review", onClick: goToTool },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}