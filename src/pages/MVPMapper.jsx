import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Map, Zap, ArrowRight, Layers, GitBranch, FileText, CheckCircle } from "lucide-react";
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
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 text-sm text-red-300 mb-6">
              <Map className="w-4 h-4" />
              Pro Tool
            </div>

            <div className="text-6xl mb-6">🗺️</div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
              MVP <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent">Mapper</span>
            </h1>
            <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
              Transform your ideas into structured, actionable project plans. Go from concept to clear development roadmap in minutes.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/MVPWizard">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
                  <Zap className="w-5 h-5 mr-2" />
                  Map Your MVP
                </Button>
              </Link>
              <Button variant="outline" className="border-red-500 text-red-400 hover:bg-red-500/10 bg-transparent px-8 py-6 text-lg">
                See Example Projects
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">What You Get</h2>
            <p className="text-gray-400 text-lg">Complete project planning in one tool</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all">
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Area */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#1a2332] border border-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Describe Your Idea</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">What's your MVP idea?</label>
                  <textarea 
                    className="w-full bg-[#0a0e17] border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none min-h-[120px]"
                    placeholder="Describe your app idea in as much detail as you can..."
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                  />
                </div>
                <Button onClick={handleGenerate} className="w-full bg-red-600 hover:bg-red-700 text-white py-4 font-semibold">
                  <Map className="w-5 h-5 mr-2" />
                  {user ? 'Generate Project Map' : 'Login or Sign Up'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 to-rose-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Plan Your MVP?</h2>
          <p className="text-gray-400 text-lg mb-8">Get full access with a Pro membership</p>
          <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
            Start Pro - $5/mo
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}