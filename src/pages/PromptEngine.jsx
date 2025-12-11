import React from 'react';
import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Check, ArrowRight, Code, Layers, RefreshCw } from "lucide-react";

const features = [
  { icon: <Sparkles className="w-6 h-6" />, title: 'Context Analysis', description: 'AI analyzes your project context to generate highly relevant prompts' },
  { icon: <Layers className="w-6 h-6" />, title: 'Multi-Stage Generation', description: 'Generate prompts in multiple stages for complex workflows' },
  { icon: <RefreshCw className="w-6 h-6" />, title: 'Iterative Refinement', description: 'Refine and improve prompts with intelligent suggestions' },
  { icon: <Code className="w-6 h-6" />, title: 'Code-Aware', description: 'Understands programming patterns and best practices' },
];

export default function PromptEngine() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 text-sm text-red-300 mb-6">
              <Sparkles className="w-4 h-4" />
              Pro Tool
            </div>

            <div className="text-6xl mb-6">🚀</div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
              Prompt <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent">Engine</span>
            </h1>
            <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
              Advanced multi-stage prompt generation with context analysis. Create perfect prompts for any AI tool in seconds.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
                <Zap className="w-5 h-5 mr-2" />
                Try Prompt Engine
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800/50 px-8 py-6 text-lg">
                See Examples
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Powerful Features</h2>
            <p className="text-gray-400 text-lg">Everything you need to craft the perfect prompt</p>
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
              <h3 className="text-2xl font-bold text-white mb-6">Try It Now</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">What do you want to build?</label>
                  <textarea 
                    className="w-full bg-[#0a0e17] border border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none min-h-[120px]"
                    placeholder="Describe your project or what you need help with..."
                  />
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-4 font-semibold">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Prompt
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 to-rose-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Create Better Prompts?</h2>
          <p className="text-gray-400 text-lg mb-8">Get full access with a Pro membership</p>
          <a href="https://pro.kodebase.us/Pricing" target="_blank" rel="noopener noreferrer">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
              Start Pro - $10/mo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}