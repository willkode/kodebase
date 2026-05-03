import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Users, MessageSquare, Zap, Award, Code, TrendingUp, Bot, Target, Rocket,
  Server, Cpu, Cloud, Code2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeader from './SectionHeader';

const values = [
  { icon: Users, title: 'Developer-First', description: 'Built by developers, for developers. We understand your workflow and challenges.' },
  { icon: MessageSquare, title: 'Community Driven', description: 'Your feedback shapes our platform. We grow together as a community.' },
  { icon: Zap, title: 'Speed & Efficiency', description: 'Tools designed to accelerate your development process, not slow it down.' },
  { icon: Award, title: 'Quality First', description: 'Every feature is tested and refined to meet professional standards.' },
];

const expertise = [
  { icon: TrendingUp, label: 'Growth & SEO' },
  { icon: Code, label: 'Full-Stack Dev' },
  { icon: Bot, label: 'AI & Automation' },
  { icon: Target, label: 'Infrastructure' },
  { icon: Rocket, label: 'Base44 Partner' },
];

const coreSkills = [
  { icon: Server, category: 'Infrastructure & Security', items: 'Linux/Windows, DNS, firewalls, SSL/TLS, IAM/RBAC, backups, monitoring' },
  { icon: Bot, category: 'AI & Automation', items: 'Base44 agents, prompts, retrieval, task orchestration, internal tools' },
  { icon: Cloud, category: 'Cloud & Edge', items: 'Cloudflare Workers/D1/KV/R2, serverless functions, cron, webhooks' },
  { icon: Code2, category: 'Software', items: 'JavaScript/TypeScript, Node/Deno, Python, REST APIs, Stripe/Paddle, PostgreSQL' },
];

export default function AboutWillKodeRedesigned() {
  return (
    <div className="bg-white dark:bg-[#0a0e17]">
      {/* Values Section */}
      <section className="relative py-20 lg:py-28 bg-slate-50 dark:bg-[#0f1923] overflow-hidden">
        {/* Background grid + glow */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-rose-500/8 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <SectionHeader
            eyebrow="OUR VALUES"
            titleStart="What Drives Us"
            titleAccent="Every Day"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative bg-white dark:bg-gradient-to-br dark:from-[#1a2332] dark:to-[#141b28] border border-slate-200 dark:border-white/5 rounded-2xl p-6 hover:border-red-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-500/5 overflow-hidden"
              >
                {/* Hover accent */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-red-500/20 to-rose-500/10 rounded-xl flex items-center justify-center mb-4 border border-red-500/20 group-hover:border-red-500/40 group-hover:scale-110 transition-all">
                  <value.icon className="w-6 h-6 text-red-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{value.title}</h3>
                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Will Kode Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-red-600/8 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-red-500/20 via-rose-500/10 to-transparent rounded-3xl blur-2xl pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-red-900/30 to-rose-900/30 border border-red-500/20 shadow-2xl shadow-red-900/20">
                <img
                  src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/ef981c1e3_will-kode-profile-2.png"
                  alt="Will Kode"
                  className="w-full aspect-square object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/30 to-transparent" />

                {/* Expertise badges floating at bottom */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex flex-wrap gap-2">
                    {expertise.map((item, index) => (
                      <div
                        key={index}
                        className="bg-[#0a0e17]/95 backdrop-blur-md border border-red-500/20 rounded-full px-3 py-1.5 flex items-center gap-2 hover:border-red-500/50 transition-colors"
                      >
                        <item.icon className="w-3 h-3 text-red-400" />
                        <span className="text-xs text-gray-200 font-medium">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative corner brackets */}
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-red-400 rounded-tl-md" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-rose-400 rounded-br-md" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 text-[10px] uppercase tracking-[0.28em] font-bold text-red-300 border border-red-500/30 bg-red-500/10 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                ABOUT WILL KODE
              </span>

              <h2
                className="text-3xl lg:text-5xl font-black uppercase text-slate-900 dark:text-white leading-[1.05] tracking-tight"
                style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
              >
                Senior IT & AI Leader
                <span className="block bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 dark:from-red-400 dark:via-rose-400 dark:to-orange-400 bg-clip-text text-transparent">
                  Base44 Partner & Moderator
                </span>
              </h2>

              <div className="space-y-4 text-slate-700 dark:text-gray-300 leading-relaxed">
                <p>
                  30+ years running servers, networks, and software projects from planning to production. Built and led teams, owned uptime and security, and delivered full-stack apps and automation.
                </p>
                <p>
                  The last 3 years focused on AI workflows and Base44: partner, trusted moderator, and builder of AI-assisted apps including agents, automations, client portals, payments, and edge deployments.
                </p>
              </div>

              {/* Core Skills card */}
              <div className="relative bg-slate-50 dark:bg-gradient-to-br dark:from-[#1a2332] dark:to-[#0f141c] border border-slate-200 dark:border-white/5 rounded-2xl p-5 overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />
                <p className="text-xs text-red-700 dark:text-red-300 font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5" /> Core Skills
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {coreSkills.map((skill, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <skill.icon className="w-4 h-4 text-red-700 dark:text-red-300" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm text-slate-900 dark:text-white font-semibold mb-0.5">{skill.category}</p>
                        <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">{skill.items}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/About" className="inline-block">
                <Button className="bg-[#01091d] hover:bg-[#0a1a3a] dark:bg-red-600 dark:hover:bg-red-500 text-white px-7 py-6 text-sm font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-red-600/30 transition-all hover:shadow-red-600/50">
                  Learn More About Will Kode <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}