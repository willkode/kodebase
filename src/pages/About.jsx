import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { 
  Users, 
  MessageSquare, 
  Zap, 
  Award, 
  ChevronRight,
  Code,
  TrendingUp,
  Bot,
  Target,
  Rocket
} from "lucide-react";

const values = [
  {
    icon: Users,
    title: "Developer-First",
    description: "Built by developers, for developers. We understand your workflow and challenges."
  },
  {
    icon: MessageSquare,
    title: "Community Driven",
    description: "Your feedback shapes our platform. We grow together as a community."
  },
  {
    icon: Zap,
    title: "Speed & Efficiency",
    description: "Tools designed to accelerate your development process, not slow it down."
  },
  {
    icon: Award,
    title: "Quality First",
    description: "Every feature is tested and refined to meet professional standards."
  }
];

const expertise = [
  { icon: TrendingUp, label: "Marketing Strategy" },
  { icon: Code, label: "Full-Stack Dev" },
  { icon: Bot, label: "AI Integration" },
  { icon: Target, label: "CRO Optimization" },
  { icon: Rocket, label: "SaaS Building" }
];

const workHistory = [
  "Web application development",
  "Desktop software development", 
  "Network administration",
  "Information security"
];

export default function About() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/10 rounded-full blur-[150px]"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <span className="text-sm text-red-300">About KodeBase</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-white mb-6">
              Building the Future of
              <span className="block bg-gradient-to-r from-red-400 via-red-500 to-rose-400 bg-clip-text text-transparent">
                Development
              </span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              We're on a mission to empower developers with the tools they need to build amazing products faster, more efficiently, and with greater confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-red-400"></span>
              OUR VALUES
              <span className="w-8 h-[2px] bg-red-400"></span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              What drives us every day
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all group"
              >
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500/30 transition-colors">
                  <value.icon className="w-6 h-6 text-red-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Will Kode Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-red-900/30 to-rose-900/30 border border-red-500/20">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/6d3044a95_Gemini_Generated_Image_2bff3r2bff3r2bff1.png"
                  alt="Will Kode"
                  className="w-full aspect-square object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent"></div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-red-400"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-rose-400"></div>

              {/* Expertise badges */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex flex-wrap gap-2">
                  {expertise.map((item, index) => (
                    <div 
                      key={index}
                      className="bg-[#0a0e17]/90 backdrop-blur-sm border border-gray-700 rounded-full px-3 py-1.5 flex items-center gap-2"
                    >
                      <item.icon className="w-3 h-3 text-red-400" />
                      <span className="text-xs text-gray-300">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium">
                <span className="w-8 h-[2px] bg-red-400"></span>
                ABOUT WILL KODE
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                30 Years in Development.
                <span className="block text-red-400">16 Years in Marketing.</span>
              </h2>

              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  I started as a heavy full-stack developer, building web apps, desktop apps, and managing servers long before "full-stack" was a trendy title.
                </p>
                
                <div className="bg-[#1a2332] border border-gray-800 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-2">I worked in:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {workHistory.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                        <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <p>
                  For decades, coding was my foundation. Then I spent 16 years in digital marketing, SEO, and conversion optimization, helping brands build growth systems that actually scale.
                </p>
                
                <p>
                  That mix — <span className="text-white font-semibold">deep technical skill + deep marketing experience</span> — is what shaped the creator I am today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why I Built KodeBase Section */}
      <section className="py-16 lg:py-24 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-3">
                <span className="w-8 h-[2px] bg-red-400"></span>
                THE ORIGIN STORY
                <span className="w-8 h-[2px] bg-red-400"></span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white">
                Why I Built KodeBase
              </h2>
            </div>

            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p className="text-lg">
                I hit the same wall over and over again:
              </p>
              
              <div className="grid md:grid-cols-3 gap-4">
                {["Traditional development was too slow.", "Too expensive.", "Too disconnected from real business growth."].map((item, index) => (
                  <div key={index} className="bg-[#1a2332] border border-red-500/20 rounded-lg p-4 text-center">
                    <p className="text-white font-medium">{item}</p>
                  </div>
                ))}
              </div>

              <p>
                So I went back to my roots. I rebuilt myself into a <span className="text-white font-semibold">modern full-stack developer specializing in AI-native software</span>. I embraced tools like Base44, Lovable, Replit, Cursor, and built custom AI agents to handle the repetitive, slow parts of development.
              </p>

              <div className="bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-500/30 rounded-xl p-6">
                <p className="text-lg text-white font-medium mb-4">Now I help creators, founders, and teams build:</p>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "Marketing strategy that connects to revenue",
                    "Full-stack apps built fast with AI",
                    "Advanced AI integrations",
                    "CRO-driven user experiences",
                    "Complete SaaS products from idea to launch"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-300">
                      <ChevronRight className="w-4 h-4 text-red-400 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 text-center">
                <p className="text-xl text-white font-medium">
                  I believe the future of software belongs to builders who embrace AI — <span className="text-red-400">not as a shortcut, but as a force multiplier.</span>
                </p>
                <p className="text-2xl font-bold text-white mt-4">
                  KodeBase is where that future is happening.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-r from-red-900/40 to-rose-900/40 border border-red-500/30 rounded-2xl p-8 lg:p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Join Us on This Journey
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
              Whether you're a solo builder, agency, or startup founder, we'd love to have you in the KodeBase community.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 text-lg font-semibold rounded-lg">
                Get Started Free
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-lg">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}