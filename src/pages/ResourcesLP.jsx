import React from "react";
import { BookOpen, FileText, Video, Code, Layers, Check, Sparkles, Play } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const launchUrl = "https://pro.kodebase.us/Resources";
const goLaunch = () => window.open(launchUrl, "_blank", "noopener,noreferrer");

const items = [
  { icon: FileText, title: "Comprehensive Guides", desc: "Step-by-step tutorials for every dev need." },
  { icon: Video, title: "Video Tutorials", desc: "Learn visually with our video library." },
  { icon: Code, title: "Code Examples", desc: "Ready-to-use snippets and implementation samples." },
  { icon: Layers, title: "Best Practices", desc: "Industry-standard patterns and guidelines." },
  { icon: Sparkles, title: "Prompt Engineering", desc: "Master AI prompts with curated guides." },
  { icon: Check, title: "API Integration", desc: "Battle-tested patterns for every major API." },
  { icon: Play, title: "Frontend & Backend", desc: "Full-stack coverage — React, Node, Deno, and more." },
  { icon: BookOpen, title: "DevOps & Security", desc: "Deployment, testing, and security playbooks." },
];

export default function ResourcesLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="ResourcesLP" title="Resources — Learn, Build, and Grow" />

      <ServiceHero
        badge="Knowledge Base"
        badgeIcon={BookOpen}
        headline="Learn, build, and"
        highlightedText="grow"
        subheadline="Access our comprehensive library of guides, tutorials, and documentation. Everything you need to master modern development practices."
        priceCallout="Free — Hundreds of Guides & Tutorials"
        buttons={[
          { label: "Explore Resources", onClick: goLaunch },
          { label: "Browse Categories", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What's Inside" items={items} />

      <ServiceBestFit items={[
        "New vibe coders learning the craft",
        "Developers brushing up on modern tools",
        "Teams onboarding new hires",
        "Founders who want to understand their stack",
        "Anyone who learns by doing",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Pick a category", desc: "Prompt engineering, APIs, frontend, backend, DevOps — start anywhere." },
          { title: "Read or watch", desc: "Guides, tutorials, and video content side-by-side." },
          { title: "Copy the code", desc: "Every example is battle-tested and ready to use." },
          { title: "Apply it", desc: "Take what you learn straight into your next project." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "Is everything free?", a: "Yes. All resources are free and publicly accessible." },
        { q: "How often is content added?", a: "New guides and videos are published weekly." },
        { q: "Can I request a topic?", a: "Yes. Hit us up in the Community and we'll add it to the roadmap." },
        { q: "Does it cover Base44?", a: "Yes — and Lovable, Cursor, Claude, and other modern AI dev tools." },
      ]} />

      <ServiceCTA
        headline="Start learning today"
        subheadline="Access hundreds of guides, tutorials, and best practices."
        buttons={[
          { label: "Browse Resources", onClick: goLaunch },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}