import React from "react";
import { Shield, ShieldAlert, Github, Sparkles, Eye, Lock, FileCode, CheckCircle2 } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const goToTool = () => window.location.href = "/kodeaudit/tool";

const items = [
  { icon: ShieldAlert, title: "RLS Security Scan", desc: "Analyze every entity's Row Level Security rules to find open endpoints and privilege escalation risks." },
  { icon: Github, title: "Deep Code Review", desc: "AI-powered static analysis of your full GitHub repo — vulnerabilities, code quality, logic flaws." },
  { icon: Sparkles, title: "AI Fix Prompts", desc: "Copy-paste ready fixes for every issue found. Context-aware from your actual codebase." },
  { icon: Eye, title: "Real-Time Progress", desc: "Watch your audit run phase-by-phase with live issue counts." },
  { icon: Lock, title: "Tenant & Ownership Checks", desc: "Detects missing isolation, unprotected data, and self-editable role fields." },
  { icon: FileCode, title: "Saved Audit History", desc: "Every scan is saved. Load previous results, rescan, or compare over time." },
  { icon: CheckCircle2, title: "8+ Issue Categories", desc: "RLS misconfig, CRUD exposure, ownership gaps, tenant isolation, and more." },
  { icon: Shield, title: "Base44-Specific", desc: "Built specifically for the Base44 platform and its entity/RLS model." },
];

export default function KodeAuditLP() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="KodeAuditLP"
        title="KodeAudit — AI Security & Code Auditor for Base44 Apps"
        description="Scan your Base44 app for RLS misconfigurations, code vulnerabilities, and security gaps. Get AI-powered fix prompts in minutes."
      />

      <ServiceHero
        badge="AI-Powered App Auditor"
        badgeIcon={Shield}
        headline="Audit your app with"
        highlightedText="KodeAudit"
        subheadline="The most comprehensive security and code quality scanner for Base44 apps. Find RLS holes, code vulnerabilities, and get AI-generated fixes — all in one scan."
        priceCallout="Free RLS Scan · Optional Code Review"
        buttons={[
          { label: "Run Free Audit", onClick: goToTool },
          { label: "How It Works", onClick: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="What KodeAudit Catches" items={items} />

      <ServiceBestFit items={[
        "Base44 builders shipping to production",
        "Founders who want to know their exposure",
        "Teams running pre-launch security checks",
        "Developers validating their RLS rules",
        "Anyone worried about data leaks or privilege escalation",
      ]} />

      <div id="process">
        <ServiceProcess steps={[
          { title: "Enter credentials", desc: "Paste your Base44 App ID and API key. Optionally add a public GitHub repo URL." },
          { title: "Run the audit", desc: "KodeAudit scans every entity's RLS rules and, if a repo is provided, performs a deep AI code review." },
          { title: "Review findings", desc: "Issues categorized by severity — Critical, Warning, Info — with abuse vectors and fix recommendations." },
          { title: "Generate fixes", desc: "Unlock AI-generated, copy-paste ready RLS configurations and code changes." },
        ]} />
      </div>

      <ServiceFAQ items={[
        { q: "Is it really free?", a: "The RLS scan is completely free. Deep code review requires connecting a public GitHub repo." },
        { q: "Is my API key stored?", a: "No. Credentials are used only for the scan and never persisted to our servers." },
        { q: "What does the RLS scanner check?", a: "Every entity's create/read/update/delete rules for open endpoints, missing ownership, tenant isolation, and privilege escalation." },
        { q: "Can I save my audits?", a: "Yes. Every audit is saved to your dashboard so you can rescan or compare over time." },
        { q: "How long does it take?", a: "Under 2 minutes for a full audit including code review." },
      ]} />

      <ServiceCTA
        headline="Don't ship blind."
        subheadline="Run a KodeAudit before your next deployment and know exactly where your app is exposed."
        buttons={[
          { label: "Start Free Audit", onClick: goToTool },
          { label: "Browse All Tools", onClick: () => window.location.href = "/Tools" },
        ]}
      />
    </div>
  );
}