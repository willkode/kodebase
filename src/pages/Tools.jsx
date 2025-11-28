import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Zap, Users, Layers, ArrowRight, Star } from "lucide-react";

const stats = [
  { value: '25+', label: 'Pro Tools' },
  { value: '150+', label: 'UI Components' },
  { value: '200+', label: 'Prompt Templates' },
  { value: '2,000+', label: 'Active Users' },
];

const toolCategories = [
  {
    name: 'AI Prompt Engineering',
    tools: [
      { name: 'Prompt Generator', description: 'Advanced multi-stage prompt generation with context analysis', icon: '🚀', url: 'https://pro.kodebase.us/PromptEngineLP' },
      { name: 'Prompt Analyzer', description: 'Deep quality analysis with optimization suggestions', icon: '📊', url: 'https://pro.kodebase.us/PromptAnalyzerLP' },
      { name: 'Prompt Library', description: '150+ production-ready prompts for APIs & workflows', icon: '📚', url: 'https://pro.kodebase.us/APILibraryLP' },
      { name: 'Addon Prompts', description: 'Specialized prompts for advanced features', icon: '🔌', url: 'https://pro.kodebase.us/PromptEngineLP' },
      { name: 'SaaS Ideas', description: 'AI-generated SaaS concepts with full implementation plans', icon: '💡', url: 'https://pro.kodebase.us/MVPMapperLP' },
      { name: 'Workflows', description: 'Automated multi-step AI workflows', icon: '⚡', url: 'https://pro.kodebase.us/PromptEngineLP' },
    ]
  },
  {
    name: 'UI/UX Design',
    tools: [
      { name: 'UI Generator', description: 'Generate beautiful UI templates instantly', icon: '🎨', url: 'https://pro.kodebase.us/UIGeneratorLP' },
      { name: 'MVP Mapper', description: 'Transform ideas into structured projects', icon: '🗺️', url: 'https://pro.kodebase.us/MVPMapperLP' },
      { name: 'PromptLabs', description: 'Interactive prompt engineering playground', icon: '🧪', url: 'https://pro.kodebase.us/PromptEngineLP' },
    ]
  },
  {
    name: 'Developer Tools',
    tools: [
      { name: 'Tasks', description: 'Manage your projects and tasks', icon: '📋', url: 'https://pro.kodebase.us/MVPMapperLP' },
      { name: 'Spaces', description: 'Lightweight VPS environment', icon: '☁️', url: 'https://pro.kodebase.us/SpacesLP' },
      { name: 'Resources', description: 'Documentation and guides', icon: '📖', url: 'https://pro.kodebase.us/APILibraryLP' },
    ]
  }
];

const steps = [
  { number: '01', title: 'Generate', description: 'Use AI-powered tools to generate prompts, UI kits, and design systems tailored to your brand' },
  { number: '02', title: 'Customize', description: 'Refine and adjust generated assets with our advanced editing tools and component library' },
  { number: '03', title: 'Ship', description: 'Export production-ready code and deploy to your favorite platform in minutes' },
];

const testimonials = [
  { quote: "KodeBase cut my development time by 70%. The prompt library alone is worth the subscription.", name: "Sarah Chen", role: "Indie Maker" },
  { quote: "Finally, a tool that understands the vibe coder workflow. It's like having a senior dev on demand.", name: "Marcus Rodriguez", role: "Startup Founder" },
  { quote: "The UI Kit Generator saved me weeks of design work. Generated a complete design system in minutes.", name: "Priya Patel", role: "Product Designer" },
];

export default function Tools() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        {/* Glowing orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6 text-center">
          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 text-sm text-red-300">
              <Sparkles className="w-4 h-4" />
              Prompt Engine v4 Released!
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">NEW</span>
            </span>
            <span className="inline-flex items-center gap-2 bg-gray-800/50 border border-gray-700 rounded-full px-4 py-2 text-sm text-gray-300">
              <Zap className="w-4 h-4" />
              25+ Pro Tools Available
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-white">Build </span>
            <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent">10x Faster</span>
            <br />
            <span className="text-white">With AI-Native Tools</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-10">
            The complete toolkit for vibe coders: Advanced prompts, UI generation, design system tools, and production-ready components. Ship MVPs in hours, not weeks.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg shadow-red-500/25">
              <Zap className="w-5 h-5 mr-2" />
              Subscribe now - $5/mo
            </Button>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:text-white hover:bg-gray-800/50 px-8 py-6 text-lg rounded-lg">
              <Sparkles className="w-5 h-5 mr-2" />
              Explore 25+ Tools
            </Button>
          </div>

          {/* Promo Banner */}
          <div className="inline-block bg-[#1a2332] border border-amber-500/30 rounded-xl p-5 mb-10">
            <div className="flex items-center gap-2 justify-center text-amber-400 font-medium mb-2">
              <Star className="w-4 h-4" />
              Limited Time Launch Offer
              <Star className="w-4 h-4" />
            </div>
            <p className="text-gray-300 text-sm">
              Use code <span className="bg-gray-700 px-2 py-1 rounded font-mono text-white">LAUNCH50</span> to get <span className="text-white font-bold">50% off</span> your first month
            </p>
            <p className="text-gray-500 text-xs mt-2">
              $5/mo → $2.50/mo • Full access to all 25+ tools • Cancel anytime
            </p>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              50% off launch pricing
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              Cancel anytime
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              2,000+ developers
            </span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">25+ Pro Tools</h2>
            <p className="text-gray-400 text-lg">Everything you need to build, design, and ship production-ready applications</p>
          </div>

          {toolCategories.map((category, catIndex) => (
            <div key={catIndex} className="mb-12">
              <h3 className="text-xl font-semibold text-red-400 mb-6">{category.name}</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.tools.map((tool, toolIndex) => (
                  <a 
                    key={toolIndex}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all group"
                  >
                    <div className="text-3xl mb-3">{tool.icon}</div>
                    <h4 className="font-semibold text-white mb-2 group-hover:text-red-400 transition-colors flex items-center gap-2">
                      {tool.name}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h4>
                    <p className="text-gray-500 text-sm">{tool.description}</p>
                  </a>
                ))}
              </div>
            </div>
          ))}

          <div className="text-center">
            <Button className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3">
              Explore All Tools
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg">From idea to production in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl font-black text-red-500/20 mb-4">{step.number}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Loved by Builders</h2>
            <p className="text-gray-400 text-lg">Join 2,000+ developers shipping faster with KodeBase</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6">
                <p className="text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-rose-500 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-gray-500 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 to-rose-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Build Faster?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Join thousands of developers shipping MVPs 10x faster with AI-native tools
          </p>

          <div className="inline-block bg-[#1a2332] border border-gray-700 rounded-xl p-8 mb-8">
            <div className="text-3xl font-bold text-white mb-2">$5/month</div>
            <p className="text-gray-400 mb-4">Full access to all tools • Cancel anytime</p>
            <p className="text-green-400 text-sm mb-6">💚 Launch offer: Use LAUNCH50 for 50% off</p>
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-6 font-semibold text-lg">
              Get Started
            </Button>
            <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm text-gray-500">
              <span>25+ Pro Tools</span>
              <span>•</span>
              <span>150+ Components</span>
              <span>•</span>
              <span>Priority Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Join the Vibe Coding Revolution</h2>
          <p className="text-gray-400 text-lg mb-8">2,000+ developers are already building faster. Your turn.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
              Start Building Now
            </Button>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800/50 px-8 py-6 text-lg">
              Join Community
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}