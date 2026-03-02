import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import {
  Sparkles,
  Code,
  ArrowRight,
  CheckCircle2,
  Zap,
  Map,
  Rocket,
  Bug,
  Target,
  Users,
  Play,
  Shield,
  BarChart3,
  Layers,
  BookOpen,
  Wand2,
  Lightbulb
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

const tools = [
  {
    name: "MVP Studio",
    tagline: "Ship MVPs like a pro",
    description: "Your AI-powered control center for mapping ideas, generating tasks, reviewing code, and creating perfect dev prompts.",
    icon: Rocket,
    gradient: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-600/20 to-pink-600/20",
    borderColor: "border-purple-500/30",
    link: createPageUrl("MVPStudioLP"),
    appLink: createPageUrl("MVPVault"),
    features: [
      "Visual MVP mapping & planning",
      "AI-powered task generation",
      "Dev prompt studio with templates",
      "GitHub code review integration"
    ],
    isFree: false
  },
  {
    name: "Code Review",
    tagline: "Find bugs before users do",
    description: "Connect your GitHub repo and get instant AI-powered code reviews. Security, performance, architecture — all analyzed in seconds.",
    icon: Bug,
    gradient: "from-red-500 to-orange-500",
    bgGradient: "from-red-600/20 to-orange-600/20",
    borderColor: "border-red-500/30",
    link: createPageUrl("CodeQualityReviewerLP"),
    appLink: createPageUrl("CodeReview"),
    features: [
      "Security vulnerability detection",
      "Performance bottleneck analysis",
      "Architecture recommendations",
      "One-click AI fix prompts"
    ],
    isFree: true
  },
  {
    name: "API Library",
    tagline: "100+ ready-to-use prompts",
    description: "Copy-paste API integration prompts for Stripe, email, auth, and more. Stop writing from scratch — start with battle-tested templates.",
    icon: BookOpen,
    gradient: "from-cyan-500 to-blue-500",
    bgGradient: "from-cyan-600/20 to-blue-600/20",
    borderColor: "border-cyan-500/30",
    link: createPageUrl("APILibraryLP"),
    appLink: createPageUrl("APILibrary"),
    features: [
      "100+ API integration prompts",
      "Stripe, Auth, Email templates",
      "Copy-paste ready code",
      "Regularly updated library"
    ],
    isFree: true
  },
  {
    name: "Prompt Analyzer",
    tagline: "Score and improve your prompts",
    description: "Get instant quality scores and actionable suggestions to make your AI conversations more effective and get better results.",
    icon: BarChart3,
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-600/20 to-emerald-600/20",
    borderColor: "border-green-500/30",
    link: createPageUrl("PromptAnalyzerLP"),
    appLink: createPageUrl("PromptAnalyzer"),
    features: [
      "Instant quality scoring",
      "Detailed improvement suggestions",
      "Best practice guidance",
      "Context optimization tips"
    ],
    isFree: true
  },
  {
    name: "Prompt Engine",
    tagline: "Generate perfect dev prompts",
    description: "Describe what you're building and get context-rich prompts optimized for ChatGPT, Claude, or any AI coding assistant.",
    icon: Wand2,
    gradient: "from-violet-500 to-purple-500",
    bgGradient: "from-violet-600/20 to-purple-600/20",
    borderColor: "border-violet-500/30",
    link: createPageUrl("PromptGeneratorLP"),
    appLink: createPageUrl("PromptEngine"),
    features: [
      "Context-aware prompt generation",
      "Optimized for all AI models",
      "Task-specific templates",
      "Smart variable substitution"
    ],
    isFree: true
  },
  {
    name: "Idea Validator",
    tagline: "Validate before you build",
    description: "Run your app ideas through a 5-step AI validation pipeline. Get reality checks, risk analysis, MVP scope, and a final go/no-go verdict.",
    icon: Lightbulb,
    gradient: "from-yellow-500 to-orange-500",
    bgGradient: "from-yellow-600/20 to-orange-600/20",
    borderColor: "border-yellow-500/30",
    link: createPageUrl("IdeaValidator"),
    appLink: createPageUrl("IdeaValidator"),
    features: [
      "5-step validation pipeline",
      "Reality check with market signals",
      "Risk & assumption analysis",
      "MVP scope & experiments"
    ],
    isFree: true
  }
];

const workflow = [
  { step: "1", title: "Plan", desc: "Map your MVP visually", icon: Map },
  { step: "2", title: "Generate", desc: "AI creates your tasks", icon: Sparkles },
  { step: "3", title: "Build", desc: "Use dev prompts to code", icon: Code },
  { step: "4", title: "Review", desc: "AI analyzes your code", icon: Shield },
  { step: "5", title: "Ship", desc: "Launch with confidence", icon: Rocket }
];

const stats = [
  { value: "6", label: "AI tools" },
  { value: "5", label: "Completely free" },
  { value: "100+", label: "API prompts" },
  { value: "< 60s", label: "Code reviews" }
];

export default function Tools() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <SEO pageName="Tools" />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full text-sm mb-8">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-gray-200">AI-Powered Developer Tools</span>
            </div>
            
            {/* Main headline */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Build better,</span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                ship faster
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              From idea to launch, our AI-powered toolkit helps you plan, build, 
              and ship quality software in record time.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <a href="/login">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-purple-500/25">
                  <Rocket className="w-5 h-5 mr-2" />
                  Get Started Free
                </Button>
              </a>
              <Link to={createPageUrl('MVPStudioLP')}>
                <Button variant="outline" className="border-gray-600 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl bg-transparent">
                  <Play className="w-5 h-5 mr-2" />
                  See How It Works
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-24 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Your complete AI toolkit
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Six powerful tools designed to work together, helping you go from idea to shipped product.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-600/20 border border-green-500/30 rounded-full text-sm mt-4">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span className="text-green-300">5 Tools Completely Free</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
            {tools.map((tool, idx) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={`group relative bg-[#161b22] border ${tool.borderColor} rounded-2xl overflow-hidden hover:border-opacity-100 transition-all duration-300 h-full`}>
                  {/* Free Badge */}
                  {tool.isFree && (
                    <div className="absolute top-4 right-4 z-10">
                      <div className="px-3 py-1 bg-green-600/90 backdrop-blur-sm rounded-full text-xs font-bold text-white">
                        FREE
                      </div>
                    </div>
                  )}
                  
                  {/* Header */}
                  <div className={`p-6 bg-gradient-to-br ${tool.bgGradient}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-br ${tool.gradient}`}>
                        <tool.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{tool.name}</h3>
                        <p className="text-xs text-gray-300">{tool.tagline}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-200 leading-relaxed">{tool.description}</p>
                  </div>
                  
                  {/* Features */}
                  <div className="p-6 flex flex-col flex-1">
                    <ul className="space-y-2 mb-6 flex-1">
                      {tool.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex gap-2">
                      <Link to={tool.link} className="flex-1">
                        <Button className="w-full bg-transparent border border-white text-white hover:bg-white/10 py-3 rounded-xl text-sm">
                          Learn More
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                      {tool.appLink && (
                        <Link to={tool.appLink} className="flex-1">
                          <Button className={`w-full bg-gradient-to-r ${tool.gradient} hover:opacity-90 text-white py-3 rounded-xl text-sm`}>
                            Open Tool
                            <Zap className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-24 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              From idea to launch in 5 steps
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A structured workflow that keeps you moving forward.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {workflow.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5 text-center hover:border-purple-500/50 transition-colors h-full">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                      {item.step}
                    </div>
                    <item.icon className="w-5 h-5 text-gray-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                  {idx < 4 && (
                    <ArrowRight className="hidden md:block absolute top-1/2 -right-3 w-5 h-5 text-gray-700 transform -translate-y-1/2 z-10" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-24 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Built for builders who ship
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Whether you're solo or part of a team, KodeBase tools adapt to your workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Users, title: "Solo Founders", desc: "Manage multiple products without the overhead" },
              { icon: Code, title: "Developers", desc: "Get context-rich prompts for faster coding" },
              { icon: Target, title: "Small Teams", desc: "Shared source of truth for everyone" },
              { icon: Layers, title: "Agencies", desc: "Scale your delivery across clients" }
            ].map((persona, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 text-center hover:border-purple-500/50 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center mx-auto mb-4">
                  <persona.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{persona.title}</h3>
                <p className="text-sm text-gray-400">{persona.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 to-pink-900/30" />
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to build something amazing?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Join builders who've traded chaos for clarity. Start planning, 
              building, and shipping today.
            </p>
            <a href="/login">
              <Button className="bg-transparent border border-white text-white hover:bg-white/10 px-10 py-6 text-lg rounded-xl font-semibold">
                <Rocket className="w-5 h-5 mr-2" />
                Get Started Free
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}