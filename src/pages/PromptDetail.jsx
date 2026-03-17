import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Copy, Check, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import { PROMPTS } from '@/lib/promptData';

export default function PromptDetail() {
  const { slug } = useParams();
  const prompt = PROMPTS.find(p => p.slug === slug);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!prompt) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Prompt not found</h1>
          <Link to="/PromptLibrary">
            <Button className="bg-red-600 hover:bg-red-700 text-white">Back to Library</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <SEO title={`${prompt.title} — Prompt Library`} description={prompt.description} />

      <div className="container mx-auto px-6 pt-8 pb-20 max-w-4xl">
        <Link to="/PromptLibrary" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Prompt Library
        </Link>

        {/* Featured Image */}
        {prompt.featured_image && (
          <div className="rounded-2xl overflow-hidden border border-gray-800 mb-8">
            <img src={prompt.featured_image} alt={prompt.title} className="w-full object-cover" />
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-medium text-red-400 bg-red-500/10 px-2.5 py-1 rounded">{prompt.category}</span>
            {prompt.featured && (
              <span className="text-xs font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 px-2.5 py-1 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3" /> Featured
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{prompt.title}</h1>
          <p className="text-gray-400 text-lg leading-relaxed">{prompt.description}</p>
        </div>

        {/* Instructions */}
        {prompt.instructions && (
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6 mb-8">
            <h2 className="text-sm font-bold text-blue-300 uppercase tracking-wider mb-3">Instructions</h2>
            <p className="text-blue-200 text-sm leading-relaxed">{prompt.instructions}</p>
          </div>
        )}

        {/* Prompt Content */}
        <div className="bg-[#1a2332] border border-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800">
            <span className="text-xs text-gray-400 font-medium">Prompt</span>
            <Button size="sm" variant="ghost" onClick={handleCopy} className="text-gray-400 hover:text-white gap-2">
              {copied ? <><Check className="w-4 h-4 text-green-400" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy Prompt</>}
            </Button>
          </div>
          <pre className="p-6 text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed max-h-[70vh] overflow-y-auto">
            {prompt.prompt}
          </pre>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {prompt.tags.map(tag => (
            <span key={tag} className="text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full">#{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}