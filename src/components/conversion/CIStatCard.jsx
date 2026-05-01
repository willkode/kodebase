import React from 'react';

// Matches existing admin card style (bg #161b22, border gray-800, red accent).
export default function CIStatCard({ icon: Icon, label, value, sub }) {
  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 bg-red-500/20 rounded-lg flex items-center justify-center">
          {Icon ? <Icon className="w-4 h-4 text-red-400" /> : null}
        </div>
        <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">{label}</span>
      </div>
      <div className="text-2xl font-bold text-white tabular-nums">{value}</div>
      {sub ? <div className="text-xs text-gray-500 mt-1">{sub}</div> : null}
    </div>
  );
}