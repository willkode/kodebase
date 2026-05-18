import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Bot, Server, Sparkles } from 'lucide-react';

const TABS = [
  { to: '/resources/api-prompts', label: 'API Prompts', icon: BookOpen },
  { to: '/resources/agent-kits', label: 'Agent Kits', icon: Bot },
  { to: '/resources/mcp-servers', label: 'MCP Servers', icon: Server },
  { to: '/resources/recommender', label: 'AI Recommender', icon: Sparkles },
];

export default function ResourcesNav() {
  return (
    <div className="border-b border-gray-800 mb-8">
      <div className="flex flex-wrap gap-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end
              className={({ isActive }) =>
                `inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  isActive
                    ? 'border-red-500 text-white'
                    : 'border-transparent text-gray-400 hover:text-white hover:border-gray-700'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}