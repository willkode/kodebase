import React, { useState, useMemo } from 'react';
import { Search, BookOpen, Copy, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const CATEGORIES = ['All', 'App Building', 'Debugging', 'Security', 'Prompting', 'Workflow', 'Agents'];

const PROMPTS = [
  {
    id: 1,
    title: 'Base44 App Scaffold',
    category: 'App Building',
    description: 'Generate a complete Base44 app structure with entities, pages, and routing in one prompt.',
    prompt: `Build me a Base44 app called [APP NAME]. It should have the following:\n\nEntities:\n- [Entity 1] with fields: [fields]\n- [Entity 2] with fields: [fields]\n\nPages:\n- Dashboard: show summary stats\n- [Entity 1] List: filterable table with CRUD\n- [Entity 2] List: filterable table with CRUD\n\nUse a dark theme with sidebar navigation. Make it mobile-responsive. Add proper RLS so only admin users can manage data.`,
    tags: ['base44', 'scaffold', 'starter'],
  },
  {
    id: 2,
    title: 'Bug Fixer Prompt',
    category: 'Debugging',
    description: 'Paste your error and get a structured debugging response with root cause and fix.',
    prompt: `I have a bug in my Base44 app. Here's the error:\n\n[PASTE ERROR HERE]\n\nHere's the relevant code:\n\n[PASTE CODE HERE]\n\nPlease:\n1. Identify the root cause\n2. Explain why it's happening\n3. Give me the exact fix (code)\n4. Suggest how to prevent this in the future`,
    tags: ['debugging', 'errors', 'fix'],
  },
  {
    id: 3,
    title: 'Security Audit Prompt',
    category: 'Security',
    description: 'Run a comprehensive security review on your entity schema and RLS rules.',
    prompt: `Review the following entity schema and RLS configuration for security vulnerabilities:\n\n[PASTE ENTITY JSON HERE]\n\nCheck for:\n1. Missing RLS rules (any entity readable/writable by all users)\n2. Privilege escalation paths (can a user modify their own role?)\n3. Cross-tenant data leaks\n4. Sensitive fields exposed without protection\n5. Missing required fields that could allow junk data\n\nFor each issue found, provide:\n- Severity (Critical/High/Medium/Low)\n- Description\n- Recommended fix with corrected JSON`,
    tags: ['security', 'rls', 'audit'],
  },
  {
    id: 4,
    title: 'Prompt Optimizer',
    category: 'Prompting',
    description: 'Take any rough prompt and transform it into a structured, high-quality instruction.',
    prompt: `Take the following rough prompt and improve it:\n\n[PASTE YOUR PROMPT HERE]\n\nImprove it by:\n1. Adding clear structure and formatting\n2. Being specific about expected output format\n3. Adding constraints and guardrails\n4. Including examples if helpful\n5. Removing ambiguity\n\nReturn the improved prompt in a copy-paste ready format.`,
    tags: ['meta', 'optimization', 'quality'],
  },
  {
    id: 5,
    title: 'Workflow Automation Builder',
    category: 'Workflow',
    description: 'Design a complete automation workflow with triggers, steps, and error handling.',
    prompt: `Design an automation workflow for the following use case:\n\n[DESCRIBE YOUR USE CASE]\n\nInclude:\n1. Trigger (what starts the workflow)\n2. Step-by-step actions\n3. Data transformations needed\n4. Error handling for each step\n5. Notification/alert configuration\n6. Retry policy\n\nFormat as a numbered workflow with clear inputs and outputs for each step.`,
    tags: ['automation', 'workflow', 'backend'],
  },
  {
    id: 6,
    title: 'AI Agent System Prompt',
    category: 'Agents',
    description: 'Create a well-structured system prompt for a Base44 AI agent with tools and guardrails.',
    prompt: `Create a system prompt for an AI agent with the following specifications:\n\nAgent Name: [NAME]\nPurpose: [WHAT IT DOES]\nEntities it can access: [LIST ENTITIES]\nAllowed operations: [create/read/update/delete]\n\nThe system prompt should include:\n1. Clear role definition\n2. Behavioral guidelines\n3. Response format instructions\n4. Safety guardrails (what NOT to do)\n5. Example interactions\n6. Error handling instructions`,
    tags: ['agents', 'system-prompt', 'ai'],
  },
];

export default function PromptLibrary() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  const filtered = useMemo(() => {
    return PROMPTS.filter(p => {
      const matchCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.includes(search.toLowerCase()));
      return matchCategory && matchSearch;
    });
  }, [search, activeCategory]);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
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

      {/* Search & Filters */}
      <div className="container mx-auto px-6 mb-8">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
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
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                  activeCategory === cat
                    ? 'bg-red-600 text-white border-red-600'
                    : 'bg-[#1a2332] text-gray-400 border-gray-700 hover:text-white hover:border-gray-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3">{filtered.length} prompt{filtered.length !== 1 ? 's' : ''} found</p>
      </div>

      {/* Prompt Cards */}
      <div className="container mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map(p => (
            <div key={p.id} className="bg-[#1a2332] border border-gray-800 rounded-xl overflow-hidden hover:border-red-500/40 transition-colors">
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-xs font-medium text-red-400 bg-red-500/10 px-2 py-1 rounded">{p.category}</span>
                    <h3 className="text-lg font-bold text-white mt-2">{p.title}</h3>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleCopy(p.id, p.prompt)}
                    className="text-gray-400 hover:text-white shrink-0"
                  >
                    {copiedId === p.id ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
                <p className="text-sm text-gray-400 mb-4">{p.description}</p>
                <pre className="bg-[#0a0e17] border border-gray-800 rounded-lg p-4 text-xs text-gray-300 whitespace-pre-wrap max-h-48 overflow-y-auto font-mono leading-relaxed">
                  {p.prompt}
                </pre>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tags.map(tag => (
                    <span key={tag} className="text-[10px] text-gray-500 bg-gray-800 px-2 py-0.5 rounded">#{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>No prompts match your search</p>
          </div>
        )}
      </div>
    </div>
  );
}