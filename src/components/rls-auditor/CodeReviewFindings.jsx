import React, { useState } from 'react';
import { Github, AlertTriangle, CheckCircle2, ChevronDown, ChevronRight, FileCode } from 'lucide-react';

const SEVERITY_ORDER = { Critical: 0, High: 1, Medium: 2, Low: 3 };
const SEVERITY_STYLES = {
  Critical: 'bg-red-500/15 border-red-500/40 text-red-300',
  High: 'bg-orange-500/15 border-orange-500/40 text-orange-300',
  Medium: 'bg-yellow-500/15 border-yellow-500/40 text-yellow-300',
  Low: 'bg-blue-500/15 border-blue-500/40 text-blue-300',
};
const AREA_STYLES = {
  Security: 'bg-red-500/20 text-red-300 border-red-500/30',
  'Code Quality': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Product Fit': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
};

function FindingCard({ finding }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={`border rounded-lg overflow-hidden ${SEVERITY_STYLES[finding.severity] || SEVERITY_STYLES.Medium}`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-4 py-3 flex items-start gap-2.5"
      >
        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap text-sm">
            <span className="font-bold text-xs uppercase">{finding.severity}</span>
            {finding.area && (
              <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${AREA_STYLES[finding.area] || AREA_STYLES['Code Quality']}`}>
                {finding.area}
              </span>
            )}
            {finding.confidence && (
              <span className="text-[10px] text-gray-500">{finding.confidence}</span>
            )}
            <span>{finding.title}</span>
          </div>
          {finding.location && (
            <p className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1">
              <FileCode className="w-3 h-3" />
              {finding.location}
            </p>
          )}
        </div>
        {expanded ? <ChevronDown className="w-4 h-4 flex-shrink-0 mt-0.5 text-gray-500" /> : <ChevronRight className="w-4 h-4 flex-shrink-0 mt-0.5 text-gray-500" />}
      </button>
      {expanded && (
        <div className="px-4 pb-3 space-y-2 border-t border-gray-800/30 pt-2 ml-6">
          {finding.description && (
            <p className="text-xs text-gray-300 leading-relaxed">{finding.description}</p>
          )}
          {finding.impact && (
            <div className="text-xs">
              <span className="font-semibold text-red-400">Impact: </span>
              <span className="text-gray-400">{finding.impact}</span>
            </div>
          )}
          {finding.recommendation && (
            <div className="text-xs">
              <span className="font-semibold text-green-400">Fix: </span>
              <span className="text-gray-400">{finding.recommendation}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function CodeReviewFindings({ findings }) {
  const [showAll, setShowAll] = useState(false);
  if (!findings || findings.length === 0) return null;

  const sorted = [...findings].sort((a, b) => (SEVERITY_ORDER[a.severity] ?? 9) - (SEVERITY_ORDER[b.severity] ?? 9));
  const criticalCount = sorted.filter(f => f.severity === 'Critical').length;
  const highCount = sorted.filter(f => f.severity === 'High').length;
  const medCount = sorted.filter(f => f.severity === 'Medium').length;
  const lowCount = sorted.filter(f => f.severity === 'Low').length;

  const displayed = showAll ? sorted : sorted.slice(0, 10);

  return (
    <div className="mt-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
          <Github className="w-4 h-4 text-purple-400" />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg">Deep Code Review</h3>
          <p className="text-gray-500 text-xs">{findings.length} findings from static analysis</p>
        </div>
      </div>

      {/* Summary pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {criticalCount > 0 && (
          <span className="text-[11px] font-bold bg-red-500/20 text-red-300 border border-red-500/30 px-2.5 py-1 rounded-full">{criticalCount} Critical</span>
        )}
        {highCount > 0 && (
          <span className="text-[11px] font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30 px-2.5 py-1 rounded-full">{highCount} High</span>
        )}
        {medCount > 0 && (
          <span className="text-[11px] font-bold bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 px-2.5 py-1 rounded-full">{medCount} Medium</span>
        )}
        {lowCount > 0 && (
          <span className="text-[11px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2.5 py-1 rounded-full">{lowCount} Low</span>
        )}
      </div>

      {/* Findings list */}
      <div className="space-y-2.5">
        {displayed.map((finding, i) => (
          <FindingCard key={i} finding={finding} />
        ))}
      </div>

      {sorted.length > 10 && !showAll && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-3 text-sm text-purple-400 hover:text-purple-300 w-full text-center py-2"
        >
          Show all {sorted.length} findings
        </button>
      )}
    </div>
  );
}