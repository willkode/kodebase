import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Zap, Workflow, MessageSquare, Settings, Plus, FileText, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import AgentSkillCard from '@/components/learn/AgentSkillCard';
import { AGENT_SKILLS } from '@/lib/agentSkillsData';

const HOW_IT_WORKS = [
  {
    icon: MessageSquare,
    title: 'You ask the agent something',
    desc: 'You give the AI a normal request — "build me a landing page" or "review my code".',
  },
  {
    icon: Zap,
    title: 'The agent activates a skill',
    desc: 'Based on your request, the agent loads the matching skill — a focused playbook of rules and best practices.',
  },
  {
    icon: Workflow,
    title: 'You get expert-level output',
    desc: 'The skill guides the agent step-by-step so the result follows real engineering and design standards, not guesses.',
  },
];

export default function AgentSkills() {
  return (
    <div className="bg-[#0a0e17] min-h-screen text-white">
      <SEO
        pageName="AgentSkills"
        title="Agent Skills — Specialized AI Playbooks for Builders | KodeBase"
        description="Agent Skills are focused, expert-level playbooks the AI uses on demand — for code reviews, security audits, design, accessibility, and more. Learn how Will Kode uses them to ship better apps."
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-gray-800/50">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-[420px] h-[420px] bg-orange-500/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="container mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-red-600/15 border border-red-500/30 rounded-full px-4 py-1.5 mb-6">
              <Sparkles className="w-4 h-4 text-red-300" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-red-200">
                AI Agent Capabilities
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight">
              Agent Skills —{' '}
              <span className="bg-gradient-to-r from-red-400 via-rose-400 to-orange-400 bg-clip-text text-transparent">
                expert playbooks
              </span>{' '}
              the AI activates on demand.
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Skills are focused, opinionated guides that give the AI agent real expertise on a specific
              topic — code review, security audits, design, accessibility, and more. Instead of guessing,
              the agent loads the right skill for the job and follows a proven playbook.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#skills">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-5 font-semibold rounded-xl">
                  Browse Skills <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </a>
              <Link to="/learn/superagent">
                <Button className="border border-gray-700 bg-[#161b22] hover:bg-[#1a2332] text-white px-6 py-5 font-semibold rounded-xl">
                  See SuperAgent Overview
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How to install instructions */}
      <section className="py-16 border-b border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">How to install a skill in Base44</h2>
            <p className="text-gray-400 text-sm">
              Copy any skill prompt below, then follow these 4 steps to save it into your Base44 account.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Settings, num: '01', title: 'Open Settings', desc: 'Go to your Base44 settings page.' },
              { icon: FileText, num: '02', title: 'Open Skills', desc: 'Click the Skills tab in settings.' },
              { icon: Plus, num: '03', title: 'Add Skill', desc: 'Press "Add Skill" then choose "Start from scratch".' },
              { icon: Save, num: '04', title: 'Paste & Save', desc: 'Paste the copied prompt and save the skill to your account.' },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-[#111827] border border-gray-800 rounded-2xl p-5 hover:border-red-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center shrink-0">
                    <step.icon className="w-4 h-4 text-red-300" />
                  </div>
                  <span className="text-[11px] font-bold tabular-nums tracking-[0.2em] text-gray-500">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-white font-semibold mb-1 text-sm">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 border-b border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">How skills work</h2>
            <p className="text-gray-400">
              You don't need to learn anything new — you just chat with the agent like normal. Skills run
              quietly in the background to make every response sharper.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {HOW_IT_WORKS.map((s, i) => (
              <div
                key={s.title}
                className="bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-red-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center">
                    <s.icon className="w-5 h-5 text-red-300" />
                  </div>
                  <span className="text-[11px] font-bold tabular-nums tracking-[0.2em] text-gray-500">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-white font-semibold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills grid */}
      <section id="skills" className="py-20 border-b border-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Available skills</h2>
            <p className="text-gray-400">
              Each skill is a focused playbook — short enough to stay sharp, deep enough to deliver real
              expertise. The agent activates the matching skill for your request automatically.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AGENT_SKILLS.map((skill) => (
              <AgentSkillCard key={skill.name} skill={skill} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Want help building with skills?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Book a 1-on-1 session with Will Kode to set up custom agent skills for your own Base44 app —
            or grab the prompt library to apply them yourself.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/services/kode-sessions">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-5 font-semibold rounded-xl">
                Book a Kode Session <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link to="/PromptLibrary">
              <Button className="border border-gray-700 bg-[#161b22] hover:bg-[#1a2332] text-white px-6 py-5 font-semibold rounded-xl">
                Browse Prompt Library
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}