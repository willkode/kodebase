import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  BarChart3,
  Check,
  ArrowRight,
  Shield,
  Zap,
  Target,
  DollarSign,
  AlertTriangle,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const benefits = [
  {
    icon: Target,
    title: "Quality Scoring",
    description: "Get detailed scores across 8 key dimensions: clarity, control, reusability, and more."
  },
  {
    icon: Shield,
    title: "Safety Detection",
    description: "Identify potential risks, bias, and safety issues before deployment."
  },
  {
    icon: DollarSign,
    title: "Cost Optimization",
    description: "Reduce token usage and costs with intelligent prompt optimization suggestions."
  },
  {
    icon: Zap,
    title: "Performance Insights",
    description: "Understand how your prompts perform and get actionable improvement recommendations."
  }
];

const features = [
  "Composite quality score (0-100)",
  "8 dimension analysis (clarity, control, etc.)",
  "Risk and bias detection",
  "Token usage estimation",
  "Cost estimates per AI model",
  "Automated optimization suggestions",
  "Multiple prompt variants generation",
  "Export analysis reports"
];

export default function PromptAnalyzerLP() {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f1116] text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0B0F14] to-[#0f1116] border-b border-gray-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto">

            <Badge className="bg-blue-600/20 text-blue-400 border-blue-500/30 mb-6 text-sm px-4 py-1">
              <BarChart3 className="w-4 h-4 mr-2" />
              Prompt Quality Analysis
            </Badge>
            
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Optimize Your AI Prompts
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent"> For Better Results</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Analyze your AI prompts across 8 quality dimensions. Get safety checks, 
              cost estimates, and optimization suggestions to maximize your AI investment.
            </p>

            <div className="flex items-center justify-center gap-4 mb-12">
              <a href="https://pro.kodebase.us/PromptAnalyzer" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Analyze Your Prompt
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
          
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 blur-3xl rounded-full"></div>
          
          <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl">
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f06b81630a3dfd4e00d43f/e7e5cfbbb_screencapture-kode-base-copy-3beaa1ac-base44-app-PromptAnalyzer-2025-10-17-18_14_54.png"
              alt="Prompt Analyzer Interface"
              className="w-full h-auto"
            />
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-400 text-lg">
              Comprehensive analysis across <span className="text-blue-400 font-semibold">clarity</span>,{" "}
              <span className="text-cyan-400 font-semibold">safety</span>,{" "}
              <span className="text-teal-400 font-semibold">efficiency</span>, and 5 more dimensions
            </p>
          </div>
        </motion.div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Why Analyze Your Prompts?</h2>
          <p className="text-xl text-gray-400">Improve quality, reduce costs, and ensure safety</p>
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

                <Card className="bg-[#16181d] border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-blue-400" />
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
          <h2 className="text-4xl font-bold text-white mb-4">Comprehensive Analysis</h2>
          <p className="text-xl text-gray-400">Everything you need to perfect your prompts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-4 bg-[#16181d] border border-gray-700/50 rounded-lg hover:border-blue-500/30 transition-all duration-200">

              <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Analysis Dimensions */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">8 Quality Dimensions</h2>
          <p className="text-xl text-gray-400">Comprehensive evaluation of your prompts</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Clarity", icon: Target },
            { name: "Control", icon: Shield },
            { name: "Reusability", icon: Zap },
            { name: "Efficiency", icon: DollarSign },
            { name: "Determinism", icon: BarChart3 },
            { name: "Faithfulness", icon: Check },
            { name: "Style", icon: Sparkles },
            { name: "Safety", icon: AlertTriangle }
          ].map((dimension, index) => {
            const Icon = dimension.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 bg-[#16181d] border border-gray-700/50 rounded-lg text-center hover:border-blue-500/30 transition-all duration-200">

                <Icon className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <div className="font-semibold text-white text-sm">{dimension.name}</div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Card className="relative overflow-hidden border-blue-500/30">
          <CardContent className="p-0">
            <div className="relative min-h-[300px] bg-gradient-to-br from-[#1a2d3d] via-[#1a1e2d] to-[#0f1116] flex items-center justify-center p-12">
              <div className="relative z-10 text-center max-w-3xl">
                <h2 className="text-4xl font-bold text-white mb-4">
                  Ready to Optimize Your Prompts?
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Get instant analysis and actionable improvements for your AI prompts.
                </p>
                <a href="https://pro.kodebase.us/PromptAnalyzer" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Analyze Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}