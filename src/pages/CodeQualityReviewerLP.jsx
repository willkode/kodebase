import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Bug, 
  Shield, 
  Zap, 
  Code, 
  CheckSquare, 
  Sparkles,
  ArrowRight,
  Target,
  Users,
  Play,
  GitBranch,
  FileCode,
  AlertTriangle,
  TrendingUp,
  Rocket,
  Eye,
  RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function CodeQualityReviewerLP() {
  const issueTypes = [
    {
      icon: Shield,
      title: "Security",
      description: "SQL injection, XSS vulnerabilities, unsafe patterns",
      color: "from-red-500 to-rose-500",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/30"
    },
    {
      icon: Zap,
      title: "Performance",
      description: "N+1 queries, memory leaks, slow algorithms",
      color: "from-orange-500 to-amber-500",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30"
    },
    {
      icon: Target,
      title: "Architecture",
      description: "Tight coupling, circular dependencies, code smells",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30"
    },
    {
      icon: CheckSquare,
      title: "Testing",
      description: "Missing coverage, fragile tests, untested paths",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30"
    }
  ];

  const workflow = [
    { step: "1", title: "Connect", desc: "Link your GitHub repo", icon: GitBranch },
    { step: "2", title: "Scan", desc: "AI analyzes your code", icon: Eye },
    { step: "3", title: "Review", desc: "See prioritized issues", icon: Bug },
    { step: "4", title: "Fix", desc: "Get AI fix prompts", icon: Sparkles }
  ];

  const severityLevels = [
    { level: "Critical", color: "bg-red-500", count: 2, desc: "Fix immediately" },
    { level: "Major", color: "bg-orange-500", count: 5, desc: "Fix soon" },
    { level: "Minor", color: "bg-yellow-500", count: 12, desc: "Nice to have" }
  ];

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600/20 to-orange-600/20 border border-red-500/30 rounded-full text-sm mb-8">
              <Bug className="w-4 h-4 text-red-400" />
              <span className="text-gray-200">AI-powered code analysis</span>
            </div>
            
            {/* Main headline */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Find bugs</span>
              <br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                before users do
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Connect your GitHub repo and get instant AI-powered code reviews. 
              Security, performance, architecture — all analyzed in seconds.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to={createPageUrl('MVPVault')}>
                <Button className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-red-500/25">
                  <Bug className="w-5 h-5 mr-2" />
                  Review My Code
                </Button>
              </Link>
              <Button variant="outline" className="border-gray-600 text-gray-200 hover:bg-gray-800 hover:text-white px-8 py-6 text-lg rounded-xl bg-transparent">
                <Play className="w-5 h-5 mr-2" />
                See It In Action
              </Button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
              {[
                { value: "50+", label: "Issue types" },
                { value: "< 60s", label: "Review time" },
                { value: "1-click", label: "Fix prompts" }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What We Find Section */}
      <section className="py-24 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Catch what others miss
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our AI scans your entire codebase for issues across multiple categories.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {issueTypes.map((type, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`group relative bg-[#161b22] border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all duration-300`}
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${type.color} mb-4`}>
                  <type.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{type.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{type.description}</p>
                
                <div className={`absolute inset-0 bg-gradient-to-br ${type.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              From repo to report in 4 steps
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Get actionable insights without the complexity.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-4">
              {workflow.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="bg-[#161b22] border border-gray-800 rounded-xl p-6 text-center hover:border-red-500/50 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                      {item.step}
                    </div>
                    <item.icon className="w-6 h-6 text-gray-400 mx-auto mb-3" />
                    <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                  {idx < 3 && (
                    <ArrowRight className="hidden md:block absolute top-1/2 -right-3 w-5 h-5 text-gray-700 transform -translate-y-1/2" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Demo Section */}
      <section className="py-24 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-4">
                  <Eye className="w-4 h-4" />
                  ISSUE DASHBOARD
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  See exactly what needs fixing
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Every issue comes with file location, severity level, detailed explanation, 
                  and AI-generated fix suggestions.
                </p>
                
                {/* Severity breakdown */}
                <div className="space-y-3 mb-6">
                  {severityLevels.map((sev, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className={`w-3 h-3 ${sev.color} rounded-full`} />
                      <span className="text-gray-300 font-medium w-20">{sev.level}</span>
                      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${sev.color}`} 
                          style={{ width: `${(sev.count / 19) * 100}%` }}
                        />
                      </div>
                      <span className="text-gray-500 text-sm w-24">{sev.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Mock issue list */}
              <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-400">19 issues found</span>
                  <span className="text-xs text-gray-500">Last run: 2 min ago</span>
                </div>
                <div className="space-y-3">
                  <div className="p-4 bg-red-900/10 border border-red-500/30 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />
                        <div>
                          <p className="text-gray-200 font-medium text-sm">SQL injection vulnerability</p>
                          <p className="text-gray-500 text-xs mt-1">auth/login.js:42</p>
                        </div>
                      </div>
                      <span className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded">Critical</span>
                    </div>
                  </div>
                  <div className="p-4 bg-orange-900/10 border border-orange-500/30 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <Zap className="w-4 h-4 text-orange-400 mt-0.5" />
                        <div>
                          <p className="text-gray-200 font-medium text-sm">N+1 query in user list</p>
                          <p className="text-gray-500 text-xs mt-1">api/users.js:128</p>
                        </div>
                      </div>
                      <span className="text-xs px-2 py-1 bg-orange-500/20 text-orange-400 rounded">Major</span>
                    </div>
                  </div>
                  <div className="p-4 bg-yellow-900/10 border border-yellow-500/30 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <Code className="w-4 h-4 text-yellow-400 mt-0.5" />
                        <div>
                          <p className="text-gray-200 font-medium text-sm">Unused import statement</p>
                          <p className="text-gray-500 text-xs mt-1">utils/helpers.js:3</p>
                        </div>
                      </div>
                      <span className="text-xs px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded">Minor</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fix Prompts Section */}
      <section className="py-24 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Mock fix prompt */}
              <div className="order-2 lg:order-1 bg-[#161b22] border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-gray-400">Generated Fix Prompt</span>
                </div>
                <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-sm">
                  <p className="text-gray-300 mb-3">
                    <span className="text-purple-400">// Issue:</span> SQL injection in auth/login.js:42
                  </p>
                  <p className="text-gray-300 mb-3">
                    <span className="text-green-400">// Fix:</span> Replace string concatenation with parameterized queries
                  </p>
                  <p className="text-gray-400 text-xs">
                    The current code uses direct string interpolation for user input. 
                    Use prepared statements or an ORM to prevent SQL injection attacks...
                  </p>
                </div>
                <div className="flex gap-3 mt-4">
                  <Button className="flex-1 bg-purple-600 hover:bg-purple-700 text-sm">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Copy Prompt
                  </Button>
                  <Button variant="outline" className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800 text-sm bg-transparent">
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Create Task
                  </Button>
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 text-purple-400 text-sm font-medium mb-4">
                  <Sparkles className="w-4 h-4" />
                  AI FIX PROMPTS
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  One click to fix any issue
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Don't just see problems — solve them. Every issue gets an AI-generated 
                  fix prompt ready to paste into your code agent.
                </p>
                <ul className="space-y-3">
                  {[
                    "Context-aware recommendations",
                    "Copy-paste ready prompts", 
                    "Convert issues to tracked tasks",
                    "Re-run to verify fixes"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <CheckSquare className="w-4 h-4 text-purple-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-24 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Part of MVP Studio
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Code Quality Reviewer isn't standalone — it's built into your MVP workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { 
                icon: GitBranch, 
                title: "Repo ↔ MVP Linking", 
                desc: "Connect repos directly to your MVP projects" 
              },
              { 
                icon: CheckSquare, 
                title: "Issue → Task", 
                desc: "Convert findings into tracked tasks instantly" 
              },
              { 
                icon: RefreshCw, 
                title: "Continuous Review", 
                desc: "Re-run after fixes to verify improvements" 
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 text-center hover:border-red-500/50 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-red-600/20 to-orange-600/20 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-red-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-24 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Built for teams who care about quality
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Users, title: "Solo Devs", desc: "Get a senior reviewer without hiring one" },
              { icon: Target, title: "Small Teams", desc: "Catch issues before code review" },
              { icon: Code, title: "Base44 Builders", desc: "Mix low-code with quality assurance" },
              { icon: Rocket, title: "Founders", desc: "Know your tech debt before launch" }
            ].map((persona, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-3">
                  <persona.icon className="w-5 h-5 text-gray-400" />
                </div>
                <h3 className="font-semibold text-white mb-1 text-sm">{persona.title}</h3>
                <p className="text-xs text-gray-500">{persona.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 to-orange-900/30" />
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/20 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ship with confidence
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Stop wondering what's lurking in your codebase. 
              Get a full AI review in under a minute.
            </p>
            <Link to={createPageUrl('MVPVault')}>
              <Button className="bg-transparent border border-white text-white hover:bg-white/10 px-10 py-6 text-lg rounded-xl font-semibold">
                <Bug className="w-5 h-5 mr-2" />
                Start Code Review
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}