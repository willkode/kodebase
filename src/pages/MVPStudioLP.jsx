import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Rocket, 
  Map, 
  CheckSquare, 
  Code, 
  Bug, 
  Sparkles,
  ArrowRight,
  Zap,
  Target,
  Users,
  Play,
  Layers,
  GitBranch,
  FileCode,
  Clock,
  Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function MVPStudioLP() {
  const features = [
    {
      icon: Map,
      title: "MVP Mapping",
      description: "Describe your product in plain language. Map flows, features, and user journeys visually.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: CheckSquare,
      title: "AI Task Generation",
      description: "Convert your map into implementation-ready tasks. AI handles categorization and priorities.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Bug,
      title: "Code Review",
      description: "Connect your GitHub repo and get AI-powered code reviews with actionable fix prompts.",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Sparkles,
      title: "Dev Prompts",
      description: "Generate context-rich prompts for any task. One click to paste into your AI code agent.",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const workflow = [
    { step: "1", title: "Capture", desc: "Create your MVP in the vault", icon: Target },
    { step: "2", title: "Map", desc: "Define flows and features", icon: Map },
    { step: "3", title: "Generate", desc: "AI creates your tasks", icon: Sparkles },
    { step: "4", title: "Review", desc: "Analyze your codebase", icon: Bug },
    { step: "5", title: "Build", desc: "Use dev prompts to ship", icon: Code },
    { step: "6", title: "Launch", desc: "Ship and iterate", icon: Rocket }
  ];

  const stats = [
    { value: "10x", label: "Faster planning" },
    { value: "50+", label: "Task categories" },
    { value: "100%", label: "Context retention" }
  ];

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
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
              <span className="text-gray-200">Your AI-powered MVP control center</span>
            </div>
            
            {/* Main headline */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Ship MVPs</span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                like a pro
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Map your ideas, generate tasks with AI, review your code, and create 
              perfect dev prompts — all in one workspace.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to={createPageUrl('MVPVault')}>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-purple-500/25">
                  <Rocket className="w-5 h-5 mr-2" />
                  Start Building
                </Button>
              </Link>
              <Button variant="outline" className="border-gray-600 text-gray-200 hover:bg-gray-800 hover:text-white px-8 py-6 text-lg rounded-xl bg-transparent">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Dashboard Screenshot */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 max-w-5xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden border border-gray-700/50 shadow-2xl shadow-purple-500/10">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/b62fca27e_image.png"
                alt="MVP Studio Dashboard"
                className="w-full"
              />
              {/* Gradient overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0e17] to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything you need to ship faster
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Stop juggling docs, boards, and random prompts. MVP Studio brings it all together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-[#161b22] border border-gray-800 rounded-2xl p-8 hover:border-gray-700 transition-all duration-300"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.color} mb-5`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                
                {/* Hover gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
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
              From idea to launch in 6 steps
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A structured workflow that keeps you moving forward.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-6 gap-4">
              {workflow.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="bg-[#161b22] border border-gray-800 rounded-xl p-5 text-center hover:border-purple-500/50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                      {item.step}
                    </div>
                    <item.icon className="w-5 h-5 text-gray-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                  {idx < 5 && (
                    <ArrowRight className="hidden md:block absolute top-1/2 -right-3 w-5 h-5 text-gray-700 transform -translate-y-1/2" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="py-24 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          {/* MVP Vault */}
          <div className="max-w-6xl mx-auto mb-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-purple-400 text-sm font-medium mb-4">
                  <Layers className="w-4 h-4" />
                  MVP VAULT
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  Keep all your MVPs organized
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Track multiple products through their lifecycle. From idea to launch, 
                  every MVP has its place in your vault.
                </p>
                <ul className="space-y-3">
                  {["Stage-based organization", "Smart filtering & search", "Duplicate as templates", "Progress tracking"].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <CheckSquare className="w-4 h-4 text-green-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6">
                <div className="space-y-3">
                  {["💡 Idea", "🗺️ Mapped", "📋 Tasks Ready", "🚀 In Progress", "🎉 Launched"].map((stage, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-[#0d1117] rounded-lg">
                      <span className="text-gray-300">{stage}</span>
                      <span className="text-xs text-gray-500">{Math.floor(Math.random() * 5) + 1} MVPs</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Task Generation */}
          <div className="max-w-6xl mx-auto mb-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-[#161b22] border border-gray-800 rounded-2xl p-6">
                <div className="space-y-3">
                  <div className="p-4 bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/30 rounded-lg">
                    <div className="text-sm text-purple-400 mb-1">You describe:</div>
                    <div className="text-gray-300 text-sm">"Users can sign up, create projects, and invite team members"</div>
                  </div>
                  <div className="flex items-center justify-center py-2">
                    <ArrowRight className="w-5 h-5 text-gray-600 rotate-90" />
                  </div>
                  <div className="p-4 bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-500/30 rounded-lg">
                    <div className="text-sm text-green-400 mb-2">AI generates:</div>
                    <div className="space-y-2">
                      <div className="text-sm text-gray-300 flex items-center gap-2">
                        <CheckSquare className="w-3 h-3 text-green-400" />
                        Create signup form with email validation
                      </div>
                      <div className="text-sm text-gray-300 flex items-center gap-2">
                        <CheckSquare className="w-3 h-3 text-green-400" />
                        Build project creation wizard
                      </div>
                      <div className="text-sm text-gray-300 flex items-center gap-2">
                        <CheckSquare className="w-3 h-3 text-green-400" />
                        Implement team invitation system
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 text-green-400 text-sm font-medium mb-4">
                  <Sparkles className="w-4 h-4" />
                  AI TASK GENERATION
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  From description to tasks in seconds
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Describe what you want to build in plain English. AI breaks it down into 
                  small, concrete, implementation-ready tasks.
                </p>
                <ul className="space-y-3">
                  {["Smart categorization", "Priority suggestions", "Complexity estimates", "Preview before creating"].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <CheckSquare className="w-4 h-4 text-green-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Code Review */}
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-4">
                  <Bug className="w-4 h-4" />
                  CODE REVIEW
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  AI-powered code analysis
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Connect your GitHub repo and get a comprehensive review. 
                  Security, performance, architecture — all analyzed.
                </p>
                <ul className="space-y-3">
                  {["Security vulnerability detection", "Performance bottleneck analysis", "Architecture recommendations", "One-click fix prompts"].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <CheckSquare className="w-4 h-4 text-red-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-900/10 border border-red-500/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                      <span className="text-gray-300 text-sm">Critical: SQL injection risk</span>
                    </div>
                    <span className="text-xs text-red-400">auth.js:42</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-900/10 border border-orange-500/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full" />
                      <span className="text-gray-300 text-sm">Major: N+1 query pattern</span>
                    </div>
                    <span className="text-xs text-orange-400">api.js:128</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-900/10 border border-yellow-500/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                      <span className="text-gray-300 text-sm">Minor: Unused import</span>
                    </div>
                    <span className="text-xs text-yellow-400">utils.js:3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-24 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Built for builders who ship
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Whether you're solo or part of a team, MVP Studio adapts to your workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Users, title: "Solo Founders", desc: "Manage multiple products without the overhead" },
              { icon: Code, title: "Developers", desc: "Get context-rich prompts for faster coding" },
              { icon: Rocket, title: "Small Teams", desc: "Shared source of truth for everyone" }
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
              Ready to ship your next MVP?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Join builders who've traded chaos for clarity. Start mapping, 
              generating tasks, and shipping today.
            </p>
            <Link to={createPageUrl('MVPVault')}>
              <Button className="bg-transparent border border-white text-white hover:bg-white/10 px-10 py-6 text-lg rounded-xl font-semibold">
                <Rocket className="w-5 h-5 mr-2" />
                Open MVP Studio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}