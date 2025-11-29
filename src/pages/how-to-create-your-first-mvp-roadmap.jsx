import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { ArrowLeft, Clock, Calendar, Map, Target, Rocket, Brain, CheckCircle, Lightbulb, Shield, ChevronRight, Zap, ListChecks, Compass } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function MVPRoadmapGuide() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/30 via-[#0a0e17] to-[#0a0e17]"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=600&fit=crop)',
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
              <span className="bg-green-600 text-white text-xs px-3 py-1 rounded-full font-medium">Day 4</span>
              <span className="bg-red-600/20 text-red-400 text-xs px-3 py-1 rounded-full">Guides</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              How to Create Your First MVP Roadmap
              <span className="block text-green-400 text-2xl md:text-3xl mt-2">The Simple 3-Step System</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-3xl">
              The Crystal-Clear Plan That Helps Beginners Build Fast, Stay Focused, and Actually Launch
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
                <span>Dec 2, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>20 min read</span>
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
              <Rocket className="w-8 h-8 text-green-400" />
              Introduction: Today We Turn Your Idea Into a Real Plan
            </h2>
            
            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-6 mb-8">
              <p className="text-lg text-white font-medium mb-4">Welcome to Day 4, Builder.</p>
              <p className="text-gray-300 mb-4">You now understand:</p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /> What an MVP is (Day 1)</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /> How to think like a fast, fearless builder (Day 2)</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /> Which platform to use (Day 3 — Base44 all the way)</li>
              </ul>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              But now we must face a dangerous moment in your journey…
            </p>
            
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-8">
              <p className="text-xl text-white font-bold mb-4">This is the exact moment where most beginners get stuck.</p>
              <p className="text-gray-300 mb-4">They have an idea. They are excited. They open Base44 or their editor… and suddenly their brain becomes a browser with 92 open tabs and 2GB of RAM.</p>
              <div className="grid md:grid-cols-2 gap-2 text-gray-400 text-sm">
                <p>• Where do I start?</p>
                <p>• What should I build first?</p>
                <p>• What features matter?</p>
                <p>• Which screens come before which?</p>
                <p>• Should I start with UI? Backend? Auth?</p>
                <p>• Do I need a settings page?</p>
                <p>• What if I forget something important?</p>
                <p>• What if this whole idea sucks?</p>
              </div>
            </div>

            <div className="bg-[#1a2332] border-l-4 border-green-500 p-6 rounded-r-xl mb-8">
              <p className="text-xl text-white font-medium">Breathe. Relax. Put the design system down.</p>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Today I'm going to remove all that stress by walking you through the simplest, clearest MVP roadmap system ever created — the same system used by vibe coders, founders, Base44 builders, and rapid developers.
            </p>

            <div className="bg-[#1a2332] rounded-xl p-6 border border-gray-800">
              <p className="text-white font-medium mb-4">By the end, you'll have:</p>
              <div className="grid md:grid-cols-2 gap-3">
                {["A one-sentence MVP concept", "A 3-step roadmap", "A list of core features", "A list of supporting features", "The EXACT blueprint for what to build"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    {item}
                  </div>
                ))}
              </div>
              <p className="text-green-400 font-bold mt-4">And best of all? It all fits on one page.</p>
            </div>
          </section>

          {/* GPS Image */}
          <div className="relative rounded-2xl overflow-hidden mb-16">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=400&fit=crop"
              alt="MVP Roadmap planning"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white font-bold text-xl">Your roadmap is your GPS — just the turn-by-turn directions to your destination.</p>
            </div>
          </div>

          {/* Part 1 - Why You Need a Roadmap */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <Brain className="w-8 h-8 text-green-400" />
              PART 1 — Why You Need an MVP Roadmap
            </h2>

            <p className="text-gray-300 text-lg mb-6">
              Think of your MVP roadmap like a GPS. Not a giant map of the entire world — you don't need that. Just the turn-by-turn directions to your destination.
            </p>

            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-6 mb-8">
              <p className="text-white font-bold mb-4">A great MVP roadmap helps you:</p>
              <div className="grid md:grid-cols-2 gap-3">
                {["Avoid overthinking", "Avoid feature creep", "Avoid building extra stuff", "Avoid redesigning unnecessarily", "Stay focused", "Move consistently", "FINALLY launch"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1a2332] border-l-4 border-green-500 p-6 rounded-r-xl mb-8">
              <p className="text-white font-medium text-lg">The roadmap is your anchor. It stops you from getting lost in "what if" land.</p>
            </div>

            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
              <p className="text-red-400 font-bold mb-3">Building without a roadmap is the fastest way to:</p>
              <div className="flex flex-wrap gap-4">
                {["Waste time", "Build the wrong thing", "Start over", "Quit"].map((item, i) => (
                  <span key={i} className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-sm">{item}</span>
                ))}
              </div>
              <p className="text-white font-bold mt-4">We're not quitting. We're shipping.</p>
            </div>
          </section>

          {/* Part 2 - The 3-Step System */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Rocket className="w-8 h-8 text-green-400" />
              PART 2 — The 3-Step MVP Roadmap System
            </h2>

            <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-2 border-green-500/50 rounded-2xl p-8 mb-8">
              <p className="text-white text-xl font-bold mb-6">There are only three steps, and each step is simple:</p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">1</div>
                  <p className="text-white text-lg">Define the ONE Core Problem</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">2</div>
                  <p className="text-white text-lg">Define the ONE Core Feature</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">3</div>
                  <p className="text-white text-lg">Define the THREE Supporting Features</p>
                </div>
              </div>
              <p className="text-green-400 font-bold mt-6 text-lg">That's it. Three steps. Five items total.</p>
              <p className="text-gray-300 mt-2">If your MVP idea needs more than this… it's not an MVP.</p>
            </div>

            {/* Step 1 */}
            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-green-400 text-sm font-medium">STEP 1</span>
                  <h3 className="text-2xl font-bold text-white">Define the ONE Core Problem</h3>
                </div>
              </div>

              <p className="text-gray-300 mb-6">
                Your app must solve one problem, not many. Nobody wants an app that solves 42 problems halfway. People want solutions that solve ONE problem exceptionally well.
              </p>

              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-6">
                <p className="text-white font-bold mb-2">The Golden Rule:</p>
                <p className="text-green-400 italic">"A confused builder produces a confused product. A clear builder produces a precise product."</p>
              </div>

              <p className="text-white font-medium mb-4">Examples of clear core problems:</p>
              <div className="space-y-3 mb-6">
                {[
                  "Freelancers lose track of invoices because spreadsheets are chaotic.",
                  "Small gyms struggle to keep members engaged.",
                  "Local shops can't track inventory efficiently.",
                  "Coaches struggle to manage client check-ins manually.",
                  "Parents forget their kids' school events because their calendars are overloaded."
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 bg-[#0a0e17] rounded-lg p-3 border border-gray-800">
                    <Lightbulb className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-300">"{item}"</p>
                  </div>
                ))}
              </div>

              <div className="bg-[#0a0e17] rounded-xl p-4 border border-green-500/30">
                <p className="text-white font-medium mb-2">Example Format:</p>
                <p className="text-green-400 font-mono">"My users struggle with ______ because ______."</p>
                <p className="text-gray-400 mt-3 text-sm">Example: "Local bakeries struggle with tracking daily orders because their current process is handwritten and disorganized."</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-green-400 text-sm font-medium">STEP 2</span>
                  <h3 className="text-2xl font-bold text-white">Define the ONE Core Feature</h3>
                </div>
              </div>

              <p className="text-gray-300 mb-6">
                This is the feature that directly solves the problem identified in Step 1. It's not your dream feature. It's not your "nice to have." It's not your "one day we'll add this."
              </p>

              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-6">
                <p className="text-white font-bold">Your core feature is:</p>
                <p className="text-green-400 text-lg">The simplest implementation of your solution that proves your app works.</p>
              </div>

              <p className="text-white font-medium mb-4">Examples of great core features:</p>
              <div className="grid md:grid-cols-2 gap-3 mb-6">
                {[
                  "A dashboard that automatically tracks outstanding invoices.",
                  "A daily check-in screen for gym members.",
                  "A simple inventory counter that updates in real-time.",
                  "A client progress tracker for coaches.",
                  "A shared family calendar with reminders."
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="bg-[#0a0e17] rounded-xl p-4 border border-green-500/30">
                <p className="text-white font-medium mb-2">Example Format:</p>
                <p className="text-green-400 font-mono text-sm">"The core feature of my MVP is ______, which solves the problem by ______."</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center">
                  <ListChecks className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-green-400 text-sm font-medium">STEP 3</span>
                  <h3 className="text-2xl font-bold text-white">Pick THREE Supporting Features</h3>
                </div>
              </div>

              <p className="text-gray-300 mb-6">
                Your supporting features exist for ONE purpose: To make the core feature usable, functional, and testable. Not to make it cool. Not to impress users. Just to support the core feature.
              </p>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6">
                <p className="text-yellow-400 font-bold">You pick exactly three — no more.</p>
              </div>

              <p className="text-white font-medium mb-4">Types of supporting features usually needed:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                {["Authentication", "Basic dashboards", "Simple list view", "Add/edit/delete actions", "Settings panel", "Notifications", "Export/download", "Data import"].map((item, i) => (
                  <div key={i} className="bg-[#0a0e17] rounded-lg px-3 py-2 text-gray-300 text-sm border border-gray-800">
                    {item}
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="bg-[#0a0e17] rounded-xl p-4 border border-gray-800">
                  <p className="text-white font-medium mb-2">If core feature is: "Track invoices in real-time"</p>
                  <p className="text-gray-400 text-sm">Supporting: 1) Add invoice 2) Mark invoice paid 3) View list of all invoices</p>
                </div>
                <div className="bg-[#0a0e17] rounded-xl p-4 border border-gray-800">
                  <p className="text-white font-medium mb-2">If core feature is: "Gym member daily check-in"</p>
                  <p className="text-gray-400 text-sm">Supporting: 1) Create profile 2) Check-in button 3) History log</p>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mt-6">
                <p className="text-white font-medium">These features might not feel "big enough" to you. GOOD.</p>
                <p className="text-green-400 mt-2">An MVP is not supposed to feel complete. It's supposed to feel functional — barely.</p>
              </div>
            </div>
          </section>

          {/* Part 3 - Template */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Map className="w-8 h-8 text-green-400" />
              PART 3 — The One-Page MVP Roadmap Template
            </h2>

            <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border-2 border-green-500/50 rounded-2xl p-8">
              <div className="text-center mb-8">
                <span className="text-green-400 text-sm font-bold tracking-wider">📝 MVP ROADMAP TEMPLATE</span>
              </div>

              <div className="space-y-6">
                <div className="bg-[#0a0e17] rounded-xl p-6 border border-gray-700">
                  <p className="text-green-400 font-bold mb-2">ONE Core Problem:</p>
                  <p className="text-gray-500 italic">Write your one-sentence core problem here.</p>
                </div>

                <div className="bg-[#0a0e17] rounded-xl p-6 border border-gray-700">
                  <p className="text-green-400 font-bold mb-2">ONE Core Feature:</p>
                  <p className="text-gray-500 italic">Write your one-sentence core feature here.</p>
                </div>

                <div className="bg-[#0a0e17] rounded-xl p-6 border border-gray-700">
                  <p className="text-green-400 font-bold mb-2">THREE Supporting Features:</p>
                  <div className="space-y-2 mt-3">
                    <div className="flex items-center gap-2 text-gray-500">
                      <span className="w-6 h-6 bg-green-600/30 rounded flex items-center justify-center text-green-400 text-sm">1</span>
                      <span className="italic">Feature one...</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <span className="w-6 h-6 bg-green-600/30 rounded flex items-center justify-center text-green-400 text-sm">2</span>
                      <span className="italic">Feature two...</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <span className="w-6 h-6 bg-green-600/30 rounded flex items-center justify-center text-green-400 text-sm">3</span>
                      <span className="italic">Feature three...</span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-500/20 rounded-xl p-6 border border-green-500/50">
                  <p className="text-white font-bold mb-2">One-Sentence MVP Statement (Final Summary):</p>
                  <p className="text-green-400 italic">"My MVP helps [audience] solve [core problem] by providing [core feature], supported by [supporting features]."</p>
                </div>
              </div>
            </div>
          </section>

          {/* Part 4 - Real Example */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-2xl">🛠️</span>
              PART 4 — Real Example: Building an MVP for a Coaching CRM
            </h2>

            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800">
              <div className="space-y-6">
                <div>
                  <p className="text-green-400 font-bold mb-2">Step 1 — Core Problem:</p>
                  <p className="text-white">"Coaches struggle to track client check-ins because they juggle spreadsheets, texts, and inconsistent communication."</p>
                </div>

                <div>
                  <p className="text-green-400 font-bold mb-2">Step 2 — Core Feature:</p>
                  <p className="text-white">"A simple weekly check-in form that clients fill out and coaches can monitor."</p>
                </div>

                <div>
                  <p className="text-green-400 font-bold mb-2">Step 3 — Supporting Features:</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">Client accounts</span>
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">Coach dashboard</span>
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">Check-in history log</span>
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                  <p className="text-white font-bold mb-2">Final MVP Statement:</p>
                  <p className="text-green-400">"My MVP helps coaches track client progress by providing a weekly check-in form, supported by client accounts, a coach dashboard, and a check-in history log."</p>
                </div>

                <p className="text-gray-400 text-center">This is clean. Focused. Buildable in Base44 within 7–14 days.</p>
              </div>
            </div>
          </section>

          {/* Part 5 - Another Example */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-2xl">🏢</span>
              PART 5 — Real Example: MVP for Local Businesses (Inventory App)
            </h2>

            <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800">
              <div className="space-y-6">
                <div>
                  <p className="text-green-400 font-bold mb-2">Step 1 — Core Problem:</p>
                  <p className="text-white">"Local stores often run out of products without noticing because they track inventory manually."</p>
                </div>

                <div>
                  <p className="text-green-400 font-bold mb-2">Step 2 — Core Feature:</p>
                  <p className="text-white">"A simple counter that updates inventory in real time."</p>
                </div>

                <div>
                  <p className="text-green-400 font-bold mb-2">Step 3 — Supporting Features:</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">Add/edit products</span>
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">Low-stock alerts</span>
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">List view of all items</span>
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                  <p className="text-white font-bold mb-2">Final MVP Statement:</p>
                  <p className="text-green-400">"My MVP helps small shops track inventory with a real-time counter, supported by product management, low-stock alerts, and a list view."</p>
                </div>

                <p className="text-gray-400 text-center">Again — only 4 things total. This is your anchor.</p>
              </div>
            </div>
          </section>

          {/* Part 6 - Why Beginners Overbuild */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-2xl">🎒</span>
              PART 6 — Why Beginners Overbuild (And How This System Saves You)
            </h2>

            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-8">
              <p className="text-white font-bold mb-4">Beginners overbuild because:</p>
              <div className="grid md:grid-cols-2 gap-2">
                {["They're excited", "They're trying to impress", "They're afraid their MVP won't be 'enough'", "They think 'real apps have many features'", "They compare themselves to big apps", "They underestimate the power of simplicity"].map((item, i) => (
                  <p key={i} className="text-gray-300 text-sm">• {item}</p>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-6 mb-8">
              <p className="text-white font-bold mb-4">But every great app started small:</p>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  { app: "Instagram", start: "photo sharing only" },
                  { app: "Uber", start: "black car requests only" },
                  { app: "Airbnb", start: "two air mattresses" },
                  { app: "Facebook", start: "college directory" },
                  { app: "Dropbox", start: "a video demonstration" },
                  { app: "Twitter", start: "simple status updater" },
                  { app: "TikTok", start: "lip syncing" },
                  { app: "Notion", start: "note-taking only" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="text-green-400 font-medium">{item.app}</span>
                    <span className="text-gray-500">→</span>
                    <span className="text-sm">{item.start}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1a2332] border-l-4 border-green-500 p-6 rounded-r-xl">
              <p className="text-white font-bold text-lg">The MVP is never the "real thing." It's the seed of the real thing.</p>
              <p className="text-green-400 mt-2">You are planting a seed. Not a forest.</p>
            </div>
          </section>

          {/* Part 7 - Build Order */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Target className="w-8 h-8 text-green-400" />
              PART 7 — How to Prioritize What to Build First
            </h2>

            <p className="text-gray-300 mb-6">Once you have your roadmap, build in this exact order:</p>

            <div className="space-y-4">
              {[
                { num: "1", title: "Build Authentication (if needed)", desc: "Signup/login allows users to use your product. If your app has no user accounts — skip this." },
                { num: "2", title: "Build the Core Feature FIRST", desc: "Don't build your dashboard first. Don't build your settings first. Don't build a sidebar first. Build the core feature immediately." },
                { num: "3", title: "Build Supporting Features Around It", desc: "One by one. Simple, small, focused." },
                { num: "4", title: "Add Just Enough UI to Make It Usable", desc: "You're building a prototype, not a final product." },
                { num: "5", title: "Stop When It Works (Not When It's Perfect)", desc: "Perfection is the enemy. Functionality is the goal." }
              ].map((item, i) => (
                <div key={i} className="bg-[#1a2332] rounded-xl p-5 border border-gray-800 flex gap-4">
                  <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                    {item.num}
                  </div>
                  <div>
                    <p className="text-white font-bold">{item.title}</p>
                    <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Part 8 - Prevents Overwhelm */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Shield className="w-8 h-8 text-green-400" />
              PART 8 — How Your Roadmap Prevents Overwhelm
            </h2>

            <p className="text-gray-300 text-lg mb-6">When you have a clear roadmap, your mind becomes calm.</p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {["What to build", "What NOT to build", "What order to follow", "What matters", "What doesn't", "What must be done", "What can wait"].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#1a2332] rounded-lg p-4 border border-gray-800">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">You know exactly {item.toLowerCase()}</span>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-6">
              <p className="text-white font-bold text-lg mb-4">Your roadmap is a shield. It protects you from:</p>
              <div className="grid md:grid-cols-2 gap-2">
                {["Shiny object syndrome", "Wanting to redesign everything", "Adding extra features", "Chaos"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <Shield className="w-4 h-4 text-green-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1a2332] border-l-4 border-green-500 p-6 rounded-r-xl mt-8">
              <p className="text-green-400 font-bold text-lg">Small scope = fast MVP.</p>
              <p className="text-green-400 font-bold text-lg">Fast MVP = real feedback.</p>
              <p className="text-green-400 font-bold text-lg">Real feedback = real progress.</p>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">You Now Have Your MVP Roadmap</h3>
              
              <div className="grid md:grid-cols-2 gap-3 mb-6">
                {["A simple system", "A clear process", "A structured approach", "A focused plan", "A one-page blueprint"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    {item}
                  </div>
                ))}
              </div>

              <p className="text-gray-300 mb-4">This roadmap removes confusion and gives you direction.</p>
              
              <p className="text-white font-bold text-lg">Your MVP is now: understandable, launchable, buildable, realistic, and achievable.</p>
            </div>
          </section>

          {/* Next Steps */}
          <div className="bg-[#1a2332] rounded-2xl p-8 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                <ChevronRight className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Coming Tomorrow</p>
                <p className="text-white font-bold text-xl">Day 5: Essential Tools Every New Builder Should Have</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Tomorrow we cover the tools that will make your building journey faster and more organized.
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