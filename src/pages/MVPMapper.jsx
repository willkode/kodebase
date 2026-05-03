import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Map, Zap, ArrowRight, Layers, GitBranch, FileText, CheckCircle, Sparkles } from "lucide-react";
import { motion } from 'framer-motion';
import { trackEvent } from '@/components/GoogleAnalytics';

const features = [
  { icon: <Layers className="w-6 h-6" />, title: 'Feature Breakdown', description: 'Break your idea into structured, buildable features' },
  { icon: <GitBranch className="w-6 h-6" />, title: 'User Flows', description: 'Generate complete user journey maps automatically' },
  { icon: <FileText className="w-6 h-6" />, title: 'Tech Stack', description: 'Get AI-recommended technology stack for your project' },
  { icon: <CheckCircle className="w-6 h-6" />, title: 'Milestones', description: 'Create actionable development milestones' },
];

export default function MVPMapper() {
  const [idea, setIdea] = useState('');
  const navigate = useNavigate();
  const { data: user } = useQuery({ queryKey: ['user'], queryFn: () => base44.auth.me(), retry: false });

  const handleGenerate = () => {
    if (!user) {
      base44.auth.redirectToLogin();
      return;
    }
    try {
      trackEvent('tool_started', {
        tool_name: 'MVP Mapper',
        tool_id: 'mvp_mapper',
        has_input: !!idea.trim(),
      });
    } catch (_e) { /* non-blocking */ }
    navigate(`/MVPWizard?idea=${encodeURIComponent(idea)}`);
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen text-white overflow-hidden">
      {/* Premium Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-36 md:pb-28 overflow-hidden">
        {/* Ambient Background */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-500/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-red-500/5 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-2 mb-8"
            >
              <Sparkles className="w-4 h-4 text-red-400" />
              <span className="text-sm font-semibold text-red-300">Free Tool</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="text-white">Turn your idea into a</span>
              <br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                clear project plan
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
            >
              Transform your ideas into structured, actionable project plans. Go from concept to clear development roadmap in minutes.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/MVPWizard" className="flex-1 sm:flex-none">
                <Button className="w-full sm:w-auto bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-600/40 hover:-translate-y-1 group inline-flex items-center justify-center gap-2">
                  <Zap className="w-5 h-5 transition-transform group-hover:scale-110" />
                  Map Your MVP
                </Button>
              </Link>
              <Button variant="outline" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 hover:border-white/40 bg-transparent px-8 py-4 rounded-lg font-semibold transition-all duration-300">
                See Example Projects
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid - Premium Design */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What You Get</h2>
            <p className="text-gray-400 text-lg">Complete project planning in one intuitive tool</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="group bg-gradient-to-br from-white/8 to-white/3 border border-white/10 hover:border-red-500/40 rounded-xl p-6 transition-all duration-300 hover:bg-red-500/10 hover:shadow-lg hover:shadow-red-500/10 hover:-translate-y-2"
              >
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400 mb-4 group-hover:bg-red-500/30 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-white mb-2 group-hover:text-red-300 transition-colors">{feature.title}</h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Input Section - Premium */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/3 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 md:p-10 backdrop-blur-sm">
              <div className="mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Describe Your Idea</h3>
                <p className="text-gray-400">Tell us about your MVP and we'll create a structured roadmap</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="text-gray-300 text-sm font-medium mb-3 block">What's your MVP idea?</label>
                  <textarea 
                    className="w-full bg-[#0a0e17] border border-gray-700 hover:border-gray-600 focus:border-red-500 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 min-h-[140px] resize-none transition-all duration-300"
                    placeholder="Describe your app idea in as much detail as you can..."
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-red-600/40 hover:-translate-y-1 flex items-center justify-center gap-2 group"
                >
                  <Map className="w-5 h-5 transition-transform group-hover:scale-110" />
                  {user ? 'Generate Project Map' : 'Login or Sign Up'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA - Premium */}
      <section className="relative py-20 md:py-28">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 md:p-12 text-center backdrop-blur-sm"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Plan Your MVP?</h2>
            <p className="text-gray-300 text-lg mb-8">Get full access with a Pro membership</p>
            <button className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-600/40 hover:-translate-y-1 group">
              Start Pro - $5/mo
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}