import React from "react";
import { Shield, Eye, Lock, Monitor, Bell, Wrench, Server, FileText } from "lucide-react";
import SEO from "@/components/SEO";
import SentinelProHero from "@/components/sentinel/SentinelProHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import SentinelProOrderForm from "@/components/sentinel/SentinelProOrderForm";

const scrollToForm = () => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });

const includes = [
  { icon: Shield, title: "Sentinel Setup Guidance", desc: "Complete agent configuration tailored to your app" },
  { icon: Monitor, title: "Monitored Entity Review", desc: "Identify and configure protected entities" },
  { icon: Wrench, title: "Safe Pattern Planning", desc: "Define allowlists and ignore rules" },
  { icon: Bell, title: "Alert Routing Setup", desc: "Email alerts for high-severity events" },
  { icon: Eye, title: "Security Audit", desc: "Full security review of your app" },
  { icon: Lock, title: "Hardening Recommendations", desc: "Actionable steps to strengthen your app" },
  { icon: FileText, title: "Implementation Strategy", desc: "Step-by-step plan to deploy and maintain" },
];

const formFields = [
  { name: "full_name", placeholder: "Full Name", required: true },
  { name: "email", type: "email", placeholder: "Email Address", required: true },
  { name: "company_name", placeholder: "Company Name" },
  { name: "app_name", placeholder: "App Name", required: true },
  { name: "app_url", placeholder: "App URL", required: true },
  { name: "app_stage", type: "select", placeholder: "App Stage", options: [
    { value: "mvp", label: "MVP / Early" },
    { value: "launched", label: "Launched" },
    { value: "scaling", label: "Scaling" },
    { value: "enterprise", label: "Enterprise" },
  ]},
  { name: "number_of_users", placeholder: "Approximate number of users" },
  { name: "sensitive_entities", placeholder: "Sensitive entities (e.g. Users, Orders, Payments)" },
  { name: "current_security_setup", type: "textarea", placeholder: "Describe your current security setup (if any)" },
  { name: "main_goal", type: "textarea", placeholder: "What's your main goal for Sentinel Pro?", required: true },
  { name: "timeline", type: "select", placeholder: "Timeline", options: [
    { value: "asap", label: "ASAP" },
    { value: "this-month", label: "This month" },
    { value: "flexible", label: "Flexible" },
  ]},
  { name: "notes", type: "textarea", placeholder: "Anything else we should know?" },
];

export default function SentinelProPage() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="SentinelPro" title="Sentinel Pro — Custom Setup + Security Hardening" />

      <SentinelProHero
        onOrder={scrollToForm}
        onLearnMore={() => document.querySelector('.includes-section')?.scrollIntoView({ behavior: "smooth" })}
      />

      <div className="includes-section">
        <ServiceIncludes title="What's Included" items={includes} columns={3} />
      </div>

      <ServiceBestFit items={[
        "Apps with real users",
        "Apps with admin systems",
        "Apps with customer data",
        "Builders scaling beyond MVP",
        "Founders wanting proactive security",
      ]} />

      <ServicePricingCards cards={[
        {
          icon: Shield, title: "Sentinel Pro Package", price: "$250", priceNote: "one-time fee",
          badge: "All-In-One", featured: true,
          features: [
            "Full security audit of your app",
            "Custom Sentinel agent setup",
            "Console app configured for you",
            "Protected entities defined",
            "Entity automations wired up",
            "Allowlists & ignore rules set",
            "Email alerts configured",
            "All security issues fixed",
          ],
          ctaLabel: "Order Sentinel Pro", onCTA: scrollToForm,
        },
      ]} />

      <ServiceProcess steps={[
        { title: "Place your order", desc: "Fill out the order form with your app details and pay $250." },
        { title: "Schedule your onboarding call", desc: "Pick a 30-minute slot for a kickoff call with Will." },
        { title: "Kickoff call", desc: "Will reviews your app, confirms the setup plan, and answers questions." },
        { title: "Setup & hardening", desc: "Sentinel agent, console, automations, and security fixes are configured for you." },
        { title: "Go live", desc: "Your app is protected and monitoring starts automatically." },
      ]} />

      <SentinelProOrderForm />

      <ServiceFAQ items={[
        { q: "Is Sentinel Pro only for Base44?", a: "Currently yes. Sentinel is built for Base44 apps specifically." },
        { q: "Do I need Sentinel already installed?", a: "No. The entire setup is done for you as part of this package." },
        { q: "What happens after I order?", a: "You'll immediately be able to schedule a 30-minute onboarding call. Will kicks off setup right after that call." },
        { q: "Is this a one-time setup or ongoing?", a: "It's a one-time setup. Once configured, Sentinel monitors automatically. You can add Kode Sessions for ongoing support." },
        { q: "Can this include a live session?", a: "The setup includes direct guidance. For ongoing live sessions, you can add Kode Sessions separately." },
      ]} />

      <ServiceCTA
        headline="Ready to protect your app?"
        buttons={[
          { label: "Order Sentinel Pro", onClick: scrollToForm },
          { label: "Have Questions? Book a Call", onClick: () => window.location.href = "/services/kode-sessions" },
        ]}
      />
    </div>
  );
}