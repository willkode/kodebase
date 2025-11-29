import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { ArrowLeft, Clock, Calendar, User, Share2, BookOpen } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function BlogPost() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&h=600&fit=crop"
            alt="Coding"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17]/80 via-[#0a0e17]/90 to-[#0a0e17]"></div>
        </div>
        
        <div className="relative container mx-auto px-6 py-16 lg:py-24">
          <Link to={createPageUrl('Resources')} className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Resources
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-red-600 text-white text-sm font-bold px-3 py-1 rounded">Day 1</span>
              <span className="bg-red-500/20 text-red-400 text-sm font-medium px-3 py-1 rounded">30-Day Challenge</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              The Ultimate Guide for Beginning Your <span className="text-red-500">Vibe Coding</span> Journey
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Will Kode</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>November 29, 2024</span>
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
        <div className="max-w-3xl mx-auto">
          
          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">
              Welcome to the First Step of Building Something Real
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              If you're here, that means one thing: <span className="text-white font-semibold">You've got an idea.</span>
            </p>
            
            <div className="bg-[#1a2332] border-l-4 border-red-500 p-6 rounded-r-xl mb-6">
              <p className="text-gray-300 italic">
                Maybe it's brilliant. Maybe it's chaotic. Maybe it came to you in the shower and you yelled "OH MY GOD THIS IS IT!" loud enough to scare the dog.
              </p>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Doesn't matter. What matters is <span className="text-white font-semibold">you showed up.</span>
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              And today, we start the journey of turning your idea from <span className="text-orange-400">"random brain spark"</span> → <span className="text-orange-400">"actual app"</span> → <span className="text-orange-400">"real people using it."</span>
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              Step one — before tools, before platforms, before UI, before anything — is understanding what an <span className="text-red-400 font-bold">MVP</span> truly is, why it matters, and why skipping this step is the #1 killer of beginner projects.
            </p>
          </section>

          {/* Divider Image */}
          <div className="my-12 rounded-2xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop"
              alt="Building apps"
              className="w-full h-64 object-cover"
            />
          </div>

          {/* What is MVP */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🧩</span> What Is an MVP (Minimum Viable Product)?
            </h2>
            
            <div className="bg-[#1a2332] p-6 rounded-xl mb-6 border border-gray-800/50">
              <p className="text-gray-400 italic mb-4">The classic definition:</p>
              <p className="text-gray-300">
                "A Minimum Viable Product is the simplest functional version of a product that provides value to early users with minimal effort."
              </p>
            </div>
            
            <p className="text-gray-400 mb-6">Bleh. Sounds like something written by a CEO who drinks lukewarm coffee. Let's redefine it.</p>
            
            <div className="bg-gradient-to-r from-red-900/30 to-rose-900/30 border border-red-500/30 p-8 rounded-2xl mb-6">
              <h3 className="text-xl font-bold text-red-400 mb-4">🌟 The Real KodeBase Definition</h3>
              <p className="text-white text-xl font-semibold">
                An MVP is the smallest, simplest version of your idea that proves people actually want it.
              </p>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              That's it. Not perfect. Not polished. Not shiny. <span className="text-white font-semibold">Just real enough to test.</span>
            </p>
          </section>

          {/* Cheeseburger Analogy */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🍔</span> The Cheeseburger Analogy
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Imagine you want to open a burger restaurant.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-xl">
                <h4 className="text-red-400 font-bold mb-4">❌ You DO NOT start with:</h4>
                <ul className="text-gray-400 space-y-2">
                  <li>• a full menu</li>
                  <li>• 12 meat options</li>
                  <li>• vegan versions</li>
                  <li>• artisanal brioche buns</li>
                  <li>• limited edition spicy mayo</li>
                </ul>
              </div>
              
              <div className="bg-green-900/20 border border-green-500/30 p-6 rounded-xl">
                <h4 className="text-green-400 font-bold mb-4">✅ You START with:</h4>
                <ul className="text-gray-300 space-y-2">
                  <li>• ONE burger</li>
                  <li>• One recipe</li>
                  <li>• One plate</li>
                </ul>
                <p className="text-green-400 font-semibold mt-4">Test it. Ship it.</p>
              </div>
            </div>
            
            <p className="text-gray-300 text-lg">
              If people say "This slaps" and "I would pay for this" — then you improve, expand, and scale.
              <span className="text-white font-semibold"> The MVP is the burger. Not the restaurant.</span>
            </p>
          </section>

          {/* Common Mistakes */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🔥</span> Why the MVP Matters More Than You Think
            </h2>
            
            <p className="text-gray-300 text-lg mb-6">Most beginner builders make the same painful mistakes:</p>
            
            <div className="space-y-4 mb-8">
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50">
                <h4 className="text-red-400 font-bold mb-2">❌ Mistake #1: Building EVERYTHING first</h4>
                <p className="text-gray-400">Dark mode, advanced settings, admin dashboards, notification preferences... Meanwhile, no one has used it yet.</p>
              </div>
              
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50">
                <h4 className="text-red-400 font-bold mb-2">❌ Mistake #2: Spending months planning</h4>
                <p className="text-gray-400">They outline, mind map, redesign the logo 17 times... And nothing actually gets built.</p>
              </div>
              
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50">
                <h4 className="text-red-400 font-bold mb-2">❌ Mistake #3: Assuming people will love the idea</h4>
                <p className="text-gray-400">Your idea might be amazing. But users decide what's valuable — not you, not your friends, not your family.</p>
              </div>
              
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50">
                <h4 className="text-red-400 font-bold mb-2">❌ Mistake #4: Trying to make everything perfect</h4>
                <p className="text-gray-400">Nothing destroys momentum faster than perfectionism. Your MVP is not a museum exhibit — it's a science experiment.</p>
              </div>
            </div>
          </section>

          {/* Image Break */}
          <div className="my-12 rounded-2xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop"
              alt="Dashboard development"
              className="w-full h-64 object-cover"
            />
          </div>

          {/* Purpose of MVP */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🧪</span> The Real Purpose of an MVP: Learning Fast
            </h2>
            
            <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-blue-500/30 p-8 rounded-2xl mb-6">
              <p className="text-white text-xl font-semibold text-center">
                Your MVP should answer ONE question:<br />
                <span className="text-blue-400">"Does this idea work for real people?"</span>
              </p>
            </div>
            
            <p className="text-gray-300 text-lg mb-6">Here are the things an MVP helps you learn:</p>
            
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-orange-400 mt-1">✔</span>
                Do people actually have the problem you think they have?
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-400 mt-1">✔</span>
                Will they use your solution?
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-400 mt-1">✔</span>
                Will they pay for your solution?
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-400 mt-1">✔</span>
                Where do they get confused?
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-400 mt-1">✔</span>
                What part do they love vs. ignore?
              </li>
            </ul>
          </section>

          {/* Magic Formula */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🪄</span> The Magic Formula: MVP = Small + Fast + Focused
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50 text-center">
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">1️⃣</span>
                </div>
                <h4 className="text-white font-bold mb-2">Solves ONE Problem</h4>
                <p className="text-gray-400 text-sm">A good MVP does one thing extremely well — not ten things poorly.</p>
              </div>
              
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50 text-center">
                <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">2️⃣</span>
                </div>
                <h4 className="text-white font-bold mb-2">Quick to Build</h4>
                <p className="text-gray-400 text-sm">If it takes more than 2–4 weeks, you're overcomplicating it.</p>
              </div>
              
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50 text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">3️⃣</span>
                </div>
                <h4 className="text-white font-bold mb-2">Proves Something</h4>
                <p className="text-gray-400 text-sm">Designed as a test — not a masterpiece.</p>
              </div>
            </div>
          </section>

          {/* Real Examples */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🔧</span> Real MVP Examples
            </h2>
            
            <div className="space-y-6">
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50">
                <h4 className="text-white font-bold mb-4">Example 1: Task App MVP</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-red-400 font-medium mb-2">❌ Full version:</p>
                    <p className="text-gray-500 text-sm">Folders, Tags, Priority system, Calendar, Team collaboration, Voice notes, AI summaries, Color coding, Themes, Notifications, Integrations...</p>
                  </div>
                  <div>
                    <p className="text-green-400 font-medium mb-2">✅ MVP version:</p>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• Add task</li>
                      <li>• Mark task complete</li>
                      <li>• View list of tasks</li>
                    </ul>
                    <p className="text-green-400 font-semibold mt-2">Done. Test it. Ship it.</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50">
                <h4 className="text-white font-bold mb-4">Example 2: Fitness Coaching App MVP</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-red-400 font-medium mb-2">❌ Full version:</p>
                    <p className="text-gray-500 text-sm">Meal plans, Workout videos, Progress charts, Daily reminders, Coach dashboard, Messaging, Wearable integrations...</p>
                  </div>
                  <div>
                    <p className="text-green-400 font-medium mb-2">✅ MVP version:</p>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• User enters goal</li>
                      <li>• App generates simple plan</li>
                      <li>• User checks off daily task</li>
                    </ul>
                    <p className="text-green-400 font-semibold mt-2">Done. Test it. Ship it.</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50">
                <h4 className="text-white font-bold mb-4">Example 3: Marketplace MVP</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-red-400 font-medium mb-2">❌ Full version:</p>
                    <p className="text-gray-500 text-sm">Seller dashboards, Reviews, Ratings, Messaging, Checkout, Payments, Disputes, Shipping labels, Payout system...</p>
                  </div>
                  <div>
                    <p className="text-green-400 font-medium mb-2">✅ MVP version:</p>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• One page listing items</li>
                      <li>• Buyers fill a form</li>
                      <li>• Sellers get notified manually</li>
                    </ul>
                    <p className="text-green-400 font-semibold mt-2">Done. Test it. Ship it.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Mindset Shift */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🧠</span> The Mindset Shift
            </h2>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 p-8 rounded-2xl mb-6">
              <p className="text-white text-xl font-semibold text-center mb-4">
                Your MVP is not the final product — it is a <span className="text-purple-400">learning tool</span>.
              </p>
              <p className="text-gray-300 text-center">
                Your job is to build the smallest version that lets you learn whether the idea works.
              </p>
            </div>
            
            <p className="text-gray-300 text-lg mb-4">This mentality:</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#1a2332] p-4 rounded-lg text-center">
                <span className="text-green-400">✓</span>
                <p className="text-gray-300 text-sm mt-1">Lowers stress</p>
              </div>
              <div className="bg-[#1a2332] p-4 rounded-lg text-center">
                <span className="text-green-400">✓</span>
                <p className="text-gray-300 text-sm mt-1">Kills perfectionism</p>
              </div>
              <div className="bg-[#1a2332] p-4 rounded-lg text-center">
                <span className="text-green-400">✓</span>
                <p className="text-gray-300 text-sm mt-1">Speeds up dev</p>
              </div>
              <div className="bg-[#1a2332] p-4 rounded-lg text-center">
                <span className="text-green-400">✓</span>
                <p className="text-gray-300 text-sm mt-1">Gets you to launch</p>
              </div>
            </div>
          </section>

          {/* Feature Creep */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">📉</span> The #1 Enemy of MVPs: Feature Creep
            </h2>
            
            <p className="text-gray-300 text-lg mb-6">
              Feature creep is when your brain says: <span className="text-red-400">"Ooh what if we also add this?"</span>
            </p>
            
            <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-xl mb-6">
              <p className="text-gray-300 mb-4">And suddenly:</p>
              <ul className="text-gray-400 space-y-2">
                <li>• Your 3 screens become 12</li>
                <li>• Your simple idea becomes a monster</li>
                <li>• Your scope explodes</li>
                <li>• Your motivation drops</li>
                <li>• Your launch date becomes "someday"</li>
              </ul>
            </div>
            
            <div className="bg-green-900/20 border border-green-500/30 p-6 rounded-xl">
              <h4 className="text-green-400 font-bold mb-2">💊 The Cure:</h4>
              <p className="text-white font-semibold">Write down every feature idea. Then delay every feature idea.</p>
              <p className="text-gray-400 mt-2">If an idea is good, it will still be good in a week.</p>
            </div>
          </section>

          {/* 80/20 Rule */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🧮</span> The 80/20 Rule of MVP Development
            </h2>
            
            <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 border border-amber-500/30 p-8 rounded-2xl mb-6">
              <p className="text-white text-xl font-semibold text-center">
                20% of the features create 80% of the value.
              </p>
              <p className="text-amber-400 text-center mt-2">
                Your MVP should be built entirely from that 20%.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-400 font-medium mb-3">Skip for now:</p>
                <ul className="text-gray-500 space-y-2">
                  <li>• login = optional</li>
                  <li>• settings page = skip</li>
                  <li>• notifications = skip</li>
                  <li>• dark mode = skip</li>
                  <li>• integrations = future</li>
                </ul>
              </div>
              <div>
                <p className="text-green-400 font-medium mb-3">MUST HAVE:</p>
                <ul className="text-gray-300 space-y-2">
                  <li className="flex items-center gap-2"><span className="text-green-400">✓</span> Core feature</li>
                  <li className="flex items-center gap-2"><span className="text-green-400">✓</span> Basic flow</li>
                  <li className="flex items-center gap-2"><span className="text-green-400">✓</span> Clarity</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Framework */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🎨</span> The "One Problem, One Feature" Framework
            </h2>
            
            <div className="space-y-4">
              <div className="bg-[#1a2332] p-6 rounded-xl border-l-4 border-red-500">
                <p className="text-red-400 font-bold mb-2">Step 1 — Identify ONE specific problem</p>
                <p className="text-gray-400">Example: "Small shop owners forget inventory."</p>
              </div>
              
              <div className="bg-[#1a2332] p-6 rounded-xl border-l-4 border-orange-500">
                <p className="text-orange-400 font-bold mb-2">Step 2 — Identify ONE core feature that solves it</p>
                <p className="text-gray-400">Example: "Auto-track stock with a simple dashboard."</p>
              </div>
              
              <div className="bg-[#1a2332] p-6 rounded-xl border-l-4 border-green-500">
                <p className="text-green-400 font-bold mb-2">Step 3 — Identify THREE supporting features</p>
                <p className="text-gray-400">Example: Add item, Update item, Mark out-of-stock</p>
              </div>
            </div>
          </section>

          {/* What MVP is NOT */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">📌</span> What an MVP Is NOT
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#1a2332] p-4 rounded-xl border border-gray-800/50">
                <p className="text-red-400 font-bold">❌ Not a demo</p>
                <p className="text-gray-500 text-sm">A demo is fake. An MVP is real.</p>
              </div>
              <div className="bg-[#1a2332] p-4 rounded-xl border border-gray-800/50">
                <p className="text-red-400 font-bold">❌ Not a mockup</p>
                <p className="text-gray-500 text-sm">Pretty screens don't count.</p>
              </div>
              <div className="bg-[#1a2332] p-4 rounded-xl border border-gray-800/50">
                <p className="text-red-400 font-bold">❌ Not a full app</p>
                <p className="text-gray-500 text-sm">You aren't building the dream version today.</p>
              </div>
              <div className="bg-[#1a2332] p-4 rounded-xl border border-gray-800/50">
                <p className="text-red-400 font-bold">❌ Not for perfectionists</p>
                <p className="text-gray-500 text-sm">Perfect MVPs don't exist. Finished ones do.</p>
              </div>
            </div>
          </section>

          {/* When MVP is Done */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span> How to Know When Your MVP Is Done
            </h2>
            
            <div className="bg-green-900/20 border border-green-500/30 p-6 rounded-xl mb-6">
              <h4 className="text-green-400 font-bold mb-4">Your MVP is done when:</h4>
              <ul className="text-gray-300 space-y-2">
                <li className="flex items-center gap-2"><span className="text-green-400">✓</span> Users can perform the core action</li>
                <li className="flex items-center gap-2"><span className="text-green-400">✓</span> You can test the idea</li>
                <li className="flex items-center gap-2"><span className="text-green-400">✓</span> You can gather feedback</li>
                <li className="flex items-center gap-2"><span className="text-green-400">✓</span> You can observe behavior</li>
              </ul>
            </div>
            
            <p className="text-white text-xl font-bold text-center">Ship it. Learn. Iterate.</p>
          </section>

          {/* What Comes After */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🚀</span> What Comes After Your MVP
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-[#1a2332] p-4 rounded-xl">
                <p className="text-green-400 font-medium">If users like it →</p>
                <p className="text-gray-300">Improve</p>
              </div>
              <div className="bg-[#1a2332] p-4 rounded-xl">
                <p className="text-green-400 font-medium">If users love it →</p>
                <p className="text-gray-300">Scale</p>
              </div>
              <div className="bg-[#1a2332] p-4 rounded-xl">
                <p className="text-yellow-400 font-medium">If users ignore it →</p>
                <p className="text-gray-300">Pivot</p>
              </div>
              <div className="bg-[#1a2332] p-4 rounded-xl">
                <p className="text-red-400 font-medium">If users hate it →</p>
                <p className="text-gray-300">Celebrate! (You saved months of wasted time)</p>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-12">
            <div className="bg-gradient-to-r from-red-900/30 to-rose-900/30 border border-red-500/30 p-8 rounded-2xl">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 text-center">
                🎉 Congratulations, You're Now Thinking Like a Founder
              </h2>
              
              <p className="text-gray-300 text-lg text-center mb-6">
                You now understand what an MVP is: <span className="text-white font-semibold">simple, small, fast, testable, focused.</span>
              </p>
              
              <p className="text-gray-300 text-center mb-6">
                Most people never reach this understanding. They build endlessly. They never launch. They quit before they ever learn the truth.
              </p>
              
              <p className="text-white text-xl font-bold text-center mb-4">
                But you? You're learning the right way.
              </p>
              
              <div className="text-center space-y-2">
                <p className="text-red-400 font-semibold">You're thinking like a builder.</p>
                <p className="text-red-400 font-semibold">You're thinking like a founder.</p>
                <p className="text-red-400 font-semibold">You're thinking like a vibe coder.</p>
              </div>
            </div>
          </section>

          {/* Next Day Teaser */}
          <section className="mb-12">
            <div className="bg-[#1a2332] p-8 rounded-2xl border border-gray-800/50 text-center">
              <p className="text-gray-400 mb-2">This is Day 1. We have 29 days to go.</p>
              <p className="text-white text-xl font-bold mb-4">
                Tomorrow: The Vibe Coding Mindset — the secret that ensures you never get stuck.
              </p>
              <Link to={createPageUrl('Resources')}>
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                  Continue the Journey
                </Button>
              </Link>
            </div>
          </section>

          {/* Share */}
          <div className="flex items-center justify-between border-t border-gray-800 pt-8">
            <div className="flex items-center gap-4">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/8d813722e_willkode.png"
                alt="Will Kode"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="text-white font-semibold">Will Kode</p>
                <p className="text-gray-500 text-sm">30+ years building apps</p>
              </div>
            </div>
            <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}