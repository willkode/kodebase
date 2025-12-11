import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Check,
  Zap,
  Brain,
  FileCode,
  Target,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function PromptGeneratorLP() {
  const navigate = useNavigate();

  // Scroll to top on component mount
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: Brain,
      title: "AI-Optimized Prompts",
      description: "Generate prompts that get the best results from AI coding assistants and LLMs."
    },
    {
      icon: Target,
      title: "Context-Aware",
      description: "Automatically includes relevant context, constraints, and requirements for your specific use case."
    },
    {
      icon: FileCode,
      title: "Multi-Platform Support",
      description: "Optimized for Base44, Lovable, Bolt.new, Cursor, and other AI development platforms."
    },
    {
      icon: Zap,
      title: "Instant Generation",
      description: "Go from vague idea to production-ready prompt in seconds, not hours."
    },
  ];

  const features = [
    "Expert Mode: Fast-track prompt creation for experienced developers",
    "Guided Mode: Step-by-step questionnaire for beginners",
    "Platform Optimization: Tailored prompts for specific AI platforms",
    "Tech Stack Integration: Include your frameworks and tools automatically",
    "Quality Analysis: Score prompts for clarity, specificity, and effectiveness",
    "Variant Generation: Get multiple prompt versions to test",
    "Prompt Library: Save and reuse your best prompts",
    "Version Control: Track prompt iterations and improvements"
  ];

  const mapFeatures = [
    {
      name: "Generated Prompts",
      description: "Saved as tasks with full context"
    },
    {
      name: "Prompt Variants",
      description: "Each variant becomes a subtask"
    },
    {
      name: "Implementation Steps",
      description: "Breakdown into actionable tasks"
    },
    {
      name: "Testing Checklist",
      description: "QA tasks generated automatically"
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f1116] text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0B0F14] to-[#0f1116] border-b border-gray-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto">

            <Badge className="bg-purple-600/20 text-purple-400 border-purple-500/30 mb-6 text-sm px-4 py-1">
              <Wand2 className="w-4 h-4 mr-2" />
              AI-Powered Prompt Generation
            </Badge>
            
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Generate Perfect Prompts
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent"> Every Time</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Stop wasting time crafting the perfect prompt. Prompt Engine uses AI to generate 
              optimized, context-rich prompts that get you the exact code you need from AI assistants.
            </p>

            <div className="flex items-center justify-center gap-4 mb-12">
              <a href="https://pro.kodebase.us/PromptEngine" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Your First Prompt
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a href="https://pro.kodebase.us/Pricing" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-700 hover:bg-gray-800 hover:text-white text-gray-300 px-8 py-6 text-lg">
                  Get Started Free
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Screenshot Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative">
          
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-3xl rounded-full"></div>
          
          <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl">
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f06b81630a3dfd4e00d43f/6860aa875_screencapture-kode-base-copy-3beaa1ac-base44-app-PromptEngine-2025-10-17-18_14_02.png"
              alt="Prompt Engine Interface"
              className="w-full h-auto"
            />
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-400 text-lg">
              Three powerful modes: <span className="text-purple-400 font-semibold">Expert Mode</span> for quick generation,{" "}
              <span className="text-pink-400 font-semibold">Guided Mode</span> for step-by-step assistance, and{" "}
              <span className="text-cyan-400 font-semibold">Single Prompt Generator</span> for instant results
            </p>
          </div>
        </motion.div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Why Prompt Engine?</h2>
          <p className="text-xl text-gray-400">Get 10x better results from AI coding assistants</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}>

                <Card className="bg-[#16181d] border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                    <p className="text-gray-400">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-400">Everything you need to craft the perfect prompt</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-4 bg-[#16181d] border border-gray-700/50 rounded-lg hover:border-purple-500/30 transition-all duration-200">

              <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How It Maps to Tasks */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">From Prompt to Action</h2>
          <p className="text-xl text-gray-400">Generated prompts automatically become actionable tasks</p>
        </div>

        <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-700/50 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Left: Map Features */}
            <div className="space-y-4">
              {mapFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-purple-600/10 border border-purple-500/30 rounded-lg">

                  <Sparkles className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-white text-sm">{feature.name}</div>
                    <div className="text-xs text-gray-400">{feature.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Middle: Arrow */}
            <div className="flex justify-center">
              <ArrowRight className="w-12 h-12 text-indigo-500" />
            </div>

            {/* Right: Task Management */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="p-6 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-2 border-indigo-500/50 rounded-xl shadow-2xl shadow-indigo-500/20">

              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/50">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">Task Management</div>
                  <div className="text-sm text-indigo-300">Ready to implement</div>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Prompts stored as tasks
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Variants as subtasks
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Implementation steps
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Testing checklist included
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Card className="relative overflow-hidden border-purple-500/30">
          <CardContent className="p-0">
            <div className="relative min-h-[300px] bg-gradient-to-br from-[#581c87] via-[#1e293b] to-[#0f1116] flex items-center justify-center p-12">
              <div className="relative z-10 text-center max-w-3xl">
                <h2 className="text-4xl font-bold text-white mb-4">
                  Ready to Master AI Prompts?
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Stop struggling with prompt engineering. Let AI do the heavy lifting.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <a href="https://pro.kodebase.us/PromptEngine" target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">
                      <Wand2 className="w-5 h-5 mr-2" />
                      Launch Prompt Engine
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}