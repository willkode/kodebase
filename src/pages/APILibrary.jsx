import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Library, Zap, ArrowRight, Search, Copy, Star, Check } from "lucide-react";

export default function APILibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  const { data: prompts = [], isLoading } = useQuery({
    queryKey: ['apiPrompts'],
    queryFn: () => base44.entities.APIPrompt.list(),
  });

  const categories = useMemo(() => {
    const counts = prompts.reduce((acc, prompt) => {
      const cat = prompt.category || 'Uncategorized';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});
    return [
      { name: 'All', count: prompts.length },
      ...Object.entries(counts).map(([name, count]) => ({ name, count }))
    ];
  }, [prompts]);

  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      const matchesCategory = activeCategory === 'All' || prompt.category === activeCategory;
      const matchesSearch = prompt.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           prompt.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [prompts, activeCategory, searchQuery]);

  const featuredPrompts = useMemo(() => {
    return prompts.filter(p => p.is_featured).slice(0, 4);
  }, [prompts]);

  const handleCopy = (prompt) => {
    navigator.clipboard.writeText(prompt.prompts || '');
    setCopiedId(prompt.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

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
              {prompts.length}+ ready-to-use API prompts for any integration. Copy, paste, and ship faster.
            </p>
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
                placeholder={`Search ${prompts.length}+ API prompts...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
                onClick={() => setActiveCategory(cat.name)}
                className={`border rounded-lg px-4 py-2 transition-all ${
                  activeCategory === cat.name
                    ? 'bg-red-600 border-red-600 text-white'
                    : 'bg-[#1a2332] border-gray-800 text-gray-300 hover:border-red-500/50 hover:text-white'
                }`}
              >
                {cat.name} <span className="text-gray-400 ml-1">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Prompts */}
      {featuredPrompts.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Prompts</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {featuredPrompts.map((prompt) => (
                <div key={prompt.id} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-white">{prompt.title}</h3>
                    <button 
                      onClick={() => handleCopy(prompt)}
                      className="text-gray-500 hover:text-white transition-colors"
                    >
                      {copiedId === prompt.id ? (
                        <Check className="w-5 h-5 text-green-400" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <p className="text-gray-400 text-sm mb-3">{prompt.description}</p>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded">{prompt.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Prompts */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            {activeCategory === 'All' ? 'All Prompts' : `${activeCategory} Prompts`}
          </h2>
          
          {isLoading ? (
            <div className="text-center text-gray-400">Loading prompts...</div>
          ) : filteredPrompts.length === 0 ? (
            <div className="text-center text-gray-400">No prompts found</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {filteredPrompts.map((prompt) => (
                <div key={prompt.id} className="bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-white line-clamp-2">{prompt.title}</h3>
                    <button 
                      onClick={() => handleCopy(prompt)}
                      className="text-gray-500 hover:text-white transition-colors flex-shrink-0 ml-2"
                    >
                      {copiedId === prompt.id ? (
                        <Check className="w-5 h-5 text-green-400" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">{prompt.description}</p>
                  <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs">{prompt.category}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-red-900/20 to-rose-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Access {prompts.length}+ API Prompts</h2>
          <p className="text-gray-400 text-lg mb-8">Get full access with a Pro membership</p>
          <a href="https://pro.kodebase.us/Pricing" target="_blank" rel="noopener noreferrer">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg font-semibold">
              Upgrade to Pro - $10/mo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}