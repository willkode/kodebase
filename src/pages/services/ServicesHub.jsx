import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Video, Bug, Shield, Lock, Rocket, ArrowRight, CheckCircle2, Heart, Target, ScanSearch, Bot, Package, Megaphone, TrendingUp } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import SchemaMarkup from "@/components/SchemaMarkup";
import { promptPackages } from "@/lib/promptPackages";
import { trackEvent } from "@/components/GoogleAnalytics";

const services = [
  { icon: Video, title: "Kode Sessions", desc: "Live calls where you book time with Will to build, debug, and improve your apps.", price: "From $75/hr", cta: "Book Now", path: "/services/kode-sessions", color: "purple", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/6db95f704_generated_image.png" },
  { icon: Bug, title: "ER Service", desc: "Fast app audit with a report and prompts to fix issues.", price: "From $50", cta: "Start Audit", path: "/services/er-service", color: "orange", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/91aa1c88d_generated_image.png" },
  { icon: Shield, title: "Security Audit + Fix", desc: "Security-focused review for auth, access, roles, and data exposure issues.", price: "From $50", cta: "Start Security Audit", path: "/services/security-audit", color: "emerald", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/79fd6a99a_generated_image.png" },
  { icon: TrendingUp, title: "SEO Audit + Fix", desc: "Full SEO audit with a report and fix prompts. Backed by 10 years of SEO experience.", price: "From $50", cta: "Start SEO Audit", path: "/services/seo-audit", color: "green", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/86034792a_generated_image.png" },
  { icon: Lock, title: "Sentinel Pro", desc: "Custom Sentinel setup plus security hardening for serious apps.", price: "$250", cta: "Apply Now", path: "/services/sentinel-pro", color: "red", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a89ae3f21_generated_image.png" },
  { icon: Rocket, title: "Hire Me", desc: "Custom project work, advanced fixes, and scoped development.", price: "Custom Quote", cta: "Request a Quote", path: "/services/hire-me", color: "blue", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/d522881ff_generated_image.png" },
  { icon: Heart, title: "KodeCare", desc: "Monthly support retainers for ongoing development, fixes, and growth.", price: "From $500/mo", cta: "Learn More", path: "/services/kodecare", color: "pink", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/69f07002a_generated_image.png" },
  { icon: Target, title: "Go To Market", desc: "Live strategy sessions to build your Reddit, LinkedIn, and X audience without looking spammy.", price: "$100/hr", cta: "Book Now", path: "/services/go-to-market", color: "teal", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e7058d6a7_generated_image.png" },
  { icon: Megaphone, title: "AI Social Media Command Center", desc: "AI-powered social media management built directly into your Base44 app — content, scheduling, and analytics in one place.", price: "Custom", cta: "Learn More", path: "/services/social-media-command-center", color: "purple", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e7058d6a7_generated_image.png" },
  { icon: ScanSearch, title: "RLS Scanner", desc: "Paste your Base44 API key and instantly visualize every entity's RLS rules — catch the security holes the built-in scanner misses.", price: "Free", cta: "Run Scanner", path: "/rls-auditor", color: "cyan", image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/6ff246143_generated_image.png" },
];

const pricingSummary = [
  { name: "Kode Sessions", price: "$75/hr" },
  { name: "Monthly Retainer", price: "$50/hr (10hr min)" },
  { name: "ER Service", price: "$50" },
  { name: "ER Audit + Fix", price: "$125" },
  { name: "Security Audit", price: "$50" },
  { name: "Security Audit + Fix", price: "$125" },
  { name: "SEO Audit", price: "$50" },
  { name: "SEO Audit + Fix", price: "$125" },
  { name: "Sentinel Pro", price: "$250" },
  { name: "Hire Me", price: "Custom Quote" },
  { name: "KodeCare 10", price: "$500/mo" },
  { name: "KodeCare 20", price: "$1,000/mo" },
  { name: "KodeCare 40", price: "$2,000/mo" },
  { name: "Go To Market", price: "$100/hr" },
  { name: "RLS Scanner", price: "Free" },
];

const guidePairs = [
  { need: "Need live help building or debugging?", answer: "Kode Sessions", path: "/services/kode-sessions" },
  { need: "Need a quick app review?", answer: "ER Service", path: "/services/er-service" },
  { need: "Concerned about security?", answer: "Security Audit + Fix", path: "/services/security-audit" },
  { need: "Want more search traffic?", answer: "SEO Audit + Fix", path: "/services/seo-audit" },
  { need: "Want premium monitoring setup?", answer: "Sentinel Pro", path: "/services/sentinel-pro" },
  { need: "Need custom work?", answer: "Hire Me", path: "/services/hire-me" },
  { need: "Need ongoing monthly support?", answer: "KodeCare", path: "/services/kodecare" },
  { need: "Need help getting your first users?", answer: "Go To Market", path: "/services/go-to-market" },
  { need: "Want to audit your app's RLS security rules?", answer: "RLS Scanner", path: "/rls-auditor" },
];

const faqItems = [
  { q: "Which service should I choose?", a: "If you need live help, go with Kode Sessions. If you want a review of your app, ER Service is the fastest option. For security-specific issues, choose Security Audit. For full security setup, Sentinel Pro. For anything custom, use Hire Me." },
  { q: "Do I need to use Base44?", a: "Most services are optimized for Base44 apps, but Hire Me projects can involve other platforms as well." },
  { q: "Do you work on existing apps only?", a: "No. Sessions and Hire Me work for new builds too. Audits require an existing app to review." },
  { q: "How fast do you deliver?", a: "Sessions are live and scheduled within days. Audits are typically delivered within 24–48 hours. Custom projects depend on scope." },
  { q: "What happens after I pay?", a: "You'll receive a confirmation email with next steps. For audits, the review begins immediately. For sessions, you'll get scheduling links." },
  { q: "Can I add fixes later?", a: "Yes. You can start with an audit-only package and upgrade to include fixes at any time." },
];

export default function ServicesHub() {
  // GA4: view_item_list — fire once on mount
  React.useEffect(() => {
    try {
      trackEvent('view_item_list', {
        item_list_name: 'Services Hub',
        items: services.map((s, i) => ({
          item_name: s.title,
          item_category: 'service',
          index: i,
        })),
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const handleSelectService = (s) => {
    try {
      trackEvent('select_item', {
        item_list_name: 'Services Hub',
        items: [{
          item_name: s.title,
          item_category: 'service',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  };

  const handleSelectPromptPackage = (p) => {
    try {
      trackEvent('select_item', {
        item_list_name: 'Prompt Packages (Hub)',
        items: [{
          item_name: p.name,
          item_category: 'prompt_package',
        }],
      });
    } catch (_e) { /* non-blocking */ }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="Services" title="Services — Work With Will Kode" />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "KodeBase Services",
        "description": "Live coding sessions, app audits, security reviews, and custom build help for vibe coders and founders.",
        "itemListElement": services.map((s, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "url": `https://kodebase.us${s.path}`,
          "name": s.title
        }))
      }} />
      <SchemaMarkup schema={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kodebase.us" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://kodebase.us/services" }
        ]
      }} />

      {/* Hero */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Work With <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Will Kode</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Live coding sessions, app audits, security reviews, and custom build help for vibe coders and founders.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/services/kode-sessions">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-base font-semibold shadow-lg shadow-red-500/25">
                  Book a Session
                </Button>
              </Link>
              <a href="#compare">
                <Button className="bg-white/10 border border-white/20 text-white hover:bg-white/20 px-8 py-6 text-base font-semibold">
                  Compare Services
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden flex flex-col hover:border-gray-700 transition-colors"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0a0e17]">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                    <s.icon className="w-4 h-4 text-red-400" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm mb-4 flex-1">{s.desc}</p>
                <p className="text-gray-200 font-semibold text-sm mb-4">{s.price}</p>
                <Link to={s.path} onClick={() => handleSelectService(s)}>
                  <Button className="w-full bg-white/10 border border-white/20 text-white hover:bg-white/20">
                    {s.cta} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prompt Packages */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-2 text-red-400 text-xs font-semibold uppercase tracking-wider mb-3">
                  <Package className="w-4 h-4" />
                  Prompt Packages
                </div>
                <h2 className="text-3xl font-bold text-white">Pro-Grade Prompt Libraries</h2>
                <p className="text-gray-400 text-sm mt-2 max-w-xl">
                  Ready-to-use prompt systems you can drop into your Base44 app — DIY install or done-for-you setup.
                </p>
              </div>
              <Link to="/services/prompt-packages">
                <Button className="bg-white/10 border border-white/20 text-white hover:bg-white/20 whitespace-nowrap">
                  View All Packages <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {promptPackages.map((p, i) => (
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden flex flex-col hover:border-gray-700 transition-colors"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#0a0e17]">
                    <img
                      src={p.card_image}
                      alt={p.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-transparent to-transparent" />
                    {p.badge && (
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider">
                        {p.badge}
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">{p.name}</h3>
                    <p className="text-gray-500 text-xs mb-3">{p.tagline}</p>
                    <p className="text-gray-400 text-sm mb-4 flex-1">{p.short_description}</p>
                    <p className="text-gray-200 font-semibold text-sm mb-4">
                      {p.priceLabel} <span className="text-gray-500 font-normal">DIY</span>
                      <span className="text-gray-600"> · </span>
                      {p.setup_total_label} <span className="text-gray-500 font-normal">setup</span>
                    </p>
                    <Link to={`/services/prompt-packages/${p.slug}`} onClick={() => handleSelectPromptPackage(p)}>
                      <Button className="w-full bg-white/10 border border-white/20 text-white hover:bg-white/20">
                        View Package <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Which Service Is Right */}
      <section className="py-16 bg-[#0d1117]" id="compare">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-white text-center mb-10">Which Service Is Right for You?</h2>
          <div className="space-y-3">
            {guidePairs.map((g, i) => (
              <Link to={g.path} key={i} className="flex items-center justify-between bg-[#161b22] border border-gray-800 rounded-xl px-6 py-4 hover:border-gray-700 transition-colors group">
                <span className="text-gray-300 text-sm">{g.need}</span>
                <span className="text-red-400 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  {g.answer} <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Summary */}
      <section className="py-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-white text-center mb-10">Pricing at a Glance</h2>
          <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden">
            {pricingSummary.map((p, i) => (
              <div key={i} className={`flex items-center justify-between px-6 py-4 ${i !== pricingSummary.length - 1 ? 'border-b border-gray-800' : ''}`}>
                <span className="text-gray-300 text-sm">{p.name}</span>
                <span className="text-white font-semibold text-sm">{p.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-white text-center mb-10">How It Works</h2>
          <div className="grid sm:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Choose", desc: "Pick the service that fits your need" },
              { step: "02", title: "Fill Out", desc: "Complete the intake form" },
              { step: "03", title: "Book or Apply", desc: "Pay, schedule, or submit your application" },
              { step: "04", title: "Get Started", desc: "Receive confirmation and next steps" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-sm mx-auto mb-3">{s.step}</div>
                <h3 className="text-white font-semibold text-sm mb-1">{s.title}</h3>
                <p className="text-gray-400 text-xs">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceFAQ items={faqItems} />

      <ServiceCTA
        headline="Need help right now?"
        buttons={[
          { label: "Book a Kode Session", onClick: () => window.location.href = "/services/kode-sessions" },
          { label: "Start an ER Audit", onClick: () => window.location.href = "/services/er-service" },
        ]}
      />
    </div>
  );
}