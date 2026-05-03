import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import SEO from '../components/SEO';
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
  { icon: TrendingUp, label: "Growth & SEO" },
  { icon: Code, label: "Full-Stack Dev" },
  { icon: Bot, label: "AI & Automation" },
  { icon: Target, label: "Infrastructure" },
  { icon: Rocket, label: "Base44 Partner" }
];

const coreSkills = [
  { category: "Infrastructure & Security", items: "Linux/Windows, DNS, firewalls, SSL/TLS, IAM/RBAC, backups, monitoring" },
  { category: "AI & Automation", items: "Base44 agents, prompts, retrieval, task orchestration, internal tools" },
  { category: "Cloud & Edge", items: "Cloudflare Workers/D1/KV/R2, serverless functions, cron, webhooks" },
  { category: "Software", items: "JavaScript/TypeScript, Node/Deno, Python, REST APIs, Stripe/Paddle, PostgreSQL" },
];

const workHistory = [
  { role: "Base44 Partner & Moderator", period: "2022–Present", desc: "Build AI agents, secure client portals, and internal tools; guide community best practices." },
  { role: "Freelance Contractor", period: "2021–2025", desc: "Projects for Saltmine, Expel, Indie Ridge, Chemboys, Sente Labs, mbanc, and more." },
  { role: "Senior Search Specialist, Charles River Interactive", period: "2020–2022", desc: "Enterprise sites: IDG, PCWorld, Macworld. Technical audits and Core Web Vitals." },
  { role: "Senior Marketing Manager, Velocity Restorations", period: "2015–2020", desc: "Scaled revenue from $8M to $60M+. Built marketing function and analytics stack." },
];

