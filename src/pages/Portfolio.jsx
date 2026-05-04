import React from "react";
import { ExternalLink } from "lucide-react";
import SEO from "@/components/SEO";

// Edit this list to add or update your apps.
const apps = [
  {
    title: "Reddit Sonar",
    description: "Moderation tool for the Base44 subreddit. Scans latest posts and comments for rule violations, with deep user insights to spot spammers and bots.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/e251088a8_image.png",
    tags: ["Moderation", "Reddit", "Insights", "Bots"]
  },
  {
    title: "KodeOS",
    description: "The ultimate toolkit for vibecoders — prompts, AI model APIs, agent kits, and MCP servers, all in one place. The curated toolkit that turns vibecoding into shipping.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/bd0bd6e0e_67aacf7ce_screenshot.png",
    tags: ["Toolkit", "AI", "MCP", "Agents"],
    url: "https://kodeos.us"
  },
  {
    title: "Prompted",
    description: "Hands-on training for AI app builders. Courses built from real-world experience that teach you how to write better prompts and turn them into fully working applications.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/2cec4d9c8_cf4020b58_screenshot.png",
    tags: ["Education", "Prompt Engineering", "AI"],
    url: "https://promptedacademy.com"
  },
  {
    title: "KodeCMS",
    description: "Custom development agency platform that designs, builds, and automates websites, CRMs, and marketing — tailored to your exact workflow. Replace your patchwork tools with a custom-built growth system.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/33fdf1d30_4e79c3b6f_screenshot.png",
    tags: ["CMS", "Marketing", "CRM"],
    url: "https://kodecms.us/"
  },
  {
    title: "CultivateHR",
    description: "Simple, role-based HR for growing teams. From hiring to offboarding — everything your team needs to manage people, track time, run payroll, and stay compliant.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/8d6f480c6_305aa9099_screenshot.png",
    tags: ["HR", "Payroll", "SaaS"],
    url: "https://cultivatehr.base44.app/"
  },
  {
    title: "KA",
    description: "30 years of expertise meets AI-powered speed. We've generated $100M+ in client revenue and now build 10x faster with AI. Battle-tested marketing plus cutting-edge dev.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/2fbbddd2f_e3d34a1f3_screenshot.png",
    tags: ["Agency", "MVP", "AI"],
    url: "https://kodeagency.us"
  },
  {
    title: "ALT Ctrl",
    description: "Your AI coach for live streaming. An AI-powered live stream coach for creators on TikTok, Twitch, and YouTube Live that learns your style and gives smart alerts to help you stay engaging.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/a51fb8b4c_36ae30742_screenshot.png",
    tags: ["Live Streaming", "AI", "Creators"],
    url: "https://altctrl.us/"
  },
  {
    title: "SparkDX",
    description: "Developer Experience (DX) platform. Customer support hub, project management, feedback and roadmap, status management, knowledge base, AI FAQ, AI insights and analytics, inbox, and more.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0960bb8ce_Sparkdx.png",
    tags: ["DX", "DevTools", "SaaS"],
    url: "#"
  },
  {
    title: "KodePush",
    description: "Web push notifications for Base44 apps. Drop-in component, OneSignal-powered, built for vibecoders who want to re-engage users without the integration headache.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/0343b50ef_generated_image.png",
    tags: ["Push Notifications", "Engagement", "Base44"],
    url: "https://push.kodebase.us"
  },
  {
    title: "KodeRender",
    description: "On-demand rendering and screenshot service for Base44 apps. Generate previews, social cards, and dynamic images from your app with a single API call.",
    image: "https://media.base44.com/images/public/6929fb00a7a87c74088419c3/629f21007_generated_image.png",
    tags: ["Rendering", "API", "Base44"],
    url: "https://render.kodebase.us"
  }
];

export default function Portfolio() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO
        pageName="Portfolio"
        title="Portfolio — Apps Built by Will Kode"
        description="A showcase of apps built by Will Kode and the KodeBase team."
      />

      {/* Hero */}
      <section className="relative pt-20 pb-12 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Portfolio
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              A collection of apps and tools built with AI, Base44, and a 30-year background in software.
            </p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {apps.map((app, i) => (
              <div
                key={i}
                className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden flex flex-col hover:border-gray-700 transition-colors"
              >
                {app.image && (
                  <div className="aspect-video bg-[#0d1117] overflow-hidden">
                    <img
                      src={app.image}
                      alt={app.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-white font-bold text-lg mb-2">{app.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 flex-1">{app.description}</p>
                  {app.tags && app.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {app.tags.map((tag, j) => (
                        <span
                          key={j}
                          className="bg-[#0d1117] border border-gray-800 text-gray-300 text-xs rounded-full px-3 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {app.url && (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-semibold"
                    >
                      View Live <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}