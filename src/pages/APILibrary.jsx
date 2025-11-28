import React from 'react';
import { Button } from "@/components/ui/button";
import { Library, Zap, ArrowRight, Search, Copy, Filter, Star } from "lucide-react";

const categories = [
  { name: 'Authentication', count: 45 },
  { name: 'Payments', count: 32 },
  { name: 'Social Media', count: 58 },
  { name: 'AI/ML', count: 67 },
  { name: 'Database', count: 41 },
  { name: 'Email', count: 28 },
  { name: 'Analytics', count: 35 },
  { name: 'Storage', count: 24 },
];

const featuredPrompts = [
  { title: 'Stripe Payment Integration', category: 'Payments', uses: '2.4k' },
  { title: 'OpenAI Chat Completion', category: 'AI/ML', uses: '3.8k' },
  { title: 'Firebase Auth Setup', category: 'Authentication', uses: '1.9k' },
  { title: 'Supabase CRUD Operations', category: 'Database', uses: '1.5k' },
];

export default function APILibrary() {
  return (
    <div className="bg-[#0a0e17] min-h-screen">
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-500/15 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 text-sm text-red-300 mb-6">
              <Library className="w-4 h-4" />
              Pro Tool
            </div>

            <div className="text-6xl mb-6">📚</div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
              API <span className="bg-gradient-to-r from-red-400 to-rose-400 bg-clip-text text-transparent">Library</span>
            </h1>
            <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
              500+ ready-to-use API prompts for any integration. Copy, paste, and ship faster.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
                <Zap className="w-5 h-5 mr-2" />
                Browse Library
              </Button>
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800/50 px-8 py-6 text-lg">
                Request an API
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                type="text"
                placeholder="Search 500+ API prompts..."
                className="w-full bg-[#1a2332] border border-gray-700 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-[#0f1923]">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Categories</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat, index) => (
              <button 
                key={index}
                className="bg-[#1a2332] border border-gray-800 rounded-lg px-4 py-2 text-gray-300 hover:border-red-500/50 hover:text-white transition-all"
              >
                {cat.name} <span className="text-gray-500 ml-1">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Prompts */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Prompts</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {featuredPrompts.map((prompt, index) => (
              <div key={index} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">{prompt.title}</h3>
                  <button className="text-gray-500 hover:text-white">
                    <Copy className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded">{prompt.category}</span>
                  <span className="text-gray-500 flex items-center gap-1">
                    <Star className="w-4 h-4" /> {prompt.uses} uses
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 to-rose-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Access 500+ API Prompts</h2>
          <p className="text-gray-400 text-lg mb-8">Get full access with a Pro membership</p>
          <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
            Start Pro - $5/mo
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}