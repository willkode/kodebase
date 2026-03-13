import React from "react";
import { Video, Clock, Calendar, Zap, Code, Bug, Wrench, Shield, Monitor, Sparkles, Users, Star } from "lucide-react";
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

const sessionIncludes = [
  { icon: Bug, title: "Live Debugging", desc: "Fix bugs together in real time" },
  { icon: Wrench, title: "App Foundation", desc: "Plan architecture and structure" },
  { icon: Sparkles, title: "Prompt Improvement", desc: "Refine your AI prompts" },
  { icon: Monitor, title: "UI Cleanup", desc: "Fix layout and design issues" },
  { icon: Code, title: "Architecture", desc: "Plan scalable patterns" },
  { icon: Zap, title: "Feature Build", desc: "Build features live together" },
  { icon: Shield, title: "Security Review", desc: "Spot vulnerabilities live" },
  { icon: Users, title: "Screen-share Teaching", desc: "Learn while we build" },
];

const pricingCards = [
  {
    icon: Clock, title: "1 Hour Session", subtitle: "Quick fixes and focused guidance", price: "$75", priceNote: "one-time",
    features: ["60 minutes live", "Screen share + live coding", "Bug triage or focused build", "Follow-up notes"],
    ctaLabel: "Book 1 Hour", onCTA: scrollToForm,
  },
  {
    icon: Video, title: "2 Hour Session", subtitle: "Deeper building and debugging", price: "$150", priceNote: "one-time",
    features: ["120 minutes live", "Feature builds + debugging", "Workflow setup", "Priority follow-up"],
    ctaLabel: "Book 2 Hours", onCTA: scrollToForm, featured: true, badge: "Most Popular",
  },
  {
    icon: Calendar, title: "KodeCare", subtitle: "Ongoing support for active builders", price: "$50", priceNote: "per hour · 10hr minimum/month",
    features: ["Save $25/hr vs hourly", "Priority scheduling", "Dedicated weekly time slots", "Ongoing project support"],
    ctaLabel: "Apply for KodeCare", onCTA: scrollToForm,
  },
];

const formFields = [
  { name: "full_name", placeholder: "Full Name", required: true },
  { name: "email", type: "email", placeholder: "Email Address", required: true },
  { name: "project_name", placeholder: "Project Name" },
  { name: "app_url", placeholder: "App URL (if applicable)" },
  { name: "platform", placeholder: "Platform (Base44, etc.)" },
  { name: "session_type", type: "select", placeholder: "Session Type", options: [
    { value: "1-hour", label: "1 Hour Session ($75)" },
    { value: "2-hour", label: "2 Hour Session ($150)" },
    { value: "retainer", label: "KodeCare ($50/hr)" },
  ]},
  { name: "problem_summary", type: "textarea", placeholder: "Describe your main problem or goal for the session", required: true },
  { name: "timezone", placeholder: "Your Timezone (e.g. CST, EST, PST)" },
  { name: "preferred_dates", placeholder: "Preferred dates/times" },
  { name: "urgency", type: "select", placeholder: "Urgency", options: [
    { value: "flexible", label: "Flexible" },
    { value: "this-week", label: "This week" },
    { value: "asap", label: "ASAP" },
  ]},
  { name: "links_or_notes", type: "textarea", placeholder: "Links, screenshots, or additional notes" },
];

export default function KodeSessionsPage() {
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="KodeSessions" title="Kode Sessions — Live 1-on-1 with Will Kode" />

      <ServiceHero
        badge="Live 1-on-1 Sessions"
        badgeIcon={Video}
        headline="Book Live Kode Sessions With"
        highlightedText="Will Kode"
        subheadline="Share your screen, build faster, fix bugs, improve prompts, and get hands-on help with your app."
        priceCallout="$75/hr · KodeCare: $50/hr (10hr minimum)"
        buttons={[
          { label: "Book a Session", onClick: scrollToForm },
          { label: "Apply for KodeCare", onClick: scrollToForm },
        ]}
      />

      <ServiceIncludes title="What Happens in a Kode Session" items={sessionIncludes} />

      <ServicePricingCards cards={pricingCards} />

      <ServiceBestFit items={[
        "Founders building MVPs",
        "Base44 builders",
        "Users stuck in bug loops",
        "Users needing app structure help",
        "Users wanting live learning",
        "Users needing direct feedback",
      ]} />

      <ServiceProcess
        steps={[
          { title: "Choose your session type", desc: "Pick 1 hour, 2 hours, or KodeCare." },
          { title: "Complete the intake form", desc: "Share your project details and goals." },
          { title: "Select an available time", desc: "You'll receive scheduling options by email." },
          { title: "Pay for the session", desc: "Payment link is sent with scheduling." },
          { title: "Receive confirmation", desc: "Get a confirmation email with meeting link." },
          { title: "Join the call", desc: "Show up, share your screen, and let's build." },
        ]}
      />

      <ServiceForm
        title="Book a Session"
        serviceType="Kode Sessions"
        fields={formFields}
        thankYouPath="/services/thank-you/session"
        accentClass="bg-red-600 hover:bg-red-700"
        stripeConfig={(formData) => {
          const prices = { "1-hour": 7500, "2-hour": 15000 };
          const labels = { "1-hour": "Kode Session — 1 Hour", "2-hour": "Kode Session — 2 Hours" };
          const amount = prices[formData.session_type];
          if (!amount) return null; // retainer goes through KodeCare page
          return { service_name: labels[formData.session_type], amount_cents: amount };
        }}
      />

      <ServiceFAQ items={[
        { q: "What can we cover in one hour?", a: "A lot. Bug fixes, architecture questions, prompt improvement, UI cleanup, or feature builds. Most people are surprised how much we get done." },
        { q: "Do I need to prepare anything?", a: "Just have your app URL ready, know your top goals, and be ready to screen share." },
        { q: "Can you work on a live app?", a: "Yes. We can work directly on your deployed app or development environment." },
        { q: "Do I need to share my screen?", a: "Yes, screen sharing is how we work together effectively in these sessions." },
        { q: "Are sessions recorded?", a: "No. Sessions are private and not recorded unless you request it." },
        { q: "How does KodeCare work?", a: "You apply, we confirm fit, then you get 10+ hours per month at the discounted rate with priority scheduling and dedicated weekly time slots." },
      ]} />

      <ServiceCTA
        headline="Book your session and get unstuck faster."
        buttons={[
          { label: "Book 1 Hour", onClick: scrollToForm },
          { label: "Book 2 Hours", onClick: scrollToForm },
        ]}
      />
    </div>
  );
}