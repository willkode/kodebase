import React from "react";
import { Server, Clock, Code, Zap, Shield, Check, Sparkles, Layers } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const launchUrl = "https://pro.kodebase.us/Pricing";
const goLaunch = () => window.open(launchUrl, "_blank", "noopener,noreferrer");

const items = [
  { icon: Clock, title: "Cron Jobs & Automation", desc: "Schedule tasks, cleanups, email reports, and API syncs." },
  { icon: Code, title: "Custom Backend Code", desc: "Deploy Node.js, Python, Deno, or Bun scripts." },
  { icon: Zap, title: "Extend Platform Logic", desc: "Add missing features to Base44, Lovable, Bolt.new, and other builders." },
  { icon: Shield, title: "Secure Key Management", desc: "Centralized secrets vault with auto-injection." },
  { icon: Server, title: "Multiple Runtimes", desc: "Node.js, Python, Deno, and Bun supported." },
  { icon: Sparkles, title: "Webhook Endpoints", desc: "Create public endpoints for any integration." },
  { icon: Check, title: "Real-Time Logs", desc: "Watch your jobs run with live logs and health checks." },
  { icon: Layers, title: "Pre-Built Templates", desc: "Starter code for common automation tasks." },
];

export default function SpacesLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="SpacesLP" title="Spaces — Your Backend Lives Here" />

      <ServiceHero
        badge="Your Backend Lives Here"
        badgeIcon={Server}
        headline="Deploy what"
        highlightedText="they don't let you"
        subheadline="Platform-locked builder? No problem. Spaces gives you a lightweight VPS for cron jobs, background workers, APIs, and custom code — integrates seamlessly with any builder."
        priceCallout="Coming Soon — Join the Waitlist"
        buttons={[
          { label: "Join Waitlist", onClick: goLaunch },
          { label: "How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What You Get" items={items} />

      <ServiceBestFit items={[
        "Base44 / Lovable / Bolt builders hitting platform limits",
        "Teams needing scheduled jobs and webhooks",
        "Developers wanting custom backend logic",
        "Founders who need cron jobs without a full server",
        "Anyone tired of platform lock-in",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Create a Space", desc: "Spin up a new environment in seconds." },
          { title: "Drop in your code", desc: "Node, Python, Deno, or Bun — your choice." },
          { title: "Schedule or expose it", desc: "Cron jobs, webhooks, or scheduled workers." },
          { title: "Monitor it live", desc: "Real-time logs, health checks, and alerts." },
          { title: "Integrate anywhere", desc: "Call your Space from any app or builder." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "When does Spaces launch?", a: "We're in final testing. Join the waitlist and we'll let you know the moment it's live." },
        { q: "Which runtimes are supported?", a: "Node.js, Python, Deno, and Bun at launch. More coming." },
        { q: "Can I use it with Base44 apps?", a: "Yes. Spaces is designed to complement no-code builders, not replace them." },
        { q: "How much will it cost?", a: "Pricing announced at launch. Waitlist members get early-bird pricing." },
      ]} />

      <ServiceCTA
        headline="Ready to deploy your backend?"
        subheadline="Join the Spaces waitlist and get early access when we launch."
        buttons={[
          { label: "Join Waitlist", onClick: goLaunch },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}