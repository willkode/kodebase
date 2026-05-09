import React, { useState } from 'react';
import {
  Copy,
  Check,
  Bug,
  Search,
  Smartphone,
  Database,
  Server,
  Workflow,
  Rocket,
  Briefcase,
  BarChart3,
  AlertTriangle,
  BookOpen,
  Sparkles,
} from 'lucide-react';

const ICONS = {
  Bug,
  Search,
  Smartphone,
  Database,
  Server,
  Workflow,
  Rocket,
  Briefcase,
  BarChart3,
  AlertTriangle,
  BookOpen,
  Sparkles,
};

export default function AgentSkillCard({ skill }) {
  const [copied, setCopied] = useState(false);
  const Icon = ICONS[skill.icon] || Sparkles;

  const handleCopy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(skill.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard failures
    }
  };

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden hover:border-red-500/30 transition-colors flex flex-col">
      {/* Feature image banner */}
      <div className={`relative h-40 bg-gradient-to-br ${skill.gradient} overflow-hidden`}>
        {skill.image ? (
          <img
            src={skill.image}
            alt={skill.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
            aria-hidden="true"
          />
        )}
        {/* Dark fade at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" aria-hidden="true" />
        {/* Icon badge */}
        <div className="absolute top-3 left-3 w-10 h-10 rounded-lg bg-black/70 backdrop-blur-sm border border-white/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-white" strokeWidth={2} />
        </div>
        {/* Copy prompt button */}
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Prompt copied' : 'Copy full skill prompt'}
          title={copied ? 'Copied!' : 'Copy full skill prompt'}
          className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-black/60 hover:bg-black/80 border border-white/20 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy Prompt
            </>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-2 flex-wrap mb-2">
          <h3 className="text-white font-semibold text-lg leading-tight">{skill.title}</h3>
          <code className="text-[11px] font-mono bg-[#0d1117] border border-gray-800 text-gray-400 px-2 py-0.5 rounded">
            {skill.name}
          </code>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">{skill.description}</p>
      </div>
    </div>
  );
}