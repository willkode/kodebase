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
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function MVPStudioLP() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-transparent" />
        <div className="container mx-auto px-6 py-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full text-sm mb-8">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Formerly known as Cockpit
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Ship MVPs like a pro, even if you're building alone.
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              MVP Studio is your AI-powered control center for mapping ideas, generating build-ready tasks, 
              reviewing code, and spinning up dev prompts that play perfectly with Base44 and GitHub.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link to={createPageUrl('MVPVault')}>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg">
                  <Rocket className="w-5 h-5 mr-2" />
                  Start a new MVP
                </Button>
              </Link>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-800 px-8 py-6 text-lg">
                <Play className="w-5 h-5 mr-2" />
                Watch a 5-minute walkthrough
              </Button>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 text-left">
              <p className="text-sm text-gray-400 mb-4">
                Stop juggling docs, boards, and random prompts. MVP Studio turns your ideas into a living build plan:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <CheckSquare className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-sm">Map the product once</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckSquare className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-sm">Auto-generate clean tasks</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckSquare className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-sm">Run AI code reviews</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckSquare className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-sm">Get ready-to-paste dev prompts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is MVP Studio */}
      <section className="py-20 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-center text-white">
              The studio for people who actually ship.
            </h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-gray-300 mb-6">
                MVP Studio is where you design, plan, and refine your product before, during, and after development.
                It sits above your stack (Base44, GitHub, CI, etc.) and gives you a single place to:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <Card className="bg-gray-800/80 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-600/20 rounded-lg flex-shrink-0">
                        <Target className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2 text-white">Capture multiple MVPs</h3>
                        <p className="text-sm text-gray-300">Keep all products in a single vault</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-800/80 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-600/20 rounded-lg flex-shrink-0">
                        <Map className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2 text-white">Map flows & features</h3>
                        <p className="text-sm text-gray-300">Describe in plain language</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-800/80 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-600/20 rounded-lg flex-shrink-0">
                        <CheckSquare className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2 text-white">Turn maps into tasks</h3>
                        <p className="text-sm text-gray-300">AI-powered task generation</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-800/80 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-red-600/20 rounded-lg flex-shrink-0">
                        <Bug className="w-5 h-5 text-red-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2 text-white">Review your codebase</h3>
                        <p className="text-sm text-gray-300">Find issues and code smells</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-800/80 border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-yellow-600/20 rounded-lg flex-shrink-0">
                        <Code className="w-5 h-5 text-yellow-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2 text-white">Generate dev prompts</h3>
                        <p className="text-sm text-gray-300">Ready for your code agent</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <p className="text-gray-300 text-center text-lg">
                No more scattered Notion docs, lost GitHub issues, or "what was I supposed to build next?" moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-MVP Vault */}
      <section className="py-20 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                One place for every idea worth shipping.
              </h2>
            </div>
            <Card className="bg-gray-800/80 border-gray-700 mb-6">
              <CardContent className="p-8">
                <p className="text-lg text-gray-300 mb-6">
                  Keep all your products and experiments in a clean MVP Vault:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-gray-900/80 rounded-lg">
                    <CheckSquare className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Stage-based organization</p>
                      <p className="text-sm text-gray-300">
                        Track every MVP with labels: Idea, Mapped, Tasks Generated, In Progress, Launched, Archived
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-gray-900/80 rounded-lg">
                    <CheckSquare className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Smart filtering</p>
                      <p className="text-sm text-gray-300">
                        Filter by stage to focus on what needs your attention right now
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-gray-900/80 rounded-lg">
                    <CheckSquare className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Duplicate as templates</p>
                      <p className="text-sm text-gray-300">
                        Clone successful MVPs to jumpstart your next product
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-gray-900/80 rounded-lg">
                    <CheckSquare className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">High-level stats</p>
                      <p className="text-sm text-gray-300">
                        Track map completeness, task volume, and code review issues at a glance
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-center text-gray-300 mt-6 pt-6 border-t border-gray-700">
                  MVP Studio becomes your portfolio of builds, not just another backlog.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map → Tasks Engine */}
      <section className="py-20 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Map the MVP once. Let AI do the grunt work.
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <Card className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/30">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">You describe:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full" />
                      <span>User flows</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full" />
                      <span>Core screens</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full" />
                      <span>Critical jobs-to-be-done</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full" />
                      <span>Integrations and constraints</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-900/20 to-blue-900/20 border-green-500/30">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">AI generates:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-green-400" />
                      <span>Implementation-ready tasks</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-green-400" />
                      <span>Proper categorization</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-green-400" />
                      <span>Smart priorities & order</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-green-400" />
                      <span>Review & approval flow</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
            <p className="text-center text-lg text-gray-300">
              You stay in control. AI just handles the heavy lifting.
            </p>
          </div>
        </div>
      </section>

      {/* Task Workspace */}
      <section className="py-20 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                A task system designed for builders, not project managers.
              </h2>
            </div>
            <Card className="bg-gray-800/80 border-gray-700">
              <CardContent className="p-8">
                <p className="text-lg text-gray-300 mb-6">
                  Every task in MVP Studio is created with implementation in mind:
                </p>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-gray-900/80 rounded-lg">
                    <p className="font-medium mb-2 text-white">Small & concrete</p>
                    <p className="text-sm text-gray-300">Scoped for a dev or AI agent</p>
                  </div>
                  <div className="p-4 bg-gray-900/80 rounded-lg">
                    <p className="font-medium mb-2 text-white">Context-linked</p>
                    <p className="text-sm text-gray-300">Back to original MVP map item</p>
                  </div>
                  <div className="p-4 bg-gray-900/80 rounded-lg">
                    <p className="font-medium mb-2 text-white">Real workflow</p>
                    <p className="text-sm text-gray-300">Todo → In Progress → Blocked → Done</p>
                  </div>
                  <div className="p-4 bg-gray-900/80 rounded-lg">
                    <p className="font-medium mb-2 text-white">Full tracking</p>
                    <p className="text-sm text-gray-300">MVP and workspace level progress</p>
                  </div>
                </div>
                <div className="border-t border-gray-700 pt-6 mt-6">
                  <p className="text-sm text-gray-300 mb-4">From here, you can:</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-purple-400" />
                      <span className="text-sm text-gray-200">Generate a Dev Prompt per task</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-purple-400" />
                      <span className="text-sm text-gray-200">Link code review issues to tasks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-purple-400" />
                      <span className="text-sm text-gray-200">Track progress at MVP and workspace level</span>
                    </div>
                  </div>
                </div>
                <p className="text-center text-gray-300 mt-6 pt-6 border-t border-gray-700">
                  Think of it as your "build lane," tightly connected to how you actually write code.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Dev Prompt Studio */}
      <section className="py-20 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Developer-level prompts on tap.
              </h2>
            </div>
            <Card className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-purple-500/30">
              <CardContent className="p-8">
                <p className="text-lg text-gray-300 mb-6">
                  Forget rewriting messy prompts every time you open an AI model.
                  MVP Studio turns each task into a developer-level prompt that includes:
                </p>
                <div className="grid md:grid-cols-2 gap-3 mb-8">
                  {[
                    "Project name and summary",
                    "Target audience and product goal",
                    "Relevant map context",
                    "Exact task title and description",
                    "Constraints and tech stack details",
                    "Full context for AI agents"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-3 bg-gray-900/50 rounded">
                      <Zap className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-gray-900/70 border border-gray-700 rounded-lg p-6">
                  <p className="text-sm text-gray-400 mb-4">With one click, paste into:</p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                      <Code className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <p className="text-sm font-medium">Base44 agents</p>
                    </div>
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                      <Code className="w-6 h-6 text-green-400 mx-auto mb-2" />
                      <p className="text-sm font-medium">GitHub Copilot</p>
                    </div>
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                      <Code className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <p className="text-sm font-medium">Claude / ChatGPT</p>
                    </div>
                  </div>
                </div>
                <p className="text-center text-gray-300 mt-6 pt-6 border-t border-gray-700">
                  You don't just "prompt harder"—you prompt with real context baked in.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* AI-Powered Code Review */}
      <section className="py-20 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Point it at a repo. Get a real review, not just vibes.
              </h2>
            </div>
            <Card className="bg-gray-800/80 border-gray-700">
              <CardContent className="p-8">
                <p className="text-lg text-gray-300 mb-6">
                  Connect a GitHub repo to an MVP and let MVP Studio run AI-powered code reviews:
                </p>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
                    <Bug className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Analyze entire codebase</p>
                      <p className="text-sm text-gray-300">
                        Get a summarized report of architecture, security, performance, and testing issues
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-orange-900/20 border border-orange-500/30 rounded-lg">
                    <CheckSquare className="w-5 h-5 text-orange-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Severity grouping</p>
                      <p className="text-sm text-gray-300">
                        Issues grouped by Critical, Major, and Minor severity levels
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                    <Code className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1 text-white">Detailed issue reports</p>
                      <p className="text-sm text-gray-300">
                        Each issue includes file path, line range, description, recommended fix, and code snippet
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-t border-gray-700 pt-6 mt-6">
                  <p className="text-sm text-gray-300 mb-4">From there, you can:</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                      <Sparkles className="w-5 h-5 text-purple-400 mb-2" />
                      <p className="font-medium mb-1 text-white">Generate Fix Prompt</p>
                      <p className="text-xs text-gray-300">One-click prompt for your code agent</p>
                    </div>
                    <div className="p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
                      <CheckSquare className="w-5 h-5 text-green-400 mb-2" />
                      <p className="font-medium mb-1 text-white">Convert to Task</p>
                      <p className="text-xs text-gray-300">Track it through your normal workflow</p>
                    </div>
                  </div>
                </div>
                <p className="text-center text-gray-300 mt-6 pt-6 border-t border-gray-700">
                  Code review stops being a mysterious phase and becomes an ongoing, AI-assisted feedback loop.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Idea → Launch Flow */}
      <section className="py-20 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                From "I've got an idea" to "We're live" in one workspace.
              </h2>
            </div>
            <div className="space-y-4">
              {[
                {
                  number: "1",
                  title: "Capture the MVP",
                  desc: "Create a new MVP in the vault. Add a short description, tags, and constraints.",
                  bgColor: "bg-blue-600/20",
                  borderColor: "border-blue-500/30",
                  textColor: "text-blue-400"
                },
                {
                  number: "2",
                  title: "Map the experience",
                  desc: "Add flows, screens, and business rules in plain language. Let AI help refine and fill in missing pieces.",
                  bgColor: "bg-purple-600/20",
                  borderColor: "border-purple-500/30",
                  textColor: "text-purple-400"
                },
                {
                  number: "3",
                  title: "Generate tasks with AI",
                  desc: "Convert the map into tasks in preview mode. Edit titles, descriptions, categories, and priorities. Approve when ready.",
                  bgColor: "bg-green-600/20",
                  borderColor: "border-green-500/30",
                  textColor: "text-green-400"
                },
                {
                  number: "4",
                  title: "Attach your repo and run code review",
                  desc: "Link a GitHub repo to the MVP. Run AI code reviews and inspect issues.",
                  bgColor: "bg-red-600/20",
                  borderColor: "border-red-500/30",
                  textColor: "text-red-400"
                },
                {
                  number: "5",
                  title: "Turn issues into work",
                  desc: "Convert issues into tasks. Generate Dev Prompts to fix them with your code agent.",
                  bgColor: "bg-yellow-600/20",
                  borderColor: "border-yellow-500/30",
                  textColor: "text-yellow-400"
                },
                {
                  number: "6",
                  title: "Ship, iterate, and archive",
                  desc: "Watch the MVP move through stages. Archive completed builds while keeping the full history.",
                  bgColor: "bg-pink-600/20",
                  borderColor: "border-pink-500/30",
                  textColor: "text-pink-400"
                }
              ].map((step) => (
                <Card key={step.number} className="bg-gray-800/80 border-gray-700 hover:border-gray-600 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full ${step.bgColor} ${step.borderColor} border flex items-center justify-center font-bold ${step.textColor}`}>
                        {step.number}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2 text-white">{step.title}</h3>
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

      {/* Built for Base44 */}
      <section className="py-20 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Built for Base44 & modern AI builders
              </h2>
            </div>
            <Card className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/30">
              <CardContent className="p-8">
                <p className="text-lg text-gray-300 mb-8 text-center">
                  MVP Studio is designed for builders using tools like:
                </p>
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-6 bg-gray-900/50 rounded-lg">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Rocket className="w-6 h-6 text-blue-400" />
                    </div>
                    <p className="font-medium mb-2">Base44</p>
                    <p className="text-xs text-gray-400">App scaffolding & no-code/low-code</p>
                  </div>
                  <div className="text-center p-6 bg-gray-900/50 rounded-lg">
                    <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Code className="w-6 h-6 text-green-400" />
                    </div>
                    <p className="font-medium mb-2">GitHub</p>
                    <p className="text-xs text-gray-400">Code hosting & collaboration</p>
                  </div>
                  <div className="text-center p-6 bg-gray-900/50 rounded-lg">
                    <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Sparkles className="w-6 h-6 text-purple-400" />
                    </div>
                    <p className="font-medium mb-2">AI Assistants</p>
                    <p className="text-xs text-gray-400">Claude, GPT, Copilot, etc.</p>
                  </div>
                </div>
                <div className="border-t border-gray-700 pt-8">
                  <p className="text-center text-gray-300 mb-6">
                    You still own the stack. MVP Studio just helps you:
                  </p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                      <p className="font-semibold text-blue-400 mb-1">Plan better</p>
                      <p className="text-xs text-gray-400">Clear maps & structure</p>
                    </div>
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                      <p className="font-semibold text-purple-400 mb-1">Prompt better</p>
                      <p className="text-xs text-gray-400">Context-rich AI inputs</p>
                    </div>
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                      <p className="font-semibold text-green-400 mb-1">Ship more often</p>
                      <p className="text-xs text-gray-400">Faster iteration cycles</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 bg-[#0a0e17]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">
                Perfect for solo founders, small teams, and vibe coders.
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Users,
                  title: "Solo founders",
                  desc: "Keep multiple products moving without drowning in tools",
                  bgColor: "bg-blue-600/20",
                  textColor: "text-blue-400"
                },
                {
                  icon: Target,
                  title: "Small dev teams",
                  desc: "Shared source of truth for MVPs, tasks, and code quality",
                  bgColor: "bg-purple-600/20",
                  textColor: "text-purple-400"
                },
                {
                  icon: Rocket,
                  title: "Base44 builders",
                  desc: "Professional-grade planning around your no-code/low-code apps",
                  bgColor: "bg-green-600/20",
                  textColor: "text-green-400"
                },
                {
                  icon: Code,
                  title: "Technical operators",
                  desc: "Understand what needs building without managing Jira",
                  bgColor: "bg-yellow-600/20",
                  textColor: "text-yellow-400"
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

      {/* Simple Value Prop */}
      <section className="py-20 bg-[#0d1117]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-white">
              Less chaos, more shipping.
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              MVP Studio exists so you can:
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {[
                "Stop re-explaining your product to every AI conversation",
                "Stop manually stitching together ideas, tasks, and code issues",
                "Stop losing momentum between 'cool idea' and 'live product'",
                "See what you're building, how you're building it, what's broken, and what to do next"
              ].map((point, idx) => (
                <div key={idx} className="p-4 bg-gray-800/50 border border-gray-700 rounded-lg text-left">
                  <div className="flex items-start gap-3">
                    <CheckSquare className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{point}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 bg-gradient-to-br from-purple-900/30 to-pink-900/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to run your next MVP like a studio, not a scramble?
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Spin up your first MVP, map it, and generate tasks in minutes.
              Then plug in your repo and let AI help with review and fixes.
            </p>
            <Link to={createPageUrl('MVPVault')}>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-6 text-lg">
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