import React from "react";
import { Link } from "react-router-dom";
import { Library, ArrowRight, CheckCircle2, Sparkles, Layers, ShieldCheck } from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import { promptPackages } from "@/lib/promptPackages";
import { trackEvent } from "@/components/GoogleAnalytics";

const scrollToPackages = () =>
  document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });

const includesItems = [
  { icon: Sparkles, title: "Battle-Tested Prompts", desc: "Every prompt is field-tested on real builds — not theory." },
  { icon: Layers, title: "Structured Systems", desc: "Prompts that produce consistent, high-grade output every time." },
  { icon: ShieldCheck, title: "Production Quality", desc: "Built for shipping real products, not just experiments." },
  { icon: Library, title: "Lifetime Updates", desc: "When prompts get better, you get the updates — free." },
];

const faqItems = [
  { q: "What is a prompt package?", a: "A curated bundle of professionally engineered prompts that work together to help you build a complete system — planning, scaffolding, building, reviewing, and shipping." },
  { q: "Which AI tools do these work with?", a: "All of them. ChatGPT, Claude, Gemini, Cursor, and any AI coding assistant. The prompts are platform-agnostic." },
  { q: "Do I get future prompt updates?", a: "Yes. Every package includes lifetime updates — when prompts improve, you get the new versions automatically." },
  { q: "Can I upgrade later?", a: "Yes. Buy any package today and upgrade later by paying the difference." },
  { q: "Is this a subscription?", a: "No. Every package is a one-time purchase with lifetime access and updates." },
  { q: "Do you offer custom packages?", a: "Yes — Enterprise Stack includes custom prompt request credits, or you can hire me directly via the Hire Me service." },
];

export default function PromptPackagesPage() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // GA4: view_item_list for prompt packages
  React.useEffect(() => {
    try {
      trackEvent('view_item_list', {
        item_list_name: 'Prompt Packages',
        items: promptPackages.map((p, i) => ({
          item_name: p.name,
          item_category: 'prompt_package',
          index: i,
          price: typeof p.salePrice === 'number' ? p.salePrice : (typeof p.price === 'number' ? p.price : undefined),
        })),
      });
    } catch (_e) { /* non-blocking */ }
  }, []);

  const handleSelectPackage = (p) => {
    try {
      trackEvent('select_item', {
        item_list_name: 'Prompt Packages',
        items: [{
          item_name: p.name,
          item_category: 'prompt_package',
          price: typeof p.salePrice === 'number' ? p.salePrice : (typeof p.price === 'number' ? p.price : undefined),
        }],
      });
    } catch (_e) { /* non-blocking */ }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="PromptPackages"
        title="Kode Marketing Engine — Prompt Packages by KodeBase"
        description="The Kode Marketing Engine — professionally engineered prompt packages for social, email, SMS, and auto-blogging systems. Buy standalone or get the all-in-one bundle."
      />

      <ServiceHero
        badge="Limited Time · 45% OFF All Packages"
        badgeIcon={Library}
        headline="Scale your app with content engines that drive"
        highlightedText="traffic and conversions"
        subheadline="The Kode Marketing Engine gives you pro-grade prompt systems for social content, email, SMS, and auto-blogging — so you can build marketing systems that attract users, nurture leads, and turn attention into growth. Buy only what you need, or get the complete all-in-one bundle."
        priceCallout="🔥 45% OFF · One-Time Purchase · Lifetime Updates · Optional Done-For-You Setup"
        buttons={[
          { label: "Browse Packages", onClick: scrollToPackages },
          { label: "How It Works", onClick: () => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" }) },
        ]}
      />

      <ServiceIncludes title="Why Prompt Packages?" items={includesItems} columns={4} />

      {/* Packages Grid */}
      <section id="packages" className="py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex justify-center mb-4">
            <span className="inline-flex items-center gap-2 bg-green-600/15 border border-green-500/40 text-green-300 text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
              🔥 Sale · 45% Off All Packages
            </span>
          </div>
          <h2 className="text-3xl font-bold text-white text-center mb-3">The Kode Marketing Engine</h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Buy a single system, or get the all-in-one bundle. Each package can be installed yourself or done-for-you.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promptPackages.map((pkg) => (
              <div
                key={pkg.slug}
                className={`relative bg-[#161b22] border rounded-2xl overflow-hidden flex flex-col ${
                  pkg.badge ? "border-red-500/40" : "border-gray-800"
                }`}
              >
                {pkg.badge && (
                  <div className="absolute top-3 right-3 z-10 bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {pkg.badge}
                  </div>
                )}

                {pkg.card_image && (
                  <div className="aspect-video bg-[#0d1117] overflow-hidden border-b border-gray-800">
                    <img
                      src={pkg.card_image}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-1">{pkg.name}</h3>
                  <p className="text-gray-400 text-sm">{pkg.tagline}</p>
                </div>

                <div className="mb-5">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    {pkg.salePercent ? (
                      <>
                        <span className="text-3xl font-bold text-white">{pkg.salePriceLabel}</span>
                        <span className="text-lg text-gray-500 line-through">{pkg.priceLabel}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-green-600 text-white px-2 py-0.5 rounded-full">
                          {pkg.salePercent}% Off
                        </span>
                      </>
                    ) : (
                      <span className="text-3xl font-bold text-white">{pkg.priceLabel}</span>
                    )}
                    <span className="text-gray-500 text-sm">one-time</span>
                  </div>
                  {pkg.setup_total_label && (
                    <p className="text-xs text-gray-400 mt-1">
                      Done-for-you setup:{" "}
                      {pkg.salePercent ? (
                        <>
                          <span className="text-white font-semibold">{pkg.saleSetupTotalLabel}</span>{" "}
                          <span className="text-gray-500 line-through">{pkg.setup_total_label}</span>
                        </>
                      ) : (
                        <span className="text-white font-semibold">{pkg.setup_total_label}</span>
                      )}{" "}
                      <span className="text-gray-500">(optional)</span>
                    </p>
                  )}
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-5">{pkg.short_description}</p>

                <ul className="space-y-2 mb-6 flex-1">
                  {pkg.features.slice(0, 5).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/services/prompt-packages/${pkg.slug}`}
                  onClick={() => handleSelectPackage(pkg)}
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-lg font-semibold text-sm transition-colors ${
                    pkg.badge
                      ? "bg-red-600 hover:bg-red-500 text-white"
                      : "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                  }`}
                >
                  View Package <ArrowRight className="w-4 h-4" />
                </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div id="how-it-works">
        <ServiceProcess
          title="How It Works"
          steps={[
            { title: "Pick a Package", desc: "Choose the package that fits your current build stage and goals." },
            { title: "Checkout", desc: "Add to cart, check out, and get instant access to your prompt library." },
            { title: "Use Anywhere", desc: "Drop the prompts into ChatGPT, Claude, Cursor, or any AI assistant." },
            { title: "Ship Faster", desc: "Get consistent, high-grade output and ship real systems faster." },
          ]}
        />
      </div>

      <ServiceFAQ items={faqItems} />

      <ServiceCTA
        headline="Ready to ship higher-grade systems?"
        subheadline="Pick a package and get started — lifetime access, lifetime updates."
        buttons={[
          { label: "Browse Packages", onClick: scrollToPackages },
        ]}
      />

      {/* Free Prompt Library link */}
      <section className="pb-20 -mt-4">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 text-center">
            <p className="text-gray-300 text-sm mb-3">
              Looking for free prompts to get started?
            </p>
            <Link
              to="/PromptLibrary"
              className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold text-sm"
            >
              Browse the free Prompt Library <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}