import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Bug, 
  CheckSquare, 
  Code, 
  Shield,
  Zap,
  Target,
  ArrowRight,
  Sparkles,
  FileCode,
  AlertTriangle,
  TrendingUp,
  Users,
  Rocket
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CodeQualityReviewerLP() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-transparent" />
        <div className="container mx-auto px-6 py-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full text-sm mb-8">
              <Bug className="w-4 h-4 text-red-400" />
              Part of MVP Studio
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Code Quality Reviewer
            </h1>
            
            <p className="text-2xl text-red-400 font-semibold mb-6">
              AI-powered code reviews that turn repos into clear, actionable work.
            </p>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Point Code Quality Reviewer at your GitHub repo and get a structured report of issues, 
              recommendations, and ready-to-use fix prompts that plug directly into your MVP Studio tasks.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link to={createPageUrl('MVPVault')}>
                <Button className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white px-8 py-6 text-lg">
                  <Bug className="w-5 h-5 mr-2" />
                  Run a code review
                </Button>
              </Link>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-800 px-8 py-6 text-lg">
                <FileCode className="w-5 h-5 mr-2" />
                View sample report
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What it does */}
      <section className="py-20 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-center text-white">
              Real code reviews, not just "looks good"
            </h2>
            <Card className="bg-gray-800/80 border-gray-700">
              <CardContent className="p-8">
                <p className="text-lg text-gray-300 mb-6">
                  Code Quality Reviewer scans your repository and gives you a focused breakdown of what actually needs attention:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
                    <Shield className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Security risks</p>
                      <p className="text-sm text-gray-300">Unsafe patterns and vulnerabilities</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-orange-900/20 border border-orange-500/30 rounded-lg">
                    <Zap className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Performance bottlenecks</p>
                      <p className="text-sm text-gray-300">Inefficiencies and slow patterns</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                    <Target className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Architecture smells</p>
                      <p className="text-sm text-gray-300">Tight coupling and design issues</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
                    <CheckSquare className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Testing gaps</p>
                      <p className="text-sm text-gray-300">Missing coverage and fragile paths</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                    <Code className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Style problems</p>
                      <p className="text-sm text-gray-300">Readability and consistency issues</p>
                    </div>
                  </div>
                </div>
                <p className="text-center text-gray-300 mt-6 pt-6 border-t border-gray-700">
                  Each issue is ranked by severity and comes with a plain-language explanation and next steps.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                From repo URL to prioritized issue list
              </h2>
            </div>
            <div className="space-y-6">
              {[
                {
                  number: "1",
                  title: "Connect your repo",
                  desc: "Paste a GitHub repo URL and link it to an MVP in MVP Studio. Choose a branch or let it default to main.",
                  bgColor: "bg-blue-600/20",
                  borderColor: "border-blue-500/30",
                  textColor: "text-blue-400",
                  icon: Code
                },
                {
                  number: "2",
                  title: "Run an AI code review",
                  desc: "The AI scans the codebase, analyzes structure and patterns, and returns a structured report. You get a summarized view of overall health plus a detailed list of issues.",
                  bgColor: "bg-purple-600/20",
                  borderColor: "border-purple-500/30",
                  textColor: "text-purple-400",
                  icon: Sparkles
                },
                {
                  number: "3",
                  title: "Review issues in context",
                  desc: "See file paths, line ranges, and short titles for each issue. Filter by severity, category, or status to focus on what matters.",
                  bgColor: "bg-orange-600/20",
                  borderColor: "border-orange-500/30",
                  textColor: "text-orange-400",
                  icon: FileCode
                },
                {
                  number: "4",
                  title: "Turn issues into action",
                  desc: "Generate a 'Fix Prompt' for any issue to use with your code agent. Convert issues directly into MVP Studio tasks to track and close the loop.",
                  bgColor: "bg-green-600/20",
                  borderColor: "border-green-500/30",
                  textColor: "text-green-400",
                  icon: CheckSquare
                }
              ].map((step) => (
                <Card key={step.number} className="bg-gray-800/80 border-gray-700 hover:border-gray-600 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-full ${step.bgColor} ${step.borderColor} border flex items-center justify-center`}>
                        <step.icon className={`w-6 h-6 ${step.textColor}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`px-2 py-0.5 ${step.bgColor} ${step.borderColor} border rounded text-xs font-bold ${step.textColor}`}>
                            Step {step.number}
                          </div>
                          <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                        </div>
                        <p className="text-sm text-gray-300">{step.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Everything you expect from a senior code review, on demand
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Issue-level detail */}
              <Card className="bg-gradient-to-br from-red-900/20 to-orange-900/20 border-red-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-red-600/20 rounded-lg">
                      <FileCode className="w-6 h-6 text-red-400" />
                    </div>
                    <h3 className="text-xl font-bold">Issue-level detail</h3>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">Each issue includes:</p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-start gap-2">
                      <CheckSquare className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <span>File path and optional line range</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <span>Severity (Critical, Major, Minor)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <span>Category (Security, Performance, etc.)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <span>Clear description of the problem</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <span>AI-generated recommendation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckSquare className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <span>Optional code snippet for context</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Severity-driven focus */}
              <Card className="bg-gradient-to-br from-orange-900/20 to-yellow-900/20 border-orange-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-orange-600/20 rounded-lg">
                      <AlertTriangle className="w-6 h-6 text-orange-400" />
                    </div>
                    <h3 className="text-xl font-bold">Severity-driven focus</h3>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">Quickly see:</p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-start gap-2">
                      <div className="w-4 h-4 bg-red-600 rounded mt-0.5 flex-shrink-0" />
                      <span>How many <strong className="text-red-400">critical</strong> issues you have</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-4 h-4 bg-orange-600 rounded mt-0.5 flex-shrink-0" />
                      <span>Where <strong className="text-orange-400">major</strong> risks live in the code</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-4 h-4 bg-yellow-600 rounded mt-0.5 flex-shrink-0" />
                      <span>Which <strong className="text-yellow-400">minor</strong> issues can be batched later</span>
                    </li>
                  </ul>
                  <div className="mt-6 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">Priority sorting</span>
                      <span className="text-gray-300">Critical → Major → Minor</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Fix prompts */}
              <Card className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-purple-600/20 rounded-lg">
                      <Sparkles className="w-6 h-6 text-purple-400" />
                    </div>
                    <h3 className="text-xl font-bold">Fix prompts in one click</h3>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">For any issue, generate a developer-level fix prompt that includes:</p>
                  <ul className="space-y-2 text-sm text-gray-400 mb-4">
                    <li className="flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>The exact file and line range</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>The code snippet (if available)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>Issue description and fix recommendation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ArrowRight className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>Project-wide constraints from MVP Studio</span>
                    </li>
                  </ul>
                  <div className="p-3 bg-purple-600/10 border border-purple-500/30 rounded text-xs text-purple-200">
                    Paste it into your code agent and let AI propose a patch with full context.
                  </div>
                </CardContent>
              </Card>

              {/* Issue → Task conversion */}
              <Card className="bg-gradient-to-br from-green-900/20 to-blue-900/20 border-green-500/30">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-green-600/20 rounded-lg">
                      <CheckSquare className="w-6 h-6 text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold">Issue → Task conversion</h3>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">When you're ready to track and assign work:</p>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-900/50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <p className="text-sm font-medium">Convert any issue into a task</p>
                      </div>
                      <p className="text-xs text-gray-400 pl-4">Inside MVP Studio with one click</p>
                    </div>
                    <div className="p-3 bg-gray-900/50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <p className="text-sm font-medium">Auto-set task priority</p>
                      </div>
                      <p className="text-xs text-gray-400 pl-4">Based on issue severity level</p>
                    </div>
                    <div className="p-3 bg-gray-900/50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <p className="text-sm font-medium">Link issue to task</p>
                      </div>
                      <p className="text-xs text-gray-400 pl-4">Always know why the work exists</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* History card - full width */}
            <Card className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border-blue-500/30 mt-6">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-600/20 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold">History and traceability</h3>
                </div>
                <p className="text-sm text-gray-300 mb-4">Keep a record of:</p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-900/50 rounded-lg text-center">
                    <p className="text-xs text-gray-400 mb-1">Code review runs</p>
                    <p className="text-sm font-medium">Per repo and per MVP</p>
                  </div>
                  <div className="p-4 bg-gray-900/50 rounded-lg text-center">
                    <p className="text-xs text-gray-400 mb-1">Issue lifecycle</p>
                    <p className="text-sm font-medium">Found and resolved counts</p>
                  </div>
                  <div className="p-4 bg-gray-900/50 rounded-lg text-center">
                    <p className="text-xs text-gray-400 mb-1">Work tracking</p>
                    <p className="text-sm font-medium">Tasks and prompts generated</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Integrated into MVP Studio */}
      <section className="py-20 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Code quality that plugs into your build, not just your guilt
              </h2>
            </div>
            <Card className="bg-gray-800/80 border-gray-700">
              <CardContent className="p-8">
                <p className="text-lg text-gray-300 mb-6">
                  Code Quality Reviewer is not a standalone "scan and forget" tool. It lives inside MVP Studio, so you can:
                </p>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-5 h-5 text-blue-400" />
                      <p className="font-medium text-white">Repo ↔ MVP linking</p>
                    </div>
                    <p className="text-sm text-gray-300">Attach each repo to a specific MVP</p>
                  </div>
                  <div className="p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Code className="w-5 h-5 text-purple-400" />
                      <p className="font-medium text-white">Unified workspace</p>
                    </div>
                    <p className="text-sm text-gray-300">See quality alongside maps, tasks, prompts</p>
                  </div>
                  <div className="p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckSquare className="w-5 h-5 text-green-400" />
                      <p className="font-medium text-white">Direct conversion</p>
                    </div>
                    <p className="text-sm text-gray-300">Turn findings into tasks and AI workflows</p>
                  </div>
                  <div className="p-4 bg-orange-900/20 border border-orange-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-orange-400" />
                      <p className="font-medium text-white">Clear paper trail</p>
                    </div>
                    <p className="text-sm text-gray-300">Track from "works on my machine" to production</p>
                  </div>
                </div>
                <p className="text-center text-gray-300 pt-6 border-t border-gray-700">
                  You're not just inspecting code—you're improving the product in a structured loop.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Example Flow */}
      <section className="py-20 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                A simple loop you can run every sprint
              </h2>
            </div>
            <Card className="bg-gray-800/80 border-gray-700">
              <CardContent className="p-8">
                <div className="space-y-4">
                  {[
                    "Run Code Quality Reviewer on your main branch.",
                    "Skim the high-level summary and severity counts.",
                    "Open critical and major issues to understand impact.",
                    "For each important issue: Generate a Fix Prompt and patch it with your code agent, OR convert it into a tracked task if it needs planning or review.",
                    "Re-run Code Quality Reviewer after merging to confirm improvements."
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 bg-gray-900/80 rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600/20 border border-red-500/30 flex items-center justify-center font-bold text-red-400 text-sm">
                        {idx + 1}
                      </div>
                      <p className="text-gray-200 pt-1">{step}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-200">
                      <strong className="text-white">Pro tip:</strong> Run code reviews after major feature merges or before deployments to catch issues early.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Built for teams that care about shipping and quality
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Users,
                  title: "Solo devs",
                  desc: "Get a second pair of eyes on your code without hiring a senior reviewer",
                  bgColor: "bg-blue-600/20",
                  textColor: "text-blue-400"
                },
                {
                  icon: Target,
                  title: "Small teams",
                  desc: "No dedicated senior reviewer on every project? Let AI fill the gap",
                  bgColor: "bg-purple-600/20",
                  textColor: "text-purple-400"
                },
                {
                  icon: Rocket,
                  title: "Base44 builders",
                  desc: "Mix low-code with custom logic and keep quality consistently high",
                  bgColor: "bg-green-600/20",
                  textColor: "text-green-400"
                },
                {
                  icon: Shield,
                  title: "Founders",
                  desc: "Get a clear picture of technical risk and debt before launch",
                  bgColor: "bg-red-600/20",
                  textColor: "text-red-400"
                }
              ].map((persona, idx) => (
                <Card key={idx} className="bg-gray-800/80 border-gray-700 hover:border-gray-600 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 ${persona.bgColor} rounded-lg flex-shrink-0`}>
                        <persona.icon className={`w-6 h-6 ${persona.textColor}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2 text-white">{persona.title}</h3>
                        <p className="text-sm text-gray-300">{persona.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 bg-gradient-to-br from-red-900/30 to-orange-900/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Make code quality part of your build loop, not an afterthought
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              With Code Quality Reviewer inside MVP Studio, your repo is never a black box.
              You know what's broken, why it matters, and how to fix it—plus you can convert everything 
              into tasks and prompts without leaving your workspace.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to={createPageUrl('MVPVault')}>
                <Button className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white px-10 py-6 text-lg">
                  <Bug className="w-5 h-5 mr-2" />
                  Run a code review on your repo
                </Button>
              </Link>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-800 px-10 py-6 text-lg">
                <FileCode className="w-5 h-5 mr-2" />
                View sample report
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}