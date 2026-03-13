import React from "react";
import { Shield, Lock, Eye, AlertTriangle, UserX, Database, Code, Server } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceForm from "@/components/services/ServiceForm";

const scrollToForm = () => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });

const focusAreas = [
  { icon: Lock, title: "Role Enforcement", desc: "Admin, user, and custom role checks" },
  { icon: Database, title: "Entity Access Rules", desc: "RLS and data-level permissions" },
  { icon: Eye, title: "Public Data Exposure", desc: "Sensitive data visible to wrong users" },
  { icon: AlertTriangle, title: "Privilege Escalation", desc: "Users gaining unauthorized access" },
  { icon: UserX, title: "Unsafe Writes", desc: "Unprotected create/update/delete operations" },
  { icon: Shield, title: "Weak Ownership Rules", desc: "Records accessible across tenants" },
  { icon: Code, title: "Admin Exposure", desc: "Admin-only functions callable by users" },
  { icon: Server, title: "Insecure Functions", desc: "Backend functions without proper auth" },
];

const formFields = [
  { name: "full_name", placeholder: "Full Name", required: true },
  { name: "email", type: "email", placeholder: "Email Address", required: true },
  { name: "app_name", placeholder: "App Name", required: true },
  { name: "app_url", placeholder: "App URL", required: true },
  { name: "app_type", placeholder: "App Type (SaaS, internal tool, marketplace, etc.)" },
  { name: "stores_user_data", type: "select", placeholder: "Does your app store user data?", options: [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
    { value: "not-sure", label: "Not sure" },
  ]},
  { name: "has_admin_roles", type: "select", placeholder: "Does your app have admin roles?", options: [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
  ]},
  { name: "uses_backend_functions", type: "select", placeholder: "Does your app use backend functions?", options: [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
    { value: "not-sure", label: "Not sure" },
  ]},
  { name: "selected_package", type: "select", placeholder: "Select Package", options: [
    { value: "audit", label: "Security Audit ($50)" },
    { value: "audit-fix", label: "Security Audit + Fix ($125)" },
  ]},
  { name: "biggest_security_concern", type: "textarea", placeholder: "What's your biggest security concern?", required: true },
];

export default function SecurityAuditPage() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="SecurityAudit" title="Security Audit + Fix for Vibe-Coded Apps" />

      <ServiceHero
        badge="Security-Focused Audit"
        badgeIcon={Shield}
        headline="Security Audit + Fix for"
        highlightedText="Vibe-Coded Apps"
        subheadline="Find auth, access, role, and data exposure issues before they become real problems."
        priceCallout="Security Audit — $50  |  Security Audit + Fix — $125"
        buttons={[
          { label: "Start Security Audit", onClick: scrollToForm },
          { label: "Get Audit + Fix", onClick: scrollToForm },
        ]}
      />

      <ServiceIncludes title="What This Service Focuses On" items={focusAreas} />

      <ServiceBestFit items={[
        "Apps with users",
        "Apps with admin roles",
        "Apps storing customer data",
        "Internal tools with sensitive data",
        "Builders getting ready to launch",
      ]} />

      <ServicePricingCards cards={[
        {
          icon: Eye, title: "Security Audit", subtitle: "Report + prompts", price: "$50", priceNote: "one-time",
          features: ["RLS & permission review", "Auth flow analysis", "Data exposure check", "Vulnerability report", "Fix prompts included"],
          ctaLabel: "Buy Security Audit", onCTA: scrollToForm,
        },
        {
          icon: Lock, title: "Security Audit + Fix", subtitle: "Report + remediation", price: "$125", priceNote: "one-time",
          features: ["Everything in Security Audit", "All vulnerabilities patched", "RLS rules fixed", "Verified secure after fix"],
          ctaLabel: "Buy Security Audit + Fix", onCTA: scrollToForm, featured: true, badge: "Recommended",
        },
      ]} />

      <ServiceProcess steps={[
        { title: "Choose your package", desc: "Security Audit or Security Audit + Fix." },
        { title: "Fill out the intake form", desc: "Share your app details and security concerns." },
        { title: "Submit your app details", desc: "Provide URL and optional login access." },
        { title: "Pay", desc: "Payment link sent after submission." },
        { title: "Review starts", desc: "Security-focused analysis begins immediately." },
        { title: "Receive findings", desc: "Detailed report with severity levels and fix prompts." },
      ]} />

      <ServiceForm
        title="Request a Security Audit"
        serviceType="Security Audit"
        fields={formFields}
        bookingPath="/services/security-audit#form"
        accentClass="bg-emerald-600 hover:bg-emerald-700"
        stripeConfig={(formData) => {
          const prices = { "audit": 5000, "audit-fix": 12500 };
          const labels = { "audit": "Security Audit", "audit-fix": "Security Audit + Fix" };
          const amount = prices[formData.selected_package];
          if (!amount) return null;
          return { service_name: labels[formData.selected_package], amount_cents: amount };
        }}
      />

      <ServiceFAQ items={[
        { q: "Is this different from ER Service?", a: "Yes. ER Service is a general app audit covering bugs, UI, and code quality. Security Audit focuses specifically on auth, permissions, data exposure, and attack surface." },
        { q: "What security issues do you look for?", a: "RLS misconfigurations, missing auth checks, privilege escalation, public data exposure, unsafe writes, and insecure backend functions." },
        { q: "Do I need to provide login access?", a: "It helps for a deeper review, but we can work with screenshots and app URLs too." },
        { q: "Can I buy the audit now and fixes later?", a: "Yes. Start with the audit, then add the fix package anytime." },
        { q: "Will this help before launch?", a: "Absolutely. This is the best time to catch security issues — before real users are affected." },
      ]} />

      <ServiceCTA
        headline="Lock down your app before problems grow."
        buttons={[
          { label: "Start Security Audit", onClick: scrollToForm },
          { label: "Get Audit + Fix", onClick: scrollToForm },
        ]}
      />
    </div>
  );
}