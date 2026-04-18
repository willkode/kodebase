import React from "react";
import { Target, Layers, GitBranch, Shield, Map, CheckCircle2, Sparkles, Zap } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const launchUrl = "https://pro.kodebase.us/MVPMapper";
const goLaunch = () => window.open(launchUrl, "_blank", "noopener,noreferrer");

const items = [
  { icon: Target, title: "Strategic Planning", desc: "Transform vague ideas into concrete, actionable project blueprints." },
  { icon: Layers, title: "Feature Prioritization", desc: "Categorize features into core, nice-to-have, and stretch goals." },
  { icon: GitBranch, title: "Dependency Mapping", desc: "Visualize and manage feature dependencies for logical flow." },
  { icon: Shield, title: "Risk Assessment", desc: "Identify risks early and develop mitigation strategies." },
  { icon: Map, title: "User Flow Mapping", desc: "Visualize key user journeys through your application." },
  { icon: CheckCircle2, title: "Export to Tasks", desc: "One-click conversion of your map into actionable tasks." },
  { icon: Sparkles, title: "Tech Stack Recommendations", desc: "Get stack suggestions based on your requirements." },
  { icon: Zap, title: "Two Modes", desc: "Expert mode for speed, Guided mode for beginners." },
];

export default function MVPMapperLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="MVPMapperLP" title="MVP Mapper — Plan Your App Architecture" />

      <ServiceHero
        badge="Planning Made Simple"
        badgeIcon={Sparkles}
        headline="Transform ideas into"
        highlightedText="structured MVPs"
        subheadline="Stop struggling with where to start. MVP Mapper guides you from concept to concrete plan — prioritized features, tech stack recommendations, and actionable tasks."
        priceCallout="Pro Tool — Part of MVP Studio"
        buttons={[
          { label: "Start Mapping Now", onClick: goLaunch },
          { label: "See How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What You Get" items={items} />

      <ServiceBestFit items={[
        "Solo founders planning their first MVP",
        "Developers scoping a new feature set",
        "Small teams aligning on direction",
        "Agencies structuring client projects",
        "Anyone stuck at 'where do I start?'",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Describe your idea", desc: "Enter your vision in plain language." },
          { title: "Pick Expert or Guided", desc: "Fast-track or step-by-step questionnaire." },
          { title: "Review your map", desc: "Features, dependencies, risks, and tech stack." },
          { title: "Export to tasks", desc: "Turn your map into trackable tasks in one click." },
          { title: "Start building", desc: "Move from plan to execution with clarity." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "Do I need technical experience?", a: "No. Guided mode walks beginners through every step. Expert mode is for those who want to move fast." },
        { q: "Is it free?", a: "MVP Mapper is part of MVP Studio, our Pro toolkit. Most other tools on KodeBase are free." },
        { q: "Can I use it for non-Base44 apps?", a: "Yes. MVP Mapper is platform-agnostic and works for any stack." },
        { q: "What happens to my map?", a: "You can export it as tasks, revisit anytime, or duplicate it as a template for similar projects." },
      ]} />

      <ServiceCTA
        headline="Ready to Build Your MVP?"
        subheadline="Stop planning in your head. Start mapping with AI-powered guidance."
        buttons={[
          { label: "Launch MVP Mapper", onClick: goLaunch },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}