import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Check,
  Target,
  Layers,
  GitBranch,
  Shield,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function MVPMapperLP() {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: Target,
      title: "Strategic Planning",
      description: "Transform vague ideas into concrete, actionable project blueprints with AI-guided planning."
    },
    {
      icon: Layers,
      title: "Feature Prioritization",
      description: "Automatically categorize features into core, nice-to-have, and stretch goals for phased development."
    },
    {
      icon: GitBranch,
      title: "Dependency Mapping",
      description: "Visualize and manage feature dependencies to ensure logical development flow."
    },
    {
      icon: Shield,
      title: "Risk Assessment",
      description: "Identify potential risks early and develop mitigation strategies before they become problems."
    },
  ];

  const features = [
    "Expert Mode: Quickly input your project vision and get instant structure",
    "Guided Mode: Step-by-step questionnaire for beginners",
    "Tech Stack Recommendations: Get suggestions based on your requirements",
    "API Integration Planning: Identify which APIs you'll need and their endpoints",
    "User Flow Mapping: Visualize key user journeys through your application",
    "Complexity Scoring: Understand the effort required for each feature",
    "Export to Tasks: One-click conversion of your map into actionable tasks",
    "Spaces Integration: Identify which features require backend support"
  ];

  const mapFeatures = [
    {
      name: "Project Structure",
      description: "Creates organized task hierarchy"
    },
    {
      name: "Feature Breakdown",
      description: "Converts features into trackable tasks"
    },
    {
      name: "Risk Tracking",
      description: "Assigns risk mitigation as tasks"
    },
    {
      name: "Tech Stack Setup",
      description: "Generates setup and configuration tasks"
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f1116] text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0B0F14] to-[#0f1116] border-b border-gray-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto">

            <Badge className="bg-blue-600/20 text-blue-400 border-blue-500/30 mb-6 text-sm px-4 py-1">
              <Sparkles className="w-4 h-4 mr-2" />
              Planning Made Simple
            </Badge>
            
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Transform Ideas into
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"> Structured MVPs</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Stop struggling with where to start. MVP Mapper guides you from concept to concrete plan, 
              breaking down your vision into prioritized features, tech stack recommendations, and actionable tasks.
            </p>

            <div className="flex items-center justify-center gap-4 mb-12">
              <a href="https://pro.kodebase.us/MVPMapper" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">

                  <Zap className="w-5 h-5 mr-2" />
                  Start Mapping Now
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
          
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 blur-3xl rounded-full"></div>
          
          <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl">
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f06b81630a3dfd4e00d43f/414b5f553_screencapture-kode-base-copy-3beaa1ac-base44-app-MVPMapper-2025-10-17-18_14_25.png"
              alt="MVP Mapper Interface"
              className="w-full h-auto"
            />
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-400 text-lg">
              Two powerful modes: <span className="text-purple-400 font-semibold">Expert Mode</span> for quick planning and{" "}
              <span className="text-pink-400 font-semibold">Guided Mode</span> for step-by-step assistance
            </p>
          </div>
        </motion.div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Why MVP Mapper?</h2>
          <p className="text-xl text-gray-400">Go from idea to implementation plan in minutes, not weeks</p>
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
          <h2 className="text-4xl font-bold text-white mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-400">Everything you need to plan your MVP effectively</p>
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

      {/* How It Maps to Tasks */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">From Map to Action</h2>
          <p className="text-xl text-gray-400">Your MVP map automatically flows into organized, trackable tasks</p>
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
                  className="flex items-center gap-3 p-4 bg-blue-600/10 border border-blue-500/30 rounded-lg">

                  <Sparkles className="w-5 h-5 text-blue-400 flex-shrink-0" />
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
                  <div className="text-sm text-indigo-300">Ready to execute</div>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Organized task hierarchy
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Priority assigned
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Dependencies tracked
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Team-ready assignments
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Card className="relative overflow-hidden border-blue-500/30">
          <CardContent className="p-0">
            <div className="relative min-h-[300px] bg-gradient-to-br from-[#1e3a8a] via-[#1e293b] to-[#0f1116] flex items-center justify-center p-12">
              <div className="relative z-10 text-center max-w-3xl">
                <h2 className="text-4xl font-bold text-white mb-4">
                  Ready to Build Your MVP?
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Stop planning in your head. Start mapping with AI-powered guidance today.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <a href="https://pro.kodebase.us/MVPMapper" target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">

                      <Sparkles className="w-5 h-5 mr-2" />
                      Launch MVP Mapper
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