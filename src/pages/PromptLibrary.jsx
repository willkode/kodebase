import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, Copy, Check, Sparkles, Star, ChevronRight, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import { PROMPTS } from '@/lib/promptData';
import { trackEvent } from '@/components/GoogleAnalytics';
import PromptEmailGateModal from '@/components/prompt/PromptEmailGateModal';

const CATEGORIES = ['All', 'App Building', 'UI', 'Debugging', 'Security', 'Prompting', 'Workflow', 'Agents'];

export default function PromptLibrary() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortMode, setSortMode] = useState('recent'); // 'recent' | 'featured'
  const [copiedId, setCopiedId] = useState(null);
  const [gatePrompt, setGatePrompt] = useState(null);

  // GA4: prompt_library_view on mount
  React.useEffect(() => {
    try {
      trackEvent('prompt_library_view', { total_prompts: PROMPTS.length });
    } catch (_e) { /* non-blocking */ }
  }, []);

  // GA4: search event
  React.useEffect(() => {
    const q = search.trim();
    if (q.length < 3) return;
    const t = setTimeout(() => {
      try {
        trackEvent('search', { search_term: q, search_scope: 'prompt_library' });
      } catch (_e) { /* non-blocking */ }
    }, 800);
    return () => clearTimeout(t);
  }, [search]);

  // Featured hero/side cards — always show all featured, never filtered
  const allFeatured = PROMPTS.filter(p => p.featured);
  const heroFeatured = allFeatured[0] || null;
  const sideFeatured = allFeatured.slice(1, 4);
  const overflowFeatured = allFeatured.slice(4);

  // Regular grid — search + category + sort applied here only
  const regular = useMemo(() => {
    const base = [
      ...overflowFeatured,
      ...PROMPTS.filter(p => !p.featured),
    ];
    const q = search.trim().toLowerCase();
    const filtered = base.filter(p => {
      const matchCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchSearch = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some(t => t.includes(q));
      return matchCategory && matchSearch;
    });
    if (sortMode === 'featured') {
      return filtered.sort((a, b) => (b.featured === true) - (a.featured === true) || b.id - a.id);
    }
    return filtered.sort((a, b) => b.id - a.id);
  }, [search, activeCategory, sortMode, overflowFeatured]);

  const newestRegularId = regular.length > 0 ? regular.filter(p => !p.featured)[0]?.id : null;

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const performCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const isSubscribed = () => {
    try {
      return localStorage.getItem('kb_prompt_gate_subscribed') === '1';
    } catch (_e) {
      return false;
    }
  };

  const handleCopy = (e, prompt) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSubscribed()) {
      performCopy(prompt.id, prompt.prompt);
    } else {
      setGatePrompt(prompt);
    }
  };

  const handleSubscribed = () => {
    if (gatePrompt) {
      performCopy(gatePrompt.id, gatePrompt.prompt);
    }
    setGatePrompt(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <SEO pageName="PromptLibrary" title="Prompt Library — Expert Prompts by Will Kode" description="A curated collection of expert prompts for building, debugging, securing, and automating your apps. Free to use." />

      {/* Hero */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-rose-500/10 rounded-full blur-[150px]" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-300">Expert Prompts</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Prompt Library</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A curated collection of battle-tested prompts by Will Kode. Copy, customize, and use them to build better apps faster.
          </p>
        </div>
      </section>

      {/* Featured Prompts — hero + 3 side */}
      {heroFeatured && (
        <div className="container mx-auto px-6 mb-10">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Hero featured */}
            <Link
              to={`/prompts/${heroFeatured.slug}`}
              className="block bg-gradient-to-br from-yellow-500/5 to-red-500/5 border border-yellow-500/30 rounded-2xl overflow-hidden hover:border-yellow-500/50 transition-colors group flex flex-col"
            >
              {heroFeatured.featured_image && (
                <div className="relative h-56 sm:h-72 overflow-hidden">
                  <img src={heroFeatured.featured_image} alt={heroFeatured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-3 left-3 text-xs font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
                    <Star className="w-3 h-3" /> Featured
                  </span>
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    {!heroFeatured.featured_image && (
                      <span className="text-xs font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3" /> Featured
                      </span>
                    )}
                    <span className="text-xs font-medium text-red-400 bg-red-500/10 px-2 py-1 rounded">{heroFeatured.category}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => handleCopy(e, heroFeatured)}
                    className="text-gray-400 hover:text-white shrink-0"
                  >
                    {copiedId === heroFeatured.id ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-yellow-300 transition-colors mb-2">{heroFeatured.title}</h3>
                <p className="text-gray-300 mb-4 line-clamp-3">{heroFeatured.description}</p>
                {heroFeatured.published && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                    <Calendar className="w-3 h-3" />
                    {formatDate(heroFeatured.published)}
                  </div>
                )}
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {heroFeatured.tags.slice(0, 4).map(tag => (
                      <span key={tag} className="text-[10px] text-gray-500 bg-gray-800 px-2 py-0.5 rounded">#{tag}</span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-400 group-hover:text-white flex items-center gap-1 transition-colors">
                    View <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Side featured (up to 3) */}
            {sideFeatured.length > 0 && (
              <div className="grid grid-cols-1 gap-4">
                {sideFeatured.map(p => (
                  <Link
                    key={p.id}
                    to={`/prompts/${p.slug}`}
                    className="bg-[#1a2332] border border-yellow-500/20 rounded-xl overflow-hidden hover:border-yellow-500/40 transition-colors group flex items-stretch"
                  >
                    {p.featured_image && (
                      <div className="w-32 sm:w-40 shrink-0 overflow-hidden">
                        <img src={p.featured_image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                    )}
                    <div className="flex-1 p-4 flex flex-col justify-center min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-[10px] font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Star className="w-2.5 h-2.5" /> Featured
                        </span>
                        <span className="text-[10px] font-medium text-red-400 bg-red-500/10 px-2 py-0.5 rounded">{p.category}</span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-yellow-300 transition-colors leading-snug line-clamp-2">{p.title}</h4>
                      {p.published && (
                        <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-2">
                          <Calendar className="w-3 h-3" />
                          {formatDate(p.published)}
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="container mx-auto px-6 mb-8">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search prompts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#1a2332] border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
            />
          </div>
          <select
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
            className="bg-[#1a2332] border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 sm:w-44"
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
            ))}
          </select>
          <div className="inline-flex bg-[#1a2332] border border-gray-700 rounded-lg p-1">
            <button
              onClick={() => setSortMode('featured')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                sortMode === 'featured'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Featured
            </button>
            <button
              onClick={() => setSortMode('recent')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                sortMode === 'recent'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Recent
            </button>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3">{regular.length} prompt{regular.length !== 1 ? 's' : ''} found</p>
      </div>

      {/* Regular Prompt Cards */}
      <div className="container mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regular.map(p => {
            const isNewest = p.id === newestRegularId;
            return (
              <Link
                key={p.id}
                to={`/prompts/${p.slug}`}
                className={`bg-[#1a2332] rounded-xl overflow-hidden transition-colors group block border ${
                  isNewest
                    ? 'border-green-500/60 hover:border-green-400'
                    : p.featured
                      ? 'border-yellow-500/30 hover:border-yellow-500/60'
                      : 'border-gray-800 hover:border-red-500/40'
                }`}
              >
                {p.featured_image && (
                  <div className="h-40 overflow-hidden relative">
                    <img src={p.featured_image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    {isNewest && (
                      <span className="absolute top-3 left-3 text-[10px] font-bold uppercase bg-green-500 text-white px-2.5 py-1 rounded-full tracking-wider">New</span>
                    )}
                    {p.featured && !isNewest && (
                      <span className="absolute top-3 left-3 text-[10px] font-bold uppercase bg-yellow-500 text-gray-900 px-2.5 py-1 rounded-full tracking-wider flex items-center gap-1">
                        <Star className="w-2.5 h-2.5" /> Featured
                      </span>
                    )}
                  </div>
                )}
                {(isNewest || p.featured) && !p.featured_image && (
                  <div className="px-6 pt-4 flex gap-2">
                    {isNewest && (
                      <span className="text-[10px] font-bold uppercase bg-green-500 text-white px-2.5 py-1 rounded-full tracking-wider">New</span>
                    )}
                    {p.featured && !isNewest && (
                      <span className="text-[10px] font-bold uppercase bg-yellow-500 text-gray-900 px-2.5 py-1 rounded-full tracking-wider flex items-center gap-1">
                        <Star className="w-2.5 h-2.5" /> Featured
                      </span>
                    )}
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className="text-xs font-medium text-red-400 bg-red-500/10 px-2 py-1 rounded">{p.category}</span>
                      <h3 className="text-lg font-bold text-white mt-2 group-hover:text-red-400 transition-colors">{p.title}</h3>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => handleCopy(e, p)}
                      className="text-gray-400 hover:text-white shrink-0"
                    >
                      {copiedId === p.id ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                  <p className="text-sm text-gray-400 mb-3">{p.description}</p>
                  {p.published && (
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                      <Calendar className="w-3 h-3" />
                      {formatDate(p.published)}
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {p.tags.slice(0, 4).map(tag => (
                        <span key={tag} className="text-[10px] text-gray-500 bg-gray-800 px-2 py-0.5 rounded">#{tag}</span>
                      ))}
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-red-400 transition-colors" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {regular.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>No prompts match your search</p>
          </div>
        )}

        {/* Related: Prompt Packages */}
        <div className="mt-16 max-w-4xl mx-auto bg-[#1a2332] border border-gray-800 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-white mb-2">Want pro-grade prompt systems?</h3>
          <p className="text-gray-400 text-sm mb-5 max-w-xl mx-auto">
            The Prompt Library is free. For complete, production-grade prompt engines built for shipping marketing systems, check out the Kode Marketing Engine packages.
          </p>
          <Link to="/services/prompt-packages">
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              Browse Prompt Packages <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </div>

      <PromptEmailGateModal
        open={!!gatePrompt}
        onClose={() => setGatePrompt(null)}
        onSubscribed={handleSubscribed}
        promptSlug={gatePrompt?.slug}
        promptTitle={gatePrompt?.title}
      />
    </div>
  );
}