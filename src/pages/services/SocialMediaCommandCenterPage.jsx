import React from "react";
import {
  Bot,
  Sparkles,
  Image as ImageIcon,
  Calendar,
  Megaphone,
  CheckSquare,
  Clock,
  Plug,
  ListChecks,
  BarChart3,
  Tag,
  Zap,
} from "lucide-react";
import SEO from "@/components/SEO";
import ServiceHero from "@/components/services/ServiceHero";
import ServiceIncludes from "@/components/services/ServiceIncludes";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServiceBestFit from "@/components/services/ServiceBestFit";
import ServicePricingCards from "@/components/services/ServicePricingCards";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceForm from "@/components/services/ServiceForm";

const scrollToForm = () => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });
const scrollToFeatures = () => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
const scrollToPricing = () => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });

const includesItems = [
  { icon: Tag, title: "Brand Profile", desc: "Teach the AI your business once — voice, audience, services, and style." },
  { icon: Sparkles, title: "AI Post Generator", desc: "Platform-specific captions, hooks, hashtags, and CTAs in seconds." },
  { icon: ImageIcon, title: "AI Image Workflow", desc: "Image prompt builder and visual creation for every post type." },
  { icon: Calendar, title: "Content Calendar", desc: "Monthly, weekly, and list views with platform and status filters." },
  { icon: Megaphone, title: "Campaign Planner", desc: "Build full campaigns around offers, launches, and events." },
  { icon: CheckSquare, title: "Approval Queue", desc: "Review, edit, and approve posts before they go live." },
  { icon: Clock, title: "Scheduling System", desc: "Schedule by date, time, platform, and campaign." },
  { icon: Plug, title: "Platform Connections", desc: "Built-in account areas for FB, IG, LinkedIn, and X." },
  { icon: ListChecks, title: "Publishing Logs", desc: "Track every attempt — success, failure, retries, and URLs." },
  { icon: BarChart3, title: "Analytics Foundation", desc: "Performance fields for impressions, engagement, and clicks." },
];

const featureBlocks = [
  {
    icon: Tag,
    title: "Brand Profile",
    headline: "Teach the AI Your Brand Once",
    copy: "Your users create a brand profile that guides every post the AI generates. It stores their business details, audience, tone, services, offers, calls to action, hashtag preferences, and words to avoid — so AI content sounds like the business, not generic.",
    items: ["Business name", "Website", "Industry", "Target audience", "Brand voice", "Products / services", "Offers", "Calls to action", "Hashtag preferences", "Image style", "Words to use", "Words to avoid"],
  },
  {
    icon: Sparkles,
    title: "AI Post Generator",
    headline: "Generate Platform-Specific Posts in Seconds",
    copy: "Users enter a topic, choose a goal, select a platform, and generate polished content. Different versions for Facebook, LinkedIn, Instagram, and X — no more copy-pasting the same post everywhere.",
    items: ["Main caption", "Short version", "Long version", "Hook options", "Hashtags", "Call to action", "Platform-specific formatting", "Image prompt", "Suggested posting time"],
  },
  {
    icon: ImageIcon,
    title: "AI Image Workflow",
    headline: "Create Visual Content Without Starting From Scratch",
    copy: "An AI image generation workflow or image prompt builder so users can create visuals for their posts — promos, quote graphics, campaign visuals, product posts, events, and branded social graphics.",
    items: ["Square post image", "Landscape image", "Story image", "Promo graphic", "Quote graphic", "Service announcement", "Campaign visual", "Branded background", "Educational visual"],
  },
  {
    icon: Calendar,
    title: "Content Calendar",
    headline: "Plan Every Post From One Calendar",
    copy: "Users view all upcoming content in a clean calendar. Filter by platform, campaign, status, and date to always know what is drafted, scheduled, approved, or published.",
    items: ["Monthly view", "Weekly view", "List view", "Platform filter", "Campaign filter", "Status filter"],
  },
  {
    icon: Megaphone,
    title: "Campaign Planner",
    headline: "Build Full Campaigns Instead of One-Off Posts",
    copy: "Create organized content plans around offers, launches, events, promotions, or ongoing brand awareness. Generate a complete content plan for a campaign instead of one post at a time.",
    items: ["Campaign name", "Goal", "Offer", "Start date", "End date", "Target audience", "Platforms", "Content themes", "Posting frequency", "Campaign posts"],
  },
  {
    icon: CheckSquare,
    title: "Approval Queue",
    headline: "Keep Control Before Anything Goes Live",
    copy: "AI creates the content, but your users stay in control. The approval workflow lets teams, agencies, or clients review posts before they're scheduled or published.",
    items: ["Draft", "Needs Review", "Approved", "Scheduled", "Published", "Failed", "Archived"],
  },
  {
    icon: Clock,
    title: "Scheduling System",
    headline: "Schedule Content Ahead of Time",
    copy: "Schedule posts by date, time, platform, and campaign. Built as a manual scheduling system first, then upgraded to real auto-publishing when API access and platform permissions are available.",
    items: ["Date and time picker", "Platform selection", "Time zone support", "Campaign linking", "Publishing status", "Scheduled queue", "Manual publishing fallback"],
  },
  {
    icon: Plug,
    title: "Platform Connection Area",
    headline: "Built With Real Platform Integrations in Mind",
    copy: "A platform account area for Facebook, Instagram, LinkedIn, and X. Each platform shows connection status, publishing availability, permissions, token status, and sync issues. Auto-posting depends on each platform's API access, account type, permissions, and approval requirements.",
    items: ["Facebook Pages", "Instagram Business", "LinkedIn Company Pages", "X / Twitter", "More platforms can be added later"],
  },
  {
    icon: ListChecks,
    title: "Publishing Logs",
    headline: "Track Every Publishing Attempt",
    copy: "Every scheduled or published post is tracked with a publishing log so users see what published successfully, what failed, and what needs attention.",
    items: ["Post", "Platform", "Scheduled time", "Attempt time", "Status", "Error message", "External post URL", "Retry count"],
  },
  {
    icon: BarChart3,
    title: "Analytics Foundation",
    headline: "Foundation for Social Performance Tracking",
    copy: "Basic post performance fields so users can track results over time. Depending on platform access, analytics can be entered manually or synced through supported integrations.",
    items: ["Impressions", "Likes", "Comments", "Shares", "Clicks", "Engagement rate", "Platform URL", "Last synced date"],
  },
];