export default function About() {
  return (
    <div className="bg-white dark:bg-[#0a0e17] min-h-screen">
      <SEO 
        title="About KodeBase - Will Kode"
        description="Learn about KodeBase and Will Kode, a 30+ year IT veteran, Base44 Partner, and AI development expert helping builders create amazing apps."
        pageName="About"
      />
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/10 rounded-full blur-[150px]"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/15 dark:bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <span className="text-sm text-red-700 dark:text-red-300">About KodeBase</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-slate-900 dark:text-white mb-6">
              Building the Future of
              <span className="block bg-gradient-to-r from-red-600 via-red-500 to-rose-500 dark:from-red-400 dark:via-red-500 dark:to-rose-400 bg-clip-text text-transparent">
                Development
              </span>
            </h1>
            <p className="text-xl text-slate-700 dark:text-gray-400 leading-relaxed">
              We're on a mission to empower developers with the tools they need to build amazing products faster, more efficiently, and with greater confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-slate-50 dark:bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-red-700 dark:text-red-400 text-sm font-medium mb-3">
              <span className="w-8 h-[2px] bg-red-600 dark:bg-red-400"></span>
              OUR VALUES
              <span className="w-8 h-[2px] bg-red-600 dark:bg-red-400"></span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
              What drives us every day
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-[#1a2332] border border-slate-200 dark:border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all group shadow-sm dark:shadow-none"
              >
                <div className="w-12 h-12 bg-red-500/15 dark:bg-red-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500/25 dark:group-hover:bg-red-500/30 transition-colors">
                  <value.icon className="w-6 h-6 text-red-700 dark:text-red-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{value.title}</h3>
                <p className="text-slate-600 dark:text-gray-500 text-sm">{value.description}</p>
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
                  src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/34518ff87_Gemini_Generated_Image_cf74oacf74oacf74.png"
                  alt="Will Kode"
                  className="w-full aspect-square object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent dark:from-[#0a0e17] dark:via-transparent dark:to-transparent"></div>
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
                      <span className="text-xs text-white">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-red-700 dark:text-red-400 text-sm font-medium">
                <span className="w-8 h-[2px] bg-red-600 dark:bg-red-400"></span>
                ABOUT WILLIAM BURGESS
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                Senior IT & AI Leader
                <span className="block text-red-700 dark:text-red-400">Base44 Partner & Moderator</span>
              </h2>

              <div className="space-y-4 text-slate-700 dark:text-gray-400 leading-relaxed">
                <p>
                  30+ years running servers, networks, and software projects from planning to production. Built and led teams, owned uptime and security, and delivered full-stack apps and automation.
                </p>
                
                <p>
                  The last 3 years focused on AI workflows and Base44: partner, trusted moderator, and builder of AI-assisted apps including agents, automations, client portals, payments, and edge deployments.
                </p>

                <div className="bg-slate-50 dark:bg-[#1a2332] border border-slate-200 dark:border-gray-800 rounded-lg p-4">
                  <p className="text-sm text-slate-600 dark:text-gray-500 mb-3">Core Skills:</p>
                  <div className="space-y-3">
                    {coreSkills.map((skill, index) => (
                      <div key={index}>
                        <p className="text-sm text-slate-900 dark:text-white font-medium">{skill.category}</p>
                        <p className="text-xs text-slate-600 dark:text-gray-500">{skill.items}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <p>
                  Track record of measurable impact: <span className="text-slate-900 dark:text-white font-semibold">high-availability systems, faster delivery, and improved conversion.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Experience Section */}
      <section className="py-16 lg:py-24 bg-slate-50 dark:bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-red-700 dark:text-red-400 text-sm font-medium mb-3">
                <span className="w-8 h-[2px] bg-red-600 dark:bg-red-400"></span>
                PROFESSIONAL EXPERIENCE
                <span className="w-8 h-[2px] bg-red-600 dark:bg-red-400"></span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
                Career Highlights
              </h2>
            </div>

            <div className="space-y-4">
              {workHistory.map((job, index) => (
                <div key={index} className="bg-white dark:bg-[#1a2332] border border-slate-200 dark:border-gray-800 rounded-xl p-6 hover:border-red-500/30 transition-colors shadow-sm dark:shadow-none">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{job.role}</h3>
                    <span className="text-red-700 dark:text-red-400 text-sm font-medium">{job.period}</span>
                  </div>
                  <p className="text-slate-700 dark:text-gray-400">{job.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-500/30 rounded-xl p-6">
              <p className="text-lg text-slate-900 dark:text-white font-medium mb-4">Notable Projects & Results:</p>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  "Built multi-tenant client portals with AI agent helpers",
                  "Deployed edge APIs and schedulers on Cloudflare Workers",
                  "Implemented centralized error tracing and debug tooling",
                  "Led enterprise SEO improvements increasing traffic & conversions",
                  "Founder projects: KodeBase, VibeSpaces, Zasks"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-slate-700 dark:text-gray-300">
                    <ChevronRight className="w-4 h-4 text-red-700 dark:text-red-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-white dark:bg-[#1a2332] border border-slate-200 dark:border-gray-800 rounded-xl p-6 shadow-sm dark:shadow-none">
              <p className="text-sm text-slate-600 dark:text-gray-500 mb-3">Education & Community:</p>
              <p className="text-slate-700 dark:text-gray-300">BA, University of West Florida • Additional coursework: Advanced Competitive Strategy (LMU), Inspiring Leadership (CWRU), Exploratory Data Analysis (JHU)</p>
              <p className="text-slate-700 dark:text-gray-400 mt-2">Base44 Partner & Trusted Moderator — mentor builders, publish templates/prompts, and support production use cases.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/40 dark:to-rose-900/40 border border-red-500/30 rounded-2xl p-8 lg:p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Join Us on This Journey
            </h2>
            <p className="text-slate-700 dark:text-gray-400 text-lg max-w-2xl mx-auto mb-8">
              Whether you're a solo builder, agency, or startup founder, we'd love to have you in the KodeBase community.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-gradient-to-r dark:from-red-600 dark:to-red-700 dark:hover:from-red-700 dark:hover:to-red-800 text-white px-8 py-6 text-lg font-semibold rounded-lg">
                Get Started Free
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Link to={createPageUrl('Contact')}>
                <Button variant="outline" className="border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-white dark:bg-transparent dark:text-white dark:hover:bg-white/10 px-8 py-6 text-lg rounded-lg">
                  Contact Us
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button variant="outline" className="border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-white dark:bg-transparent dark:text-white dark:hover:bg-white/10 px-8 py-6 text-lg rounded-lg">
                  See My Portfolio
                </Button>
              </Link>
            </div>
            <p className="text-slate-700 dark:text-gray-400 text-sm mt-6">
              Want to earn for sharing KodeBase? <Link to="/affiliate" className="text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-medium">Join the affiliate program →</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}