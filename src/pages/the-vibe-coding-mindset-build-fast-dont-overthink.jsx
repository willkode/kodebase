import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { ArrowLeft, Clock, Calendar, User, Share2 } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function BlogPost2() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=600&fit=crop"
            alt="Team collaboration"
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
              <span className="bg-purple-600 text-white text-sm font-bold px-3 py-1 rounded">Day 2</span>
              <span className="bg-purple-500/20 text-purple-400 text-sm font-medium px-3 py-1 rounded">Mindset</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              The Vibe Coding Mindset
            </h1>
            <p className="text-2xl text-purple-400 font-medium mb-6">
              Build Fast, Don't Overthink
            </p>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Will Kode</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>November 30, 2024</span>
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
        <div className="max-w-3xl mx-auto">
          
          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">
              The Mental Operating System Behind Every Great Builder
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Day 1 taught you the <span className="text-white font-semibold">what</span> of an MVP.
              Day 2 teaches you the <span className="text-purple-400 font-semibold">mindset</span> required to actually build one.
            </p>
            
            <div className="bg-[#1a2332] border-l-4 border-purple-500 p-6 rounded-r-xl mb-6">
              <p className="text-gray-300">
                You can have the best idea. You can have the best tools. You can have Base44, Lovable, Replit, Claude, GPT-5, your laptop, a triple monitor setup, and a motivational playlist.
              </p>
              <p className="text-white font-semibold mt-4">None of it matters if your mindset sucks.</p>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Your mindset is the <span className="text-white font-semibold">operating system</span> that everything else runs on. If it's outdated, glitchy, slow, or full of self-doubt malware… your build process will feel like trying to code on a potato.
            </p>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 p-6 rounded-xl">
              <p className="text-white text-lg font-medium text-center">
                Today, we install the <span className="text-purple-400">Vibe Coding Mindset</span>.
              </p>
              <p className="text-gray-400 text-center mt-2">It's fun. It's flexible. It's fast.</p>
            </div>
          </section>

          {/* Divider Image */}
          <div className="my-12 rounded-2xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop"
              alt="Coding workspace"
              className="w-full h-64 object-cover"
            />
          </div>

          {/* Part 1 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🧠</span> PART 1: What Is the Vibe Coding Mindset?
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              The Vibe Coding Mindset is a way of thinking that lets you move <span className="text-white font-semibold">incredibly fast with minimal stress</span>. It's the opposite of "corporate software development."
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-xl">
                <h4 className="text-red-400 font-bold mb-3">❌ Corporate Development</h4>
                <p className="text-gray-400 text-sm">Meetings, approvals, documents, delays, stress, bureaucracy, six months to add a button.</p>
              </div>
              
              <div className="bg-green-900/20 border border-green-500/30 p-6 rounded-xl">
                <h4 className="text-green-400 font-bold mb-3">✅ Vibe Coding</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Build fast</li>
                  <li>• Test fast</li>
                  <li>• Improve fast</li>
                  <li>• Break things early</li>
                  <li>• Fix things immediately</li>
                  <li>• Have fun while doing it</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50 text-center">
              <p className="text-white text-xl font-semibold">
                "You don't need to be perfect — you just need to keep shipping."
              </p>
            </div>
          </section>

          {/* Part 2 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🔥</span> PART 2: Why Speed Matters More Than You Think
            </h2>
            
            <p className="text-gray-300 text-lg mb-6">
              Most beginners assume <span className="text-gray-500 line-through">success = quality</span>. Nope.
            </p>
            
            <div className="bg-gradient-to-r from-orange-900/30 to-red-900/30 border border-orange-500/30 p-6 rounded-xl mb-6">
              <p className="text-white text-xl font-bold text-center">
                Success = Speed of Validated Learning
              </p>
            </div>
            
            <p className="text-gray-300 mb-4">If you move slow, several deadly things happen:</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {["You lose motivation", "You begin doubting", "Life distracts you", "Shiny new ideas tempt", "Someone else launches first", "Your excitement fades"].map((item, i) => (
                <div key={i} className="bg-[#1a2332] p-3 rounded-lg text-center">
                  <span className="text-red-400 text-sm">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="bg-[#1a2332] p-6 rounded-xl border-l-4 border-green-500">
              <p className="text-gray-300 mb-2">But speed keeps the fire alive:</p>
              <p className="text-white">
                Speed → Momentum → Clarity → Confidence → Consistency → <span className="text-green-400 font-bold">Launch</span>
              </p>
            </div>
          </section>

          {/* Part 3 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🧪</span> PART 3: The Fast Iteration Loop
            </h2>
            
            <p className="text-gray-300 text-lg mb-6">Your new best friend:</p>
            
            <div className="space-y-4">
              {[
                { num: "1", title: "Build something small", desc: "Don't build the 'final version.' Build the 'next version.'" },
                { num: "2", title: "Test it quickly", desc: "Click around. Break it. Fix it. Let one user try it." },
                { num: "3", title: "Learn something", desc: "Did it work? Did it break? Was it confusing?" },
                { num: "4", title: "Improve it a little", desc: "Not a full redesign. Just one improvement." },
                { num: "5", title: "Repeat", desc: "Again and again and again." }
              ].map((step) => (
                <div key={step.num} className="flex gap-4 items-start bg-[#1a2332] p-4 rounded-xl border border-gray-800/50">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-400 font-bold">{step.num}</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{step.title}</h4>
                    <p className="text-gray-400 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Image Break */}
          <div className="my-12 rounded-2xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&h=400&fit=crop"
              alt="Simplicity"
              className="w-full h-64 object-cover"
            />
          </div>

          {/* Part 4 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🎨</span> PART 4: "SIMPLE FIRST, FANCY LATER"
            </h2>
            
            <p className="text-gray-300 text-lg mb-6">Beginners fail because they start building like senior engineers.</p>
            
            <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-xl mb-6">
              <h4 className="text-red-400 font-bold mb-3">❌ You don't need (for an MVP):</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-gray-400 text-sm">
                {["Perfect database schema", "Advanced role management", "Global theming", "Analytics", "Microservices", "Real-time events", "Push notifications", "Payment logic", "Automation flows"].map((item, i) => (
                  <span key={i}>• {item}</span>
                ))}
              </div>
            </div>
            
            <div className="bg-green-900/20 border border-green-500/30 p-6 rounded-xl">
              <h4 className="text-green-400 font-bold mb-3">✅ Your first version should be:</h4>
              <div className="flex flex-wrap gap-2">
                {["Simple forms", "Simple lists", "Simple views", "Simple logic", "Simple UI"].map((item, i) => (
                  <span key={i} className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">{item}</span>
                ))}
              </div>
              <p className="text-white font-semibold mt-4">Fancy comes later.</p>
            </div>
          </section>

          {/* Part 5 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">📚</span> PART 5: The LEGO Analogy
            </h2>
            
            <p className="text-gray-300 text-lg mb-6">Think of your app like building with LEGOs.</p>
            
            <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50 mb-6">
              <p className="text-red-400 mb-4">❌ A beginner mistake is trying to build the entire castle at once.</p>
              <p className="text-green-400 mb-4">✅ Vibe coding says:</p>
              <ol className="text-gray-300 space-y-2">
                <li>1. Build the throne room</li>
                <li>2. Test if the doors fit</li>
                <li>3. Add one tower</li>
                <li>4. Strengthen the base</li>
                <li>5. Add decorative flags later</li>
                <li>6. Expand the walls over time</li>
              </ol>
            </div>
            
            <p className="text-white text-xl font-bold text-center">
              Small pieces. Small batches. Small wins.
            </p>
          </section>

          {/* Part 6 & 7 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">⏳</span> PART 6: The Dangerous Side of Overthinking
            </h2>
            
            <p className="text-gray-300 text-lg mb-6">Overthinking is the <span className="text-red-400 font-bold">arch-nemesis</span> of progress.</p>
            
            <div className="bg-[#1a2332] p-6 rounded-xl mb-6">
              <p className="text-gray-400 mb-4">Overthinking turns:</p>
              <ul className="space-y-2 text-gray-300">
                <li>• One screen → <span className="text-red-400">six</span></li>
                <li>• One feature → <span className="text-red-400">a month of planning</span></li>
                <li>• One bug → <span className="text-red-400">a crisis</span></li>
                <li>• One design choice → <span className="text-red-400">an existential meltdown</span></li>
              </ul>
            </div>

            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="text-2xl">🛑</span> PART 7: The 10-Minute Decision Rule
            </h3>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 p-6 rounded-xl">
              <p className="text-white text-lg font-semibold text-center mb-4">
                If a decision takes more than 10 minutes, pick the simplest option and move forward.
              </p>
              <ul className="text-gray-300 space-y-2 text-center">
                <li>• You can always change it later</li>
                <li>• You'll understand better once you build</li>
                <li>• Your first choice is rarely your final choice</li>
              </ul>
            </div>
          </section>

          {/* Part 8 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🔧</span> PART 8: What If You're Not a Developer?
            </h2>
            
            <p className="text-green-400 text-xl font-bold mb-4">Beautiful. Perfect. Excellent.</p>
            
            <p className="text-gray-300 mb-6">Non-developers often make the <span className="text-white font-semibold">best vibe coders</span> because they're not trapped by coding ego, dogma, or obsessing over "future technical debt."</p>
            
            <p className="text-gray-300 mb-4">With tools like Base44, Lovable, Replit, and AI assistants, you can do 80% of development with guidance.</p>
            
            <div className="bg-[#1a2332] p-6 rounded-xl border border-purple-500/30 text-center">
              <p className="text-white font-semibold">
                The vibe coding mindset doesn't care how well you code.
              </p>
              <p className="text-purple-400 mt-2">
                It cares how well you adapt, iterate, and keep moving.
              </p>
            </div>
          </section>

          {/* Part 9 - Golden Rules */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🎯</span> PART 9: The 4 Golden Rules of Vibe Coding
            </h2>
            
            <p className="text-gray-300 mb-6">Frame these. Tattoo them. Burn them into your skull.</p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-amber-900/30 to-yellow-900/30 border border-amber-500/30 p-6 rounded-xl">
                <div className="text-3xl mb-2">1️⃣</div>
                <h4 className="text-amber-400 font-bold mb-2">Ship Ugly. Pretty Comes Later.</h4>
                <p className="text-gray-400 text-sm">A beautiful app nobody uses is worse than an ugly app people love.</p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-500/30 p-6 rounded-xl">
                <div className="text-3xl mb-2">2️⃣</div>
                <h4 className="text-blue-400 font-bold mb-2">One Feature at a Time.</h4>
                <p className="text-gray-400 text-sm">Multi-tasking is not real. It's "doing two things badly."</p>
              </div>
              
              <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border border-green-500/30 p-6 rounded-xl">
                <div className="text-3xl mb-2">3️⃣</div>
                <h4 className="text-green-400 font-bold mb-2">Everything Is Fixable.</h4>
                <p className="text-gray-400 text-sm">Bugs, bad decisions, UI flaws — all fixable. What's not fixable? Something that never launches.</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 p-6 rounded-xl">
                <div className="text-3xl mb-2">4️⃣</div>
                <h4 className="text-purple-400 font-bold mb-2">Think Next Step, Not Forward.</h4>
                <p className="text-gray-400 text-sm">Don't ask "Where will this be in 12 months?" Ask "What's ONE change I can make today?"</p>
              </div>
            </div>
          </section>

          {/* Part 10 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🧨</span> PART 10: The Perfectionist Problem
            </h2>
            
            <p className="text-gray-300 text-lg mb-4">Perfectionism — the <span className="text-red-400 font-bold">silent killer</span> of creativity.</p>
            
            <div className="bg-red-900/20 border border-red-500/30 p-6 rounded-xl mb-6">
              <p className="text-gray-400 mb-3">Perfectionism stops you from:</p>
              <div className="flex flex-wrap gap-2">
                {["Starting", "Finishing", "Releasing", "Asking for feedback", "Showing your work", "Taking risks"].map((item, i) => (
                  <span key={i} className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-sm">{item}</span>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/30 p-6 rounded-xl text-center">
              <p className="text-gray-400 mb-2">There is no right time.</p>
              <p className="text-white text-xl font-bold">There is only right now.</p>
            </div>
          </section>

          {/* Part 11 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🧠</span> PART 11: How Pros Think Differently
            </h2>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 p-6 rounded-xl mb-6 text-center">
              <p className="text-white text-lg font-semibold">
                Pros simplify everything. Beginners complicate everything.
              </p>
            </div>
            
            <div className="space-y-4">
              {[
                { beginner: "I need to build the perfect solution before I can launch.", pro: "What's the smallest solution that lets me test quickly?" },
                { beginner: "I need to think through every edge case.", pro: "I'll fix edge cases when they show up." },
                { beginner: "I need a beautiful UI.", pro: "The UI just needs to make sense." },
                { beginner: "What if this breaks?", pro: "It's software… everything breaks. Fix it." }
              ].map((item, i) => (
                <div key={i} className="grid md:grid-cols-2 gap-4">
                  <div className="bg-red-900/10 border border-red-500/20 p-4 rounded-lg">
                    <p className="text-red-400 text-xs font-bold mb-1">Beginner thinking:</p>
                    <p className="text-gray-400 text-sm">"{item.beginner}"</p>
                  </div>
                  <div className="bg-green-900/10 border border-green-500/20 p-4 rounded-lg">
                    <p className="text-green-400 text-xs font-bold mb-1">Pro thinking:</p>
                    <p className="text-gray-300 text-sm">"{item.pro}"</p>
                  </div>
                </div>
              ))}
            </div>
            
            <p className="text-white text-center mt-6 font-semibold">
              You become a pro the moment you adopt the pro mindset.
            </p>
          </section>

          {/* Part 12 & 13 */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🧱</span> PART 12: The "Brick-by-Brick" System
            </h2>
            
            <div className="bg-[#1a2332] p-6 rounded-xl border border-gray-800/50 mb-6">
              <p className="text-white text-xl font-bold text-center mb-4">Every day, place ONE brick.</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {["One screen", "One feature", "One API", "One test", "One fix", "One improvement", "One decision", "One step"].map((item, i) => (
                  <div key={i} className="bg-purple-500/10 text-purple-300 p-2 rounded text-center text-sm">{item}</div>
                ))}
              </div>
              <p className="text-gray-400 text-center mt-4">One brick a day = 365 bricks a year. That's how mansions get built.</p>
            </div>

            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="text-2xl">🧩</span> PART 13: Small Wins — The Fuel of Builders
            </h3>
            
            <p className="text-gray-300 mb-4">What keeps builders building? <span className="text-green-400 font-bold">Small wins.</span></p>
            
            <div className="flex flex-wrap gap-2">
              {["Fixing a bug", "Making a component work", "Getting a form to submit", "First user sign up", "Deploying a page", "App loads on your phone"].map((item, i) => (
                <span key={i} className="bg-green-500/20 text-green-300 px-3 py-2 rounded-lg text-sm">{item}</span>
              ))}
            </div>
          </section>

          {/* Part 14 - Philosophy */}
          <section className="mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-3xl">🎡</span> PART 14: Your New Productivity Philosophy
            </h2>
            
            <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-purple-500/30 p-8 rounded-2xl text-center mb-6">
              <p className="text-white text-2xl font-bold leading-relaxed">
                "Done is better than perfect.<br />
                Small is better than big.<br />
                Now is better than later."
              </p>
            </div>
            
            <p className="text-gray-300 text-lg text-center">
              <span className="text-white font-semibold">Momentum</span> is more important than talent, experience, strategy, or intelligence.
              <br />Because momentum keeps you moving.
            </p>
          </section>

          {/* Conclusion */}
          <section className="mb-12">
            <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-500/30 p-8 rounded-2xl">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6 text-center">
                🎉 You Are Now Officially Upgraded
              </h2>
              
              <p className="text-gray-300 text-lg text-center mb-6">
                You now understand the Vibe Coding Mindset:
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {["Speed matters", "Perfection is death", "Tiny loops win", "Simple first", "Quick decisions", "Iteration is life", "Momentum is king", "Ship fast"].map((item, i) => (
                  <div key={i} className="bg-green-500/20 text-green-300 p-2 rounded text-center text-sm">{item}</div>
                ))}
              </div>
              
              <div className="text-center space-y-2">
                <p className="text-white font-semibold">You are no longer just someone with an idea.</p>
                <p className="text-purple-400 font-bold text-xl">You're a builder. A vibe coder. A person who ships.</p>
              </div>
            </div>
          </section>

          {/* Next Day Teaser */}
          <section className="mb-12">
            <div className="bg-[#1a2332] p-8 rounded-2xl border border-gray-800/50 text-center">
              <p className="text-gray-400 mb-2">This is Day 2. We have 28 days to go.</p>
              <p className="text-white text-xl font-bold mb-4">
                Tomorrow: Pick your platform + tech stack and we explain exactly why.
              </p>
              <Link to={createPageUrl('Resources')}>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                  Continue the Journey
                </Button>
              </Link>
            </div>
          </section>

          {/* Share */}
          <div className="flex items-center justify-between border-t border-gray-800 pt-8">
            <div className="flex items-center gap-4">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6929fb00a7a87c74088419c3/1939ee83c_Gemini_Generated_Image_7at8du7at8du7at8.png"
                alt="Will Kode"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="text-white font-semibold">Will Kode</p>
                <p className="text-gray-500 text-sm">30+ years building apps</p>
              </div>
            </div>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}