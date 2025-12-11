import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  Code,
  CheckCircle2,
  ArrowRight,
  Check,
  Zap,
  Shield,
  GitBranch,
  Sparkles,
  Database,
  Boxes,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function APILibraryLP() {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: Boxes,
      title: "500+ Ready-to-Use APIs",
      description: "Pre-configured integration prompts for Stripe, SendGrid, Slack, GitHub, and hundreds more."
    },
    {
      icon: Shield,
      title: "Security Best Practices",
      description: "Every integration includes proper authentication, error handling, and security recommendations."
    },
    {
      icon: GitBranch,
      title: "Customizable Templates",
      description: "Answer a few questions and get a tailored integration prompt for your specific use case."
    },
    {
      icon: Zap,
      title: "Instant Integration",
      description: "Copy, paste, and deploy. No more reading through pages of API documentation."
    },
  ];

  const features = [
    "Interactive configuration for each API",
    "Authentication flow guidance (OAuth, API keys, JWT)",
    "Webhook setup and validation",
    "Rate limiting and retry strategies",
    "Error handling patterns",
    "Environment variable templates",
    "Testing sandbox instructions",
    "Code scaffolding for multiple languages"
  ];

  const mapFeatures = [
    {
      name: "Integration Prompts",
      description: "Saved to your vault as tasks"
    },
    {
      name: "Setup Steps",
      description: "Configuration broken into tasks"
    },
    {
      name: "Testing Checklist",
      description: "QA tasks for each endpoint"
    },
    {
      name: "Documentation",
      description: "Auto-generated docs as tasks"
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f1116] text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0B0F14] to-[#0f1116] border-b border-gray-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto">

            <Badge className="bg-green-600/20 text-green-400 border-green-500/30 mb-6 text-sm px-4 py-1">
              <Code className="w-4 h-4 mr-2" />
              Free • 500+ API Integrations
            </Badge>
            
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Integrate Any API
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent"> In Minutes</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Stop wasting hours reading API docs. Get production-ready integration code with proper 
              authentication, error handling, and best practices for 500+ popular APIs.
            </p>

            <div className="flex items-center justify-center gap-4 mb-12">
              <a href="https://pro.kodebase.us/APILibrary" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-lg shadow-orange-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">

                  <Database className="w-5 h-5 mr-2" />
                  Browse API Library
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

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Why API Library?</h2>
          <p className="text-xl text-gray-400">Skip the documentation, go straight to implementation</p>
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

                <Card className="bg-[#16181d] border-gray-700/50 hover:border-orange-500/50 transition-all duration-300 h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-orange-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-orange-400" />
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
          <p className="text-xl text-gray-400">Everything you need for seamless API integration</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-4 bg-[#16181d] border border-gray-700/50 rounded-lg hover:border-orange-500/30 transition-all duration-200">

              <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How It Maps to Tasks */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">From API to Action</h2>
          <p className="text-xl text-gray-400">Integration prompts flow directly into your task pipeline</p>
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
                  className="flex items-center gap-3 p-4 bg-orange-600/10 border border-orange-500/30 rounded-lg">

                  <Code className="w-5 h-5 text-orange-400 flex-shrink-0" />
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
                  <div className="text-sm text-indigo-300">Ready to integrate</div>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Setup steps organized
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Testing checklist ready
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Documentation generated
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Team can collaborate
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Card className="relative overflow-hidden border-orange-500/30">
          <CardContent className="p-0">
            <div className="relative min-h-[300px] bg-gradient-to-br from-[#7c2d12] via-[#1e293b] to-[#0f1116] flex items-center justify-center p-12">
              <div className="relative z-10 text-center max-w-3xl">
                <h2 className="text-4xl font-bold text-white mb-4">
                  Ready to Integrate Faster?
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  Join thousands of developers integrating APIs in minutes instead of hours.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <a href="https://pro.kodebase.us/APILibrary" target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-lg shadow-orange-500/30 transition-all duration-200 hover:scale-105 text-lg px-8 py-6">

                      <Sparkles className="w-5 h-5 mr-2" />
                      Explore API Library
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