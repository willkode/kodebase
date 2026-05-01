import React from "react";
import { useNavigate } from "react-router-dom";
import { Video, Clock, Calendar, Zap, Code, Bug, Wrench, Shield, Monitor, Sparkles, Users, Star, Heart, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import SchemaMarkup from "@/components/SchemaMarkup";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";

const sessionIncludes = [
  { icon: Bug, title: "Live Debugging", desc: "Fix bugs together in real time instead of spending hours guessing." },
  { icon: Wrench, title: "App Foundation", desc: "Plan your structure so your app is easier to build, maintain, and scale." },
  { icon: Sparkles, title: "Prompt Improvement", desc: "Refine weak prompts so your AI assistant gives cleaner, more useful output." },
  { icon: Monitor, title: "UI Cleanup", desc: "Improve layout, spacing, responsiveness, and design issues that make the app feel unfinished." },
  { icon: Code, title: "Architecture", desc: "Map out better patterns so your app does not become harder to manage as it grows." },
  { icon: Zap, title: "Feature Build", desc: "Build or finish a feature live with expert guidance while you learn the process." },
  { icon: Shield, title: "Security Review", desc: "Spot risky access, permission, or data exposure issues before they become bigger problems." },
  { icon: Users, title: "Screen-share Teaching", desc: "Learn while we build so you leave with answers, not just changes." },
];

export default function KodeSessionsPage() {
  const navigate = useNavigate();

  const handleAddToCart = (pkg) => {
    const prices = { "1hr": 75, "2hr": 150 };
    const titles = { "1hr": "1 Hour Kode Session", "2hr": "2 Hour Kode Session" };
    sessionStorage.setItem("serviceToOrder", JSON.stringify({
      service: "kode-session",
      package: pkg,
      title: titles[pkg],
      price: prices[pkg],
    }));
    navigate("/cart");
  };

  const scrollToPricing = () => document.querySelector('.pricing-section')?.scrollIntoView({ behavior: "smooth" });

  const sessionCards = [
    {
      icon: Clock, title: "1 Hour Session", subtitle: "Quick fixes and focused guidance", price: "$75", priceNote: "one-time",
      features: ["60 minutes live", "Screen share + live coding", "Bug triage or focused build", "Follow-up notes"],
      ctaLabel: "Book 1 Hour", onCTA: () => handleAddToCart("1hr"),
    },
    {
      icon: Video, title: "2 Hour Session", subtitle: "Deeper building and debugging", price: "$150", priceNote: "one-time",
      features: ["120 minutes live", "Feature builds + debugging", "Workflow setup", "Priority follow-up"],
      ctaLabel: "Book 2 Hours", onCTA: () => handleAddToCart("2hr"), featured: true, badge: "Most Popular",
    },
  ];
  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="KodeSessions" title="Kode Sessions — Live App Help with Will Kode" />

      <ServiceHero
        badge="Live 1-on-1 App Help"
        badgeIcon={Video}
        headline="Get unstuck faster with live app building, debugging, and"
        highlightedText="expert guidance"
        subheadline="Bring your app, your bugs, your messy flow, or your half-built feature. In a live screen-share session, I’ll help you debug, improve, structure, patch, or build it with you in real time."
        priceCallout="$75/hr · KodeCare: $50/hr (10hr minimum)"
        buttons={[
          { label: "Book a Session", onClick: scrollToPricing },
          { label: "Apply for KodeCare", onClick: () => navigate("/services/kodecare") },
        ]}
      />

      <section className="py-20 border-t border-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-4">
            <span className="text-white">We Focus on What’s </span>
            <span className="text-red-500">Blocking Your Next Move</span>
          </h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Each session is built around your highest-impact need. Whether you are stuck on a bug, unsure how to structure your app, fighting with AI prompts, or trying to ship a feature, we use the session to solve the issue and help you understand what to do next.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {sessionIncludes.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-[#0f1524] border border-white/5 rounded-xl p-5 hover:border-red-500/30 transition-colors">
                  <Icon className="w-6 h-6 text-red-400 mb-3" />
                  <h3 className="text-white font-bold text-sm mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="pricing-section">
        <ServicePricingCards cards={sessionCards} />
      </div>

      {/* KodeCare Feature Card */}
      <section className="pb-16 -mt-8">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-2xl p-8 md:p-10 bg-gradient-to-br from-red-600/10 to-orange-600/5 border border-red-500/20">
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-red-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">KodeCare</h3>
                    <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide">Save 33%</span>
                  </div>
                  <p className="text-gray-300 mb-4">KodeCare is for active builders who want consistent support, not one-off sessions. You get dedicated weekly time slots, priority scheduling, continuous project guidance, and a lower hourly rate.</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400">
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> $50/hr (vs $75)</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> 10hr minimum/month</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> Priority scheduling</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> Dedicated weekly slots</span>
                  </div>
                </div>
                <div className="flex flex-col items-center md:items-end gap-2 shrink-0">
                  <div className="text-4xl font-bold text-white">$50<span className="text-lg font-normal text-gray-400">/hr</span></div>
                  <p className="text-xs text-gray-500">10hr minimum/month</p>
                  <a href="/services/kodecare">
                    <Button className="mt-2 bg-white/10 border border-white/20 text-white hover:bg-white/20 px-8 py-5 text-base font-semibold">
                      Explore KodeCare
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
          { title: "Choose your session type", desc: "Pick 1 hour, 2 hours, or apply for KodeCare if you need ongoing support." },
          { title: "Complete the intake form", desc: "Share your app details, current blockers, and what you want to accomplish." },
          { title: "Select an available time", desc: "You’ll receive scheduling options by email." },
          { title: "Pay for the session", desc: "Complete payment to lock in your session." },
          { title: "Receive confirmation", desc: "Get your confirmation email with the meeting link." },
          { title: "Join the call", desc: "Show up, share your screen, and we’ll build, debug, or improve the app together." },
        ]}
      />

      {/* Post-payment note */}
      <section className="pb-12 -mt-4">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl px-6 py-4 text-center">
            <p className="text-blue-300 text-sm">After payment, you’ll complete your details and we’ll schedule your session.</p>
          </div>
        </div>
      </section>

      <ServiceFAQ items={[
        { q: "What can we cover in one hour?", a: "A focused issue, bug fix, architecture question, prompt improvement, UI cleanup, or feature build. If the issue is larger, I’ll help you identify the best next step before the hour ends." },
        { q: "Do I need to prepare anything?", a: "Have your app URL ready, know your top goal, and be ready to screen share. If you have screenshots, errors, or examples of what is not working, bring those too." },
        { q: "Can you work on a live app?", a: "Yes. We can work directly on your deployed app or your development environment." },
        { q: "Do I need to share my screen?", a: "Yes. Screen sharing lets us work together quickly and keeps the session focused on your actual app." },
        { q: "Are sessions recorded?", a: "No. Sessions are private and not recorded unless you request it." },
        { q: "How does KodeCare work?", a: "You apply, we confirm fit, then you get 10+ hours per month at the discounted rate with priority scheduling and dedicated weekly time slots." },
      ]} />

      <ServiceCTA
        headline="Stop spinning your wheels and get expert help on your app."
        buttons={[
          { label: "Book 1 Hour", onClick: () => handleAddToCart("1hr") },
          { label: "Book 2 Hours", onClick: () => handleAddToCart("2hr") },
        ]}
      />
    </div>
  );
}