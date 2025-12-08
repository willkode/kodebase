import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { 
  CheckCircle2, 
  Sparkles, 
  Map, 
  BarChart3, 
  Palette, 
  Code2, 
  BookOpen 
} from "lucide-react";

const tools = [
  { 
    name: 'Tasks', 
    description: 'Manage your projects and tasks',
    icon: CheckCircle2,
    page: 'Tasks',
    color: 'from-blue-500 to-cyan-500'
  },
  { 
    name: 'Prompt Engine', 
    description: 'AI-powered prompt generator',
    icon: Sparkles,
    page: 'PromptEngine',
    color: 'from-purple-500 to-pink-500'
  },
  { 
    name: 'MVP Mapper', 
    description: 'Transform ideas into projects',
    icon: Map,
    page: 'MVPMapper',
    color: 'from-green-500 to-emerald-500'
  },
  { 
    name: 'Prompt Analyzer', 
    description: 'Analyze and score your prompts',
    icon: BarChart3,
    page: 'PromptAnalyzer',
    color: 'from-orange-500 to-red-500'
  },
  { 
    name: 'UI Generator', 
    description: 'Generate beautiful UI templates',
    icon: Palette,
    page: 'UIGenerator',
    color: 'from-pink-500 to-rose-500'
  },
  { 
    name: 'API Library', 
    description: '500+ ready-to-use API prompts',
    icon: Code2,
    page: 'APILibrary',
    color: 'from-indigo-500 to-blue-500'
  },
  { 
    name: 'Resources', 
    description: 'Documentation and guides',
    icon: BookOpen,
    page: 'Resources',
    color: 'from-amber-500 to-yellow-500'
  },
];

export default function QuickTools() {
  return (
    <section className="bg-[#0a0e17] py-16 lg:py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-red-400 text-sm font-medium mb-3">
            <span className="w-8 h-[2px] bg-red-400"></span>
            QUICK ACCESS
            <span className="w-8 h-[2px] bg-red-400"></span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Pro Tools at Your Fingertips
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {tools.map((tool, index) => (
            <Link
              key={index}
              to={createPageUrl(tool.page)}
              className="group bg-[#1a2332] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all hover:scale-105 flex flex-col items-center text-center"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <tool.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="font-semibold text-white mb-2 group-hover:text-red-400 transition-colors">
                {tool.name}
              </h4>
              <p className="text-gray-500 text-xs leading-relaxed">{tool.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}