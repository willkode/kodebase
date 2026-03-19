import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, MessageSquare, Zap, Award, ChevronRight, Code, TrendingUp, Bot, Target, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
}];


const expertise = [
{ icon: TrendingUp, label: "Growth & SEO" },
{ icon: Code, label: "Full-Stack Dev" },
{ icon: Bot, label: "AI & Automation" },
{ icon: Target, label: "Infrastructure" },
{ icon: Rocket, label: "Base44 Partner" }];


const coreSkills = [
{ category: "Infrastructure & Security", items: "Linux/Windows, DNS, firewalls, SSL/TLS, IAM/RBAC, backups, monitoring" },
{ category: "AI & Automation", items: "Base44 agents, prompts, retrieval, task orchestration, internal tools" },
{ category: "Cloud & Edge", items: "Cloudflare Workers/D1/KV/R2, serverless functions, cron, webhooks" },
{ category: "Software", items: "JavaScript/TypeScript, Node/Deno, Python, REST APIs, Stripe/Paddle, PostgreSQL" }];


export default function AboutWillKode() {
  return (
    <div className="bg-[#0a0e17]">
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
              What Drives Us <span className="text-red-500">Every Day</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) =>
            <div
              key={index}
              className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all group">

                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500/30 transition-colors">
                  <value.icon className="w-6 h-6 text-red-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm">{value.description}</p>
              </div>
            )}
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
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/1939ee83c_Gemini_Generated_Image_7at8du7at8du7at8.png"
                  alt="Will Kode"
                  className="w-full aspect-square object-cover object-top" />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent"></div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-red-400"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-rose-400"></div>

              {/* Expertise badges */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex flex-wrap gap-2">
                  {expertise.map((item, index) =>
                  <div
                    key={index}
                    className="bg-[#0a0e17]/90 backdrop-blur-sm border border-gray-700 rounded-full px-3 py-1.5 flex items-center gap-2">

                      <item.icon className="w-3 h-3 text-red-400" />
                      <span className="text-xs text-gray-300">{item.label}</span>
                    </div>
                  )}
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
                Senior IT & AI Leader
                <span className="block text-red-400">Base44 Partner & Moderator</span>
              </h2>

              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  30+ years running servers, networks, and software projects from planning to production. Built and led teams, owned uptime and security, and delivered full-stack apps and automation.
                </p>
                
                <p>
                  The last 3 years focused on AI workflows and Base44: partner, trusted moderator, and builder of AI-assisted apps including agents, automations, client portals, payments, and edge deployments.
                </p>

                <div className="bg-[#1a2332] border border-gray-800 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-3">Core Skills:</p>
                  <div className="space-y-3">
                    {coreSkills.map((skill, index) =>
                    <div key={index}>
                        <p className="text-sm text-white font-medium">{skill.category}</p>
                        <p className="text-xs text-gray-500">{skill.items}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <Link to="/About">
                <Button className="bg-red-600 text-white my-4 px-6 py-3 text-sm font-medium rounded-lg inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 shadow h-9 hover:bg-red-700">
                  Learn More About Will Kode <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>);

}