const painPoints = [
  "They don't know what to post",
  "They don't post consistently",
  "They waste time rewriting content for each platform",
  "They need images but don't have design help",
  "They forget scheduled posts",
  "They have no approval process",
  "They manage content across too many disconnected tools",
  "They want automation but still need control",
];

const bestFitItems = [
  "Marketing agencies",
  "Coaches and consultants",
  "Local businesses",
  "Real estate professionals",
  "Contractors",
  "Gyms and fitness brands",
  "Course creators",
  "SaaS founders",
  "Personal brands",
  "Ecommerce businesses",
  "Community platforms",
  "Franchise systems",
  "Client portals",
];

const faqItems = [
  { q: "Does this work in any Base44 app?", a: "Yes. The system is built directly into your existing Base44 app, matching your structure, roles, and design." },
  { q: "Can it auto-post to social platforms?", a: "Auto-posting depends on each platform's API access, account type, and approval requirements. The Auto-Publisher package adds real publishing where eligible." },
  { q: "Which platforms are supported?", a: "Facebook Pages, Instagram Business, LinkedIn Company Pages, and X / Twitter. More can be added later." },
  { q: "Do my users need their own AI keys?", a: "No. The AI workflows use your app's existing AI integration so your users don't manage keys themselves." },
  { q: "Can I white-label this for clients?", a: "Yes. Since it lives inside your Base44 app, it inherits your branding and roles." },
  { q: "What's the typical timeline?", a: "Starter builds in about 1–2 weeks. Pro typically 2–4 weeks. Auto-Publisher depends on platform approvals." },
  { q: "Can I upgrade later?", a: "Yes. Start with Starter or Pro and add Auto-Publishing when you're ready." },
];

