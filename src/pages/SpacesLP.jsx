import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  Server,
  CheckCircle2,
  ArrowRight,
  Check,
  Zap,
  Clock,
  Shield,
  Code,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SpacesLP() {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: Clock,
      title: "Cron Jobs & Automation",
      description: "Schedule tasks, database cleanups, email reports, and API syncs on any schedule you need."
    },
    {
      icon: Code,
      title: "Custom Backend Code",
      description: "Deploy Node.js, Python, Deno, or Bun scripts that no-code platforms can't handle."
    },
    {
      icon: Zap,
      title: "Extend Platform Logic",
      description: "Add missing features to Base44, Lovable, Bolt.new, and other platform-locked builders."
    },
    {
      icon: Shield,
      title: "Secure Key Management",
      description: "Centralized secrets vault with automatic injection and optional rotation."
    },
  ];

  const features = [
    "Multiple runtime support (Node.js, Python, Deno, Bun)",
    "Cron job scheduling with flexible expressions",
    "API endpoint creation for webhooks",
    "Environment variable management",
    "Automatic restarts and health checks",
    "Real-time logs and monitoring",
    "Integration with your existing apps",
    "Pre-built templates for common tasks"
  ];

  const mapFeatures = [
    {
      name: "Automation Jobs",
      description: "Cron jobs become scheduled tasks"
    },
    {
      name: "API Endpoints",
      description: "Each endpoint tracked as a task"
    },
    {
      name: "Deployments",
      description: "Deployment steps as tasks"
    },
    {
      name: "Monitoring",
      description: "Health checks and alerts"
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f1116] text-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0B0F14] to-[#0f1116] border-b border-gray-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto">

            <Badge className="bg-green-600/20 text-green-400 border-green-500/30 mb-6 text-sm px-4 py-1">
              <Server className="w-4 h-4 mr-2" />
              Your Backend Lives Here
            </Badge>
            
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Deploy What They
              <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent"> Don't Let You</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Platform-locked builder? No problem. Spaces gives you a lightweight VPS for cron jobs, 
              background workers, APIs, and custom code that integrates seamlessly with any builder.
            </p>

            <div className="flex items-center justify-center mb-12">
              <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 px-4 py-1 text-sm">
                Coming soon
              </Badge>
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
          
          <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 blur-3xl rounded-full"></div>
          
          <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700/50 overflow-hidden shadow-2xl">
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f06b81630a3dfd4e00d43f/a13ceaaa2_screencapture-kode-base-copy-3beaa1ac-base44-app-Spaces-2025-10-17-18_15_15.png"
              alt="Spaces Interface"
              className="w-full h-auto"
            />
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-400 text-lg">
              Complete backend environment with <span className="text-green-400 font-semibold">cron jobs</span>,{" "}
              <span className="text-emerald-400 font-semibold">custom functions</span>, and{" "}
              <span className="text-teal-400 font-semibold">secure key management</span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Why Spaces?</h2>
          <p className="text-xl text-gray-400">Break free from platform limitations</p>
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

                <Card className="bg-[#16181d] border-gray-700/50 hover:border-green-500/50 transition-all duration-300 h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-green-400" />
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
          <p className="text-xl text-gray-400">Everything you need for backend automation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-4 bg-[#16181d] border border-gray-700/50 rounded-lg hover:border-green-500/30 transition-all duration-200">

              <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How It Maps to Tasks */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">From Space to Action</h2>
          <p className="text-xl text-gray-400">Your backend infrastructure tracked and managed</p>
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
                  className="flex items-center gap-3 p-4 bg-green-600/10 border border-green-500/30 rounded-lg">

                  <Server className="w-5 h-5 text-green-400 flex-shrink-0" />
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
                  <div className="text-sm text-indigo-300">Infrastructure tracked</div>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Deployments as tasks
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Monitoring alerts
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Scheduled job tracking
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-400" />
                  Team visibility
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Card className="relative overflow-hidden bg-gradient-to-br from-[#2a1a1f] to-[#1a1d24] border-2 border-green-500/50">
          <CardContent className="p-0">
            <div className="relative min-h-[200px] flex items-center justify-center p-12">
              <div className="relative z-10 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Deploy Your Backend?</h2>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                  Start building with Spaces today. Create your first environment and deploy custom code in minutes.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <a href="https://pro.kodebase.us/Pricing" target="_blank" rel="noopener noreferrer">
                    <Button
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white shadow-lg"
                      size="lg">

                      Get Started Free
                      <ArrowRight className="w-4 h-4 ml-2" />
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