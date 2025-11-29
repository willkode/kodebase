import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { ArrowLeft, Clock, Calendar, Wrench, Brain, Palette, Code, Bot, Cloud, Sparkles, CheckCircle, ChevronRight, Lightbulb, Package, Zap, Layout, PenTool, Terminal, Video, Command } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function EssentialToolsGuide() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-900/30 via-[#0a0e17] to-[#0a0e17]"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&h=600&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        <div className="relative container mx-auto px-6 pt-12 pb-16">
          <Link 
            to={createPageUrl('Resources')} 
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Resources
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-orange-600 text-white text-xs px-3 py-1 rounded-full font-medium">Day 5</span>
              <span className="bg-red-600/20 text-red-400 text-xs px-3 py-1 rounded-full">Tools</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Essential Tools Every New Builder Should Have
              <span className="block text-orange-400 text-2xl md:text-3xl mt-2">The KodeBase Builder Toolkit</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-3xl">
              The Complete Beginner-Friendly, ADHD-Safe, No-Jargon Guide to Building Fast, Smooth, and Organized
            </p>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/1939ee83c_Gemini_Generated_Image_7at8du7at8du7at8.png"
                  alt="Will Kode"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-white font-medium">Will Kode</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Dec 3, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>25 min read</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Introduction */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <Wrench className="w-8 h-8 text-orange-400" />
              Introduction: Before You Build, You Need Your Tools
            </h2>
            
            <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/30 rounded-xl p-6 mb-8">
              <p className="text-lg text-white font-medium mb-4">Welcome to Day 5. And congratulations — you've officially entered "builder mode."</p>
              <p className="text-gray-300 mb-4">This is the moment every creator reaches:</p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-orange-400" /> You're excited</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-orange-400" /> You have your MVP roadmap</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-orange-400" /> You know your platform (Base44 ftw)</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-orange-400" /> You're ready to build something real</li>
              </ul>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6 mb-8">
              <p className="text-yellow-400 font-bold mb-2">But before you start smashing buttons like a caffeinated raccoon in a server room, you need something important:</p>
              <p className="text-white text-2xl font-bold">Your toolkit.</p>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              This isn't the "developer flex" version of a toolkit. (You don't need Docker on day one, Karen.)
            </p>
            
            <div className="bg-[#1a2332] rounded-xl p-6 border border-gray-800 mb-8">
              <p className="text-white font-medium mb-4">This is the real beginner-friendly toolkit that helps you:</p>
              <div className="grid md:grid-cols-2 gap-3">
                {["Build faster", "Think clearer", "Stay organized", "Avoid stress", "Avoid confusion", "Avoid rage-quitting at 2 AM"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="w-4 h-4 text-orange-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-orange-400 font-bold text-lg">These are the tools beginners should actually use. Tested. Proven. Practical. No fluff. No overkill.</p>
          </section>

          {/* Toolkit Image */}
          <div className="relative rounded-2xl overflow-hidden mb-16">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=400&fit=crop"
              alt="Builder toolkit"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white font-bold text-xl">The KodeBase Starter Toolkit — Everything you need, nothing you don't.</p>
            </div>
          </div>

          {/* Part 1 - Starter Toolkit */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Package className="w-8 h-8 text-orange-400" />
              PART 1 — The KodeBase Starter Toolkit (The Essentials)
            </h2>

            <p className="text-gray-300 text-lg mb-8">
              This is the toolkit every new builder should set up today. No matter your experience level, these tools create your foundation across: organization, planning, design, development, AI, deployment, and productivity.
            </p>

            {/* Category 1: Planning */}
            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-blue-400 text-sm font-medium">CATEGORY 1</span>
                  <h3 className="text-2xl font-bold text-white">Planning & Brain Organization Tools</h3>
                </div>
              </div>

              <p className="text-gray-300 mb-6">
                Building without organization is like cooking a 5-course meal blindfolded. These tools keep your brain calm and your ideas structured.
              </p>

              {/* Tool 1: Notion */}
              <div className="bg-[#0a0e17] rounded-xl p-6 border border-gray-700 mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                    <span className="text-black font-bold text-lg">N</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">1. Notion — Your Digital Brain</h4>
                    <p className="text-gray-500 text-sm">Workspace for notes, planning, tasks, documentation</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">You WILL forget things. Your ideas will come at random times. Your tasks will pile up. Notion gives you a "home base" for your project.</p>
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="text-blue-400 font-medium mb-2">Perfect beginner usage — Create ONE page:</p>
                  <div className="flex flex-wrap gap-2">
                    {["MVP Roadmap", "Feature List", "Bug List", "Notes", "Example Screens"].map((item, i) => (
                      <span key={i} className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-sm">{item}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tool 2: Excalidraw */}
              <div className="bg-[#0a0e17] rounded-xl p-6 border border-gray-700 mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                    <PenTool className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">2. Excalidraw — For Sketching Ideas Fast</h4>
                    <p className="text-gray-500 text-sm">Simple, hand-drawn style sketching tool</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">No learning curve, no clutter, no design complications. Just boxes, arrows, lines, and quick diagrams.</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {["Wireframes", "Flow diagrams", "Signup flows", "App layouts", "Architecture doodles", "Visual explanations"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                      <CheckCircle className="w-3 h-3 text-purple-400" />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="text-purple-400 mt-4 font-medium">Your brain understands pictures faster than paragraphs.</p>
              </div>

              {/* Tool 3: Miro */}
              <div className="bg-[#0a0e17] rounded-xl p-4 border border-gray-700/50">
                <p className="text-gray-400 text-sm">
                  <span className="text-white font-medium">3. Miro (Optional)</span> — Use only if you want a more advanced whiteboard. Not required for beginners.
                </p>
              </div>
            </div>

            {/* Category 2: Design */}
            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-pink-600 rounded-xl flex items-center justify-center">
                  <Palette className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-pink-400 text-sm font-medium">CATEGORY 2</span>
                  <h3 className="text-2xl font-bold text-white">Design Tools (Beginner-Friendly UI)</h3>
                </div>
              </div>

              <p className="text-gray-300 mb-6">
                Most new builders are NOT designers. And that's okay. Your MVP doesn't need to win a Dribbble award. It just needs to look clean and make sense.
              </p>

              {/* Tool 4: Figma */}
              <div className="bg-[#0a0e17] rounded-xl p-6 border border-gray-700 mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Layout className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">4. Figma — The Standard for UI Design</h4>
                    <p className="text-gray-500 text-sm">Free, powerful tool for designing screens</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">You shouldn't design directly in your app at first. You need a place to sketch screens and test ideas before coding.</p>
                <div className="bg-pink-500/10 border border-pink-500/30 rounded-lg p-4">
                  <p className="text-pink-400 font-medium">Keep it ugly. Keep it quick. Keep it functional.</p>
                </div>
              </div>

              {/* Tool 5 & 6 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <h4 className="text-white font-bold mb-2">5. Coolors.co</h4>
                  <p className="text-gray-400 text-sm mb-2">Color Palettes Without Pain</p>
                  <p className="text-gray-300 text-sm">Hit spacebar and it generates combinations. Magic.</p>
                </div>
                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <h4 className="text-white font-bold mb-2">6. Fontpair.co</h4>
                  <p className="text-gray-400 text-sm mb-2">Simple Font Pairing</p>
                  <p className="text-gray-300 text-sm">Pick two fonts that look good together. That's all you need.</p>
                </div>
              </div>
            </div>

            {/* Category 3: Development */}
            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center">
                  <Code className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-green-400 text-sm font-medium">CATEGORY 3</span>
                  <h3 className="text-2xl font-bold text-white">Development Platforms</h3>
                </div>
              </div>

              {/* Base44 */}
              <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-xl p-6 mb-4">
                <h4 className="text-white font-bold text-xl mb-3">7. Base44 — Your Main Building Platform 🏠</h4>
                <p className="text-gray-300 mb-4">This is your home base. Your workshop. Your MVP engine. It's the one tool that replaces 20 other tools.</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                  {["Entities", "Forms", "Filters", "Lists", "Dashboards", "Auth", "Roles", "AI Agents"].map((item, i) => (
                    <span key={i} className="bg-red-500/20 text-red-300 px-2 py-1 rounded text-sm text-center">{item}</span>
                  ))}
                </div>
                <p className="text-red-400 font-bold">For 90% of MVPs = Base44 is perfect.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <h4 className="text-white font-bold mb-2">8. Lovable</h4>
                  <p className="text-gray-400 text-sm mb-2">Simple Prototypes</p>
                  <p className="text-gray-300 text-sm">Like the "microwave version of coding." Great for small, quick tests.</p>
                </div>
                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <h4 className="text-white font-bold mb-2">9. Replit</h4>
                  <p className="text-gray-400 text-sm mb-2">Custom Backend Logic</p>
                  <p className="text-gray-300 text-sm">Perfect when you need APIs or advanced logic. Great combo with Base44.</p>
                </div>
              </div>
            </div>

            {/* Category 4: AI */}
            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center">
                  <Bot className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-purple-400 text-sm font-medium">CATEGORY 4</span>
                  <h3 className="text-2xl font-bold text-white">AI Tools (Your Superpower)</h3>
                </div>
              </div>

              <p className="text-gray-300 mb-6">AI makes solo builders feel like they have a team.</p>

              <div className="space-y-4">
                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="text-white font-bold">10. ChatGPT (GPT-5) — Best for Content + Logic + Planning</h4>
                  </div>
                  <p className="text-gray-400 text-sm">Planning features, writing content, debugging errors, coding assistance, generating sample data, explaining concepts.</p>
                </div>

                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="text-white font-bold">11. Claude (Opus / 3.0) — Best for Code Structure & Deep Reasoning</h4>
                  </div>
                  <p className="text-gray-400 text-sm">Complex logic, debugging large blocks, rewriting functions, creating schemas, planning entities.</p>
                  <p className="text-orange-400 font-medium mt-2">Claude + Base44 = power combo.</p>
                </div>

                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="text-white font-bold">12. Gemini 3.0 — Best for UI & Design-Like Outputs</h4>
                  </div>
                  <p className="text-gray-400 text-sm">UI descriptions, layout ideas, visuals, complex reasoning, pattern matching.</p>
                </div>
              </div>
            </div>

            {/* Category 5: Deployment */}
            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-cyan-600 rounded-xl flex items-center justify-center">
                  <Cloud className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-cyan-400 text-sm font-medium">CATEGORY 5</span>
                  <h3 className="text-2xl font-bold text-white">Deployment, APIs & Backend Tools</h3>
                </div>
              </div>

              <div className="bg-[#0a0e17] rounded-xl p-6 border border-gray-700 mb-4">
                <h4 className="text-white font-bold text-lg mb-3">13. Cloudflare Workers — For Small, Simple APIs</h4>
                <p className="text-gray-300 mb-4">Perfect for handling webhooks, validating data, rate limiting, generating PDFs, building custom tools.</p>
                <p className="text-cyan-400 font-medium">If Base44 doesn't natively support something → Workers fill in the gaps.</p>
              </div>

              <div className="bg-[#0a0e17] rounded-xl p-4 border border-gray-700/50">
                <p className="text-gray-400 text-sm">
                  <span className="text-white font-medium">14. Supabase (Optional)</span> — Only useful if you're going full custom. Beginners don't need this yet.
                </p>
              </div>
            </div>

            {/* Category 6: Productivity */}
            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-yellow-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-yellow-400 text-sm font-medium">CATEGORY 6</span>
                  <h3 className="text-2xl font-bold text-white">Productivity & Quality-of-Life Tools</h3>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <Command className="w-6 h-6 text-yellow-400" />
                    <h4 className="text-white font-bold">15. Raycast — Command Palette for Your Entire Computer</h4>
                  </div>
                  <p className="text-gray-400 text-sm">Open apps, run scripts, search files, generate AI answers, manage tasks. It turns your workflow into a superpower.</p>
                </div>

                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <Terminal className="w-6 h-6 text-yellow-400" />
                    <h4 className="text-white font-bold">16. Warp/Cron Terminal — Modern Terminal for Beginners</h4>
                  </div>
                  <p className="text-gray-400 text-sm">Terminals used to be scary. Now they're clean, friendly, and intuitive. Perfect for beginners.</p>
                </div>

                <div className="bg-[#0a0e17] rounded-xl p-5 border border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <Video className="w-6 h-6 text-yellow-400" />
                    <h4 className="text-white font-bold">17. Loom — Record Feedback & Demos</h4>
                  </div>
                  <p className="text-gray-400 text-sm">Show users how to use your app, get feedback, send demos, explain bugs visually.</p>
                  <p className="text-yellow-400 font-medium mt-2">A 30-second video explains more than 30 paragraphs.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Part 2 - Minimal Toolkit */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-2xl">🎒</span>
              PART 2 — The Minimal Beginner Toolkit
            </h2>

            <p className="text-gray-300 mb-6">If you want the simplest kit possible, here are the only tools you need:</p>

            <div className="bg-gradient-to-br from-orange-600/20 to-amber-600/20 border-2 border-orange-500/50 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { name: "Notion", desc: "roadmap + notes" },
                  { name: "Excalidraw", desc: "sketches + flows" },
                  { name: "Figma", desc: "simple UI planning" },
                  { name: "Base44", desc: "build your MVP" },
                  { name: "GPT-5 / Claude", desc: "AI co-pilot" },
                  { name: "Cloudflare Workers", desc: "optional custom backend" },
                  { name: "Raycast", desc: "productivity" }
                ].map((tool, i) => (
                  <div key={i} className="flex items-center gap-3 bg-[#0a0e17] rounded-lg p-4 border border-gray-700">
                    <CheckCircle className="w-5 h-5 text-orange-400 flex-shrink-0" />
                    <div>
                      <span className="text-white font-bold">{tool.name}</span>
                      <span className="text-gray-500 ml-2">({tool.desc})</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-orange-400 font-bold text-center mt-6">That's it. This minimal setup gets you moving fast without drowning in tools.</p>
            </div>
          </section>

          {/* Part 3 - Workflow */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Brain className="w-8 h-8 text-orange-400" />
              PART 3 — How These Tools Work Together (The Builder Workflow)
            </h2>

            <div className="space-y-4">
              {[
                { step: "1", title: "Brain Dump", tool: "Notion", desc: "Write down your idea. Collect your features. Build your MVP roadmap." },
                { step: "2", title: "Sketch Flows", tool: "Excalidraw", desc: "Draw screens. Draw user flows. Draw entity relationships. Keep it ugly and raw." },
                { step: "3", title: "Design Layouts", tool: "Figma", desc: "Take your sketch → arrange boxes → test layout." },
                { step: "4", title: "Build", tool: "Base44", desc: "Create entities. Build screens. Wire up forms. Add logic. Add basic styles." },
                { step: "5", title: "Add AI Logic", tool: "Claude/GPT", desc: "Add a Claude or GPT agent inside Base44." },
                { step: "6", title: "Deploy or Integrate", tool: "Cloudflare", desc: "Use Cloudflare Workers if needed." },
                { step: "7", title: "Record Demo", tool: "Loom", desc: "Send to testers. Collect feedback. Fix issues. Iterate." }
              ].map((item, i) => (
                <div key={i} className="bg-[#1a2332] rounded-xl p-5 border border-gray-800 flex gap-4">
                  <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-white font-bold">{item.title}</p>
                      <span className="bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded text-xs">{item.tool}</span>
                    </div>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Part 4 - Warning */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-2xl">🧨</span>
              PART 4 — Why You Shouldn't Add More Tools Right Now
            </h2>

            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-8">
              <p className="text-white font-bold mb-4">Beginners love stacking tools like Pokémon.</p>
              <div className="space-y-2 text-gray-300 mb-4">
                <p>"I might need it."</p>
                <p>"I want to be ready."</p>
                <p>"What if the future requires this tool?"</p>
              </div>
              <p className="text-red-400 font-bold text-lg">Stop. Breathe. Put the integrations guide down.</p>
            </div>

            <div className="bg-[#1a2332] border-l-4 border-orange-500 p-6 rounded-r-xl">
              <p className="text-white font-bold text-lg mb-2">More tools = more complexity = more overwhelm.</p>
              <p className="text-gray-300">This phase of your journey requires: clarity, simplicity, speed, ease, and momentum. Not a massive tech stack.</p>
              <p className="text-orange-400 font-medium mt-4">You'll upgrade later. Right now, keep it tight.</p>
            </div>
          </section>

          {/* Part 5 - Philosophy */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-2xl">🎯</span>
              PART 5 — The KodeBase Tool Philosophy
            </h2>

            <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/30 rounded-xl p-6 mb-8">
              <p className="text-white font-bold text-xl mb-4">Here's the rule:</p>
              <p className="text-orange-400 font-bold text-2xl">Your tools should make development easier, not harder.</p>
            </div>

            <div className="bg-[#1a2332] rounded-xl p-6 border border-gray-800">
              <p className="text-white font-medium mb-4">If a tool:</p>
              <div className="grid md:grid-cols-2 gap-2 mb-4">
                {["Adds confusion", "Slows you down", "Requires heavy setup", "Makes you overthink", "Adds too much configuration"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="text-red-400">✗</span>
                    {item}
                  </div>
                ))}
              </div>
              <p className="text-red-400 font-bold text-lg">REMOVE IT.</p>
              <p className="text-gray-300 mt-4">In this season of your journey, tools should act like assistants — not obstacles.</p>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">You Now Have Your Builder Toolkit</h3>
              
              <p className="text-gray-300 mb-4">You now have your full KodeBase Builder Toolkit — organized, simple, powerful, and perfect for beginners.</p>
              
              <div className="grid md:grid-cols-2 gap-3 mb-6">
                {["What tools matter", "What tools don't", "How to organize your workflow", "How to stay calm and productive", "How to design and build efficiently", "How to avoid tool overwhelm"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-orange-400" />
                    {item}
                  </div>
                ))}
              </div>

              <p className="text-white font-bold text-lg">This toolkit will take you through: your MVP, your v1, your first users, your first launch, and your first iteration.</p>
            </div>
          </section>

          {/* Next Steps */}
          <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center">
                <ChevronRight className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Coming Tomorrow</p>
                <p className="text-white font-bold text-xl">Day 6: Entities, Roles, and Permissions</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              The foundation of real app architecture — explained in simple, friendly, non-scary language.
            </p>
            <Link to={createPageUrl('Resources')}>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                Back to All Resources
                <ArrowLeft className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Author Bio */}
          <div className="mt-16 pt-8 border-t border-gray-800">
            <div className="flex items-start gap-6">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/1939ee83c_Gemini_Generated_Image_7at8du7at8du7at8.png"
                alt="Will Kode"
                className="w-20 h-20 rounded-xl object-cover"
              />
              <div>
                <h4 className="text-white font-bold text-lg mb-1">Will Kode</h4>
                <p className="text-gray-400 mb-3">30-year developer, marketing strategist, and founder of KodeBase</p>
                <p className="text-gray-500 text-sm">
                  Teaching vibe coders how to build real apps with AI. Follow along for daily lessons and live builds.
                </p>
              </div>
            </div>
          </div>

        </div>
      </article>
    </div>
  );
}