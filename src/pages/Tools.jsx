import React from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  Sparkles,
  Code,
  Server,
  BarChart3,
  ArrowRight,
  Check,
  Zap,
  Map,
  Layout
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const tools = [
  {
    name: "MVP Mapper",
    description: "Transform ideas into structured project plans with AI guidance",
    icon: Map,
    gradient: "from-orange-600 to-red-600",
    link: createPageUrl("MVPMapperLP"),
    features: ["Guided planning", "Feature breakdown", "Risk analysis"],
  },
  {
    name: "Prompt Engine",
    description: "Generate powerful AI prompts for any use case with expert guidance",
    icon: Sparkles,
    gradient: "from-purple-600 to-pink-600",
    link: createPageUrl("PromptGeneratorLP"),
    features: ["Expert & guided modes", "Multi-prompt generation", "Quality scoring"],
  },
  {
    name: "Prompt Analyzer",
    description: "Analyze and optimize your prompts for better AI responses",
    icon: BarChart3,
    gradient: "from-blue-600 to-cyan-600",
    link: createPageUrl("PromptAnalyzerLP"),
    features: ["Quality scoring", "Optimization suggestions", "Cost estimation"],
  },
  {
    name: "API Prompt Library",
    description: "500+ ready-to-use API integration prompts for popular services",
    icon: Code,
    gradient: "from-green-600 to-emerald-600",
    link: createPageUrl("APILibraryLP"),
    features: ["500+ APIs", "Code examples", "Authentication guides"],
  },
  {
    name: "UI Template Generator",
    description: "Generate beautiful UI components and templates with AI",
    icon: Layout,
    gradient: "from-indigo-600 to-purple-600",
    link: createPageUrl("UIGeneratorLP"),
    features: ["Component generation", "Multiple frameworks", "Responsive designs"],
  },
  {
    name: "Spaces",
    description: "Lightweight VPS environment for cron jobs and backend automation",
    icon: Server,
    gradient: "from-teal-600 to-cyan-600",
    link: createPageUrl("SpacesLP"),
    features: ["Cron jobs", "Custom functions", "Webhooks"],
    badge: "Coming Soon",
  }
];

const benefits = [
  {
    icon: Zap,
    title: "Ship Faster",
    description: "Reduce development time by up to 70% with AI-powered tools"
  },
  {
    icon: Map,
    title: "Stay Focused",
    description: "Spend less time on setup and more time building features"
  },
  {
    icon: BarChart3,
    title: "Scale Confidently",
    description: "Built-in best practices ensure your code is production-ready"
  },
  {
    icon: Layout,
    title: "All-in-One Platform",
    description: "Everything you need in one integrated ecosystem"
  }
];

export default function Tools() {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto">

            <Badge className="bg-purple-600/20 text-purple-400 border-purple-500/30 mb-6 text-sm px-4 py-1">
              <Sparkles className="w-4 h-4 mr-2" />
              Developer Tools
            </Badge>

            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Everything You Need to <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"> Build Faster</span>
            </h1>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              From planning to deployment, our suite of AI-powered tools helps you ship quality software in record time.
            </p>

            <a href="https://pro.kodebase.us/login" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg shadow-lg">
                Get Started for Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Tools Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}>

                <Card className="bg-gray-800/50 border-gray-700 hover:border-indigo-500/50 transition-all duration-300 h-full">
                  <CardContent className="p-0">
                    <div className={`relative p-8 bg-gradient-to-br ${tool.gradient} overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          <h2 className="text-2xl font-bold text-white">{tool.name}</h2>
                          {tool.badge && (
                            <Badge className="ml-2 px-3 py-1 text-xs font-medium bg-gradient-to-r from-teal-400 to-cyan-500 text-white shadow-md">
                              {tool.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-white/90 leading-relaxed">{tool.description}</p>
                      </div>
                    </div>

                    <div className="p-6">
                      <ul className="space-y-3 mb-6">
                        {tool.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                            <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Button
                        onClick={() => navigate(tool.link)}
                        className="w-full bg-gray-800 hover:bg-gray-700 text-white border-gray-700">
                        {`Explore ${tool.name}`}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Benefits Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Why Developers Love KodeBase</h2>
            <p className="text-xl text-gray-400">Built by developers, for developers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}>

                  <Card className="bg-gray-800/50 border-gray-700 h-full">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-indigo-600/20 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-indigo-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                      <p className="text-sm text-gray-400">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-indigo-500/30">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Build Something Amazing?</h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Join thousands of developers who are shipping faster with KodeBase tools.
              </p>
              <a href="https://pro.kodebase.us/login" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg shadow-lg">
                  Start Building Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}