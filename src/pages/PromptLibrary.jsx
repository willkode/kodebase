import React, { useState, useMemo, useRef } from 'react';
import { BookOpen } from 'lucide-react';
import SEO from '@/components/SEO';
import { PROMPTS } from '@/lib/promptData';
import { trackEvent } from '@/components/GoogleAnalytics';
import PromptEmailGateModal from '@/components/prompt/PromptEmailGateModal';

import PLHero from '@/components/prompt-library-redesign/PLHero';
import PLValueProp from '@/components/prompt-library-redesign/PLValueProp';
import PLFeatured from '@/components/prompt-library-redesign/PLFeatured';
import PLFilters from '@/components/prompt-library-redesign/PLFilters';
import PLPromptCard from '@/components/prompt-library-redesign/PLPromptCard';
import PLPackagesCTA from '@/components/prompt-library-redesign/PLPackagesCTA';

const CATEGORIES = ['All', 'App Building', 'UI', 'Debugging', 'Security', 'Prompting', 'Workflow', 'Agents'];

export default function PromptLibrary() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortMode, setSortMode] = useState('recent'); // 'recent' | 'featured'
  const [copiedId, setCopiedId] = useState(null);
  const [gatePrompt, setGatePrompt] = useState(null);
  const browseRef = useRef(null);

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

  const scrollToBrowse = () => {
    browseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <SEO
        pageName="PromptLibrary"
        title="Prompt Library — Expert Prompts by Will Kode"
        description="A curated collection of expert prompts for building, debugging, securing, and automating your apps. Free to use."
      />

      <PLHero totalPrompts={PROMPTS.length} onBrowse={scrollToBrowse} />

      <PLValueProp />

      <PLFeatured
        hero={heroFeatured}
        side={sideFeatured}
        copiedId={copiedId}
        onCopy={handleCopy}
      />

      {/* Browse all */}
      <section ref={browseRef} className="border-b border-gray-800/50">
        <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
          <div className="mb-10">
            <div className="text-xs font-semibold text-red-400 tracking-widest uppercase mb-3">
              The full library
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight mb-3">
              Browse all prompts
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed">
              Filter by category, search by keyword, or sort by what's new. Every prompt is battle-tested and ready to copy.
            </p>
          </div>

          <PLFilters
            search={search}
            setSearch={setSearch}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            sortMode={sortMode}
            setSortMode={setSortMode}
            categories={CATEGORIES}
            resultsCount={regular.length}
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {regular.map(p => (
              <PLPromptCard
                key={p.id}
                prompt={p}
                isNewest={p.id === newestRegularId}
                copiedId={copiedId}
                onCopy={handleCopy}
              />
            ))}
          </div>

          {regular.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No prompts match your search</p>
            </div>
          )}
        </div>
      </section>

      <PLPackagesCTA />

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