export default function SocialMediaCommandCenterPage() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  const pricingCards = [
    {
      title: "Starter AI Content System",
      subtitle: "AI content creation & planning",
      price: "$250",
      priceNote: "flat price",
      features: [
        "Brand profile setup",
        "AI post generator",
        "Platform-specific captions",
        "Hashtag suggestions",
        "Image prompt generator",
        "Post library",
        "Basic content calendar",
        "Draft & approval statuses",
        "Manual copy/paste publishing (no auto-posting)",
      ],
      ctaLabel: "Start With Starter",
      onCTA: scrollToForm,
    },
    {
      title: "Pro Social Media Manager",
      subtitle: "Full planning & approval system",
      price: "$250",
      priceNote: "flat price",
      features: [
        "Everything in Starter",
        "Campaign planner",
        "30-day content generation",
        "Advanced content calendar",
        "Approval queue & reviewer notes",
        "Post templates",
        "AI image workflow",
        "Scheduling dashboard (manual publish reminders)",
        "Publishing logs",
        "Basic analytics foundation",
        "Manual publishing only — no auto-posting",
      ],
      ctaLabel: "Build the Pro System",
      onCTA: scrollToForm,
      featured: true,
      badge: "Most Popular",
    },
    {
      title: "Auto-Publisher System",
      subtitle: "Real platform publishing",
      price: "$250",
      priceNote: "flat price",
      features: [
        "Everything in Pro",
        "Real auto-posting to connected accounts",
        "Facebook Page publishing",
        "LinkedIn company publishing",
        "Instagram Business publishing (where eligible)",
        "X / Twitter publishing (where eligible)",
        "OAuth connection workflow",
        "Token status tracking",
        "Failed post handling & retry",
        "Integration testing",
      ],
      ctaLabel: "Request Auto-Publishing",
      onCTA: scrollToForm,
    },
  ];

  const formFields = [
    { name: "full_name", label: "Full Name", placeholder: "Your full name", required: true },
    { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com", required: true },
    { name: "phone", label: "Phone Number", type: "tel", placeholder: "(555) 555-5555" },
    { name: "company_name", label: "Company / App Name", placeholder: "Your company or app" },
    { name: "app_url", label: "Base44 App URL", placeholder: "https://yourapp.base44.app" },
    { name: "package", label: "Which Package Fits Best?", type: "select", placeholder: "Select a package", options: [
      { value: "starter", label: "Starter — AI Content System ($250)" },
      { value: "pro", label: "Pro — Social Media Manager ($250)" },
      { value: "auto-publisher", label: "Auto-Publisher System ($250)" },
      { value: "not-sure", label: "Not sure yet" },
    ]},
    { name: "platforms_needed", label: "Platforms Needed", type: "select", placeholder: "Select primary platform", options: [
      { value: "facebook", label: "Facebook" },
      { value: "instagram", label: "Instagram" },
      { value: "linkedin", label: "LinkedIn" },
      { value: "x-twitter", label: "X / Twitter" },
      { value: "multiple", label: "Multiple platforms" },
      { value: "all", label: "All major platforms" },
    ]},
    { name: "timeline", label: "Timeline", type: "select", placeholder: "Select timeline", options: [
      { value: "asap", label: "ASAP" },
      { value: "1-2-weeks", label: "1–2 weeks" },
      { value: "1-month", label: "1 month" },
      { value: "flexible", label: "Flexible" },
    ]},
    { name: "project_description", label: "Tell Me About Your App & Users", type: "textarea", placeholder: "What does your app do? Who are your users? What kind of content do they need to publish?", required: true, fullWidth: true },
    { name: "notes", label: "Anything Else?", type: "textarea", placeholder: "Extra context, questions, or notes", fullWidth: true },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="SocialMediaCommandCenter"
        title="AI Social Media Command Center for Base44 Apps"
        description="Add a complete AI-powered social media management system inside your Base44 app — content generation, calendar, campaigns, approvals, scheduling, and publishing."
      />

      <ServiceHero
        badge="AI Social Media Build for Base44"
        badgeIcon={Bot}
        headline="Turn Your Base44 App Into an"
        highlightedText="AI Social Media Command Center"
        subheadline="A custom social media management system built directly inside your Base44 app — so your users can create, approve, schedule, and publish content with AI."
        priceCallout="One Flat Price · $250 Per Package"
        buttons={[
          { label: "Book Your Build", onClick: scrollToForm },
          { label: "See What's Included", onClick: scrollToFeatures },
        ]}
      />

      {/* Supporting Copy / Trust */}
      <section className="pb-4 -mt-4">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <p className="text-gray-400 text-sm leading-relaxed">
            Most businesses struggle to post consistently because social media takes too much time — captions, images, hashtags, scheduling, approvals, and platform-specific formatting. This service solves that by adding a complete AI-powered content system inside your app. No more scattered tools. No more blank-page content stress. No more jumping between apps.
          </p>
          <p className="text-gray-500 text-xs mt-4">
            Built for Base44 app owners, agencies, SaaS builders, coaches, local businesses, and service providers.
          </p>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-white text-center mb-4">Social Media Should Not Feel Like a Full-Time Job</h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10 leading-relaxed">
            Your clients and users know they need to post more — but the process is messy. Coming up with ideas, writing captions, creating images, formatting for each platform, remembering when to post, and tracking what's already gone live. Most businesses post randomly, stop completely, or pay for another expensive tool that doesn't connect to their actual workflow.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
            {painPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-3 bg-[#161b22] border border-gray-800 rounded-lg px-5 py-4">
                <Zap className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">{point}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-300 text-sm mt-10 max-w-2xl mx-auto">
            Your Base44 app can become the place where all of that gets handled.
          </p>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Add a Complete AI Social Media System Inside Your App</h2>
          <p className="text-gray-300 leading-relaxed mb-3">
            I'll build a custom social media management dashboard directly into your Base44 app. Your users can generate posts with AI, create image prompts or AI visuals, organize campaigns, review drafts, approve content, schedule posts, and track publishing activity from one clean dashboard.
          </p>
          <p className="text-gray-400 leading-relaxed">
            This turns your app into more than software — it becomes a content engine.
          </p>
        </div>
      </section>

      <div id="features">
        <ServiceIncludes title="What Gets Built Into Your Base44 App" items={includesItems} columns={4} />
      </div>

      {/* Detailed Feature Blocks */}
      <section className="py-16 bg-[#0d1117]">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Every Feature, In Detail</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureBlocks.map((block, i) => {
              const Icon = block.icon;
              return (
                <div key={i} className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 flex flex-col">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-11 h-11 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-1">{block.title}</p>
                      <h3 className="text-lg font-bold text-white leading-tight">{block.headline}</h3>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{block.copy}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {block.items.map((item, j) => (
                      <span key={j} className="bg-[#0d1117] border border-gray-800 text-gray-300 text-xs rounded-full px-3 py-1.5">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceBestFit title="Built for Apps That Need Content Automation" items={bestFitItems} />

      <section className="pb-8 -mt-4">
        <div className="container mx-auto px-6 max-w-2xl text-center">
          <p className="text-gray-400 text-sm leading-relaxed">
            If your users need to create and publish content, this system can become one of the most valuable parts of your app.
          </p>
        </div>
      </section>

      <ServiceProcess
        title="How the Build Process Works"
        steps={[
          { title: "App Review", desc: "I review your existing Base44 app structure, pages, roles, data models, and current user flow." },
          { title: "System Planning", desc: "I map where the social media manager should live and how it connects to your current workflow." },
          { title: "Core Build", desc: "Dashboard, brand profile, AI generator, calendar, campaigns, approvals, and scheduling." },
          { title: "AI Setup", desc: "Configure AI workflows for posts, platform-specific content, hashtags, image prompts, and campaigns." },
          { title: "Publishing Workflow", desc: "Add the publishing structure, platform account area, logs, statuses, and scheduling queue." },
          { title: "Testing & Handoff", desc: "Test the system, document what was built, and show you how to use it." },
        ]}
      />

      {/* Pricing */}
      <div id="pricing">
        <section className="pt-8 pb-2">
          <div className="container mx-auto px-6 max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-white mb-3">Choose the Level That Fits Your App</h2>
            <p className="text-gray-400 text-sm">Start small or go all-in. Every package is built directly into your Base44 app.</p>
          </div>
        </section>
        <ServicePricingCards cards={pricingCards} />
      </div>

      <ServiceForm
        title="Book Your Build"
        subtitle="Tell me about your Base44 app and which package fits. I'll get back to you within 48 hours with next steps."
        serviceType="Social Media Command Center"
        fields={formFields}
        thankYouPath="/services/thank-you/inquiry"
        accentClass="bg-red-600 hover:bg-red-500"
        twoColumn
      />

      <ServiceFAQ items={faqItems} />

      <ServiceCTA
        headline="Ready to turn your app into a content engine?"
        subheadline="Book your build and I'll review your app, scope the system, and get started."
        buttons={[
          { label: "Book Your Build", onClick: scrollToForm },
          { label: "View Pricing", onClick: scrollToPricing },
        ]}
      />
    </div>
  );
}