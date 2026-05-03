import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Zap, Heart, Rocket, BookOpen, Users, ExternalLink } from 'lucide-react';
import { Button } from "@/components/ui/button";
import SEO from '@/components/SEO';

const DISCORD_INVITE_URL = "https://discord.com/invite/cwEv93EwBA";

const channels = [
  { emoji: '💬', name: '#ask-will', desc: 'Direct access to Will Kode for questions and advice' },
  { emoji: '🚀', name: '#ship-it', desc: 'Showcase what you built and get real feedback' },
  { emoji: '🐛', name: '#debug-help', desc: 'Post your bugs, get unstuck fast with community help' },
  { emoji: '🎓', name: '#resources', desc: 'Exclusive prompts, templates, and tutorials for members' },
  { emoji: '🔥', name: '#wins', desc: 'Celebrate your launches and milestones with the crew' },
  { emoji: '🤝', name: '#collab', desc: 'Find teammates, partners, or co-founders for your project' },
];

const perks = [
  { icon: Zap, title: 'Early Access', desc: 'Get first look at new tools, features, and content before anyone else.', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
  { icon: MessageCircle, title: 'Direct Access to Will', desc: 'Ask questions and get real answers from a 30-year developer.', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  { icon: BookOpen, title: 'Exclusive Resources', desc: 'Members-only prompts, templates, and walkthroughs.', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
  { icon: Heart, title: 'Supportive Builders', desc: 'No gatekeeping. Everyone here started somewhere.', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
];

export default function Community() {
  return (
    <>
      <SEO pageName="Community" title="KodeBase Community" description="Join the KodeBase Discord — a free community for vibe coders building with AI." />
      <div className="bg-white text-slate-900 dark:bg-[#0a0e17] dark:text-white min-h-screen">

        {/* Hero */}
        <section className="relative pt-28 pb-24 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#5865F2]/15 rounded-full blur-[160px] pointer-events-none" />
          <div className="absolute top-20 left-10 w-64 h-64 bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              {/* Discord badge */}
              <div className="inline-flex items-center gap-2 bg-[#5865F2]/15 border border-[#5865F2]/30 rounded-full px-5 py-2 mb-8">
                <svg className="w-4 h-4 text-[#5865F2]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/>
                </svg>
                <span className="text-[#7289da] text-sm font-semibold">Free to Join — Always</span>
              </div>

              <h1
                className="text-5xl md:text-7xl font-black leading-tight mb-6"
                style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
              >
                <span className="text-slate-900 dark:text-white">Build Together. </span>
                <span className="text-[#5865F2]">Grow Together.</span>
              </h1>

              <p className="text-slate-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                A free Discord community for vibe coders learning to build full-stack apps with AI. Ask questions, share projects, and level up alongside fellow builders.
              </p>

              <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
                <Button className="bg-[#5865F2] hover:bg-[#4752C4] text-white h-14 px-10 text-lg font-bold gap-3 rounded-xl">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/>
                  </svg>
                  Join the Discord
                </Button>
              </a>
            </motion.div>
          </div>
        </section>

        {/* Perks */}
        <section className="py-20 border-t border-slate-200 dark:border-white/5">
          <div className="container mx-auto px-6 max-w-5xl">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-3xl sm:text-4xl font-black uppercase mb-3"
                style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
              >
                <span className="text-slate-900 dark:text-white">Why </span>
                <span className="text-red-600 dark:text-red-500">Join?</span>
              </h2>
              <p className="text-slate-600 dark:text-gray-400 max-w-xl mx-auto">Everything you get when you become part of the KodeBase community.</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {perks.map((perk, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`bg-white dark:bg-[#111827] border ${perk.border} rounded-xl p-6 shadow-sm dark:shadow-none`}
                >
                  <div className={`w-11 h-11 rounded-lg ${perk.bg} flex items-center justify-center mb-4`}>
                    <perk.icon className={`w-5 h-5 ${perk.color}`} />
                  </div>
                  <h3 className="text-slate-900 dark:text-white font-bold mb-2">{perk.title}</h3>
                  <p className="text-slate-600 dark:text-gray-500 text-sm leading-relaxed">{perk.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Channels */}
        <section className="py-20 bg-slate-50 dark:bg-[#0d1220] border-t border-slate-200 dark:border-white/5">
          <div className="container mx-auto px-6 max-w-4xl">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-3xl sm:text-4xl font-black uppercase mb-3"
                style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
              >
                <span className="text-slate-900 dark:text-white">Inside the </span>
                <span className="text-[#5865F2]">Server</span>
              </h2>
              <p className="text-slate-600 dark:text-gray-400 max-w-xl mx-auto">Active channels built for builders at every stage.</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-3">
              {channels.map((ch, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 rounded-xl p-5 hover:border-[#5865F2]/40 transition-colors shadow-sm dark:shadow-none"
                >
                  <span className="text-2xl leading-none mt-0.5">{ch.emoji}</span>
                  <div>
                    <p className="text-[#4752C4] dark:text-[#7289da] font-mono font-semibold text-sm mb-1">{ch.name}</p>
                    <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">{ch.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#5865F2]/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#5865F2]/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="container mx-auto px-6 relative z-10 text-center max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-4xl sm:text-5xl font-black uppercase mb-4 text-slate-900 dark:text-white"
                style={{ fontFamily: '"Saira Semi Condensed", sans-serif' }}
              >
                Ready to Build?
              </h2>
              <p className="text-slate-600 dark:text-gray-400 text-lg mb-8">
                It's free. It's open. Your next breakthrough might be one conversation away.
              </p>
              <a href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
                <Button className="bg-[#5865F2] hover:bg-[#4752C4] text-white h-14 px-12 text-lg font-bold gap-3 rounded-xl">
                  <ExternalLink className="w-5 h-5" />
                  Join Free on Discord
                </Button>
              </a>
            </motion.div>
          </div>
        </section>

      </div>
    </>
  );
}