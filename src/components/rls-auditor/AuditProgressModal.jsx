import React from 'react';
import { Shield, ShieldAlert, Github, CheckCircle2, Loader2, AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PHASE_CONFIG = {
  idle: { label: '', color: '' },
  rls_scanning: { label: 'Scanning RLS Rules...', color: 'text-red-400' },
  rls_done: { label: 'RLS Scan Complete', color: 'text-green-400' },
  repo_fetching: { label: 'Fetching GitHub Repository...', color: 'text-blue-400' },
  repo_done: { label: 'Repository Loaded', color: 'text-green-400' },
  code_reviewing: { label: 'Running Deep Code Review...', color: 'text-purple-400' },
  code_batch: { label: 'Analyzing Code Batch...', color: 'text-purple-400' },
  code_done: { label: 'Code Review Complete', color: 'text-green-400' },
  saving: { label: 'Saving Results...', color: 'text-blue-400' },
  complete: { label: 'Audit Complete!', color: 'text-green-400' },
  error: { label: 'Error', color: 'text-red-400' },
};

export default function AuditProgressModal({ open, progress, onClose }) {
  if (!open) return null;

  const { phase, rlsIssues, codeIssues, totalFiles, filesProcessed, batchCurrent, batchTotal, error, canClose } = progress;
  const phaseInfo = PHASE_CONFIG[phase] || PHASE_CONFIG.idle;
  const isRunning = !canClose && phase !== 'error';
  const totalIssues = (rlsIssues || 0) + (codeIssues || 0);

  // Progress bar percentage
  let pct = 0;
  if (phase === 'rls_scanning') pct = 10;
  else if (phase === 'rls_done' && !totalFiles) pct = 50; // no repo
  else if (phase === 'rls_done') pct = 25;
  else if (phase === 'repo_fetching') pct = 30;
  else if (phase === 'repo_done') pct = 40;
  else if (phase === 'code_reviewing' || phase === 'code_batch') {
    const batchPct = batchTotal > 0 ? (batchCurrent / batchTotal) : 0;
    pct = 40 + Math.round(batchPct * 50);
  }
  else if (phase === 'code_done') pct = 92;
  else if (phase === 'saving') pct = 96;
  else if (phase === 'complete') pct = 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      <div className="bg-[#161b22] border border-gray-700 rounded-2xl w-full max-w-md p-6 relative">
        {/* Close button — only when done or error */}
        {canClose && (
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Icon */}
        <div className="flex justify-center mb-5">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
            phase === 'complete' ? 'bg-green-500/20' :
            phase === 'error' ? 'bg-red-500/20' :
            'bg-red-500/10'
          }`}>
            {phase === 'complete' ? (
              <CheckCircle2 className="w-8 h-8 text-green-400" />
            ) : phase === 'error' ? (
              <AlertTriangle className="w-8 h-8 text-red-400" />
            ) : (
              <Shield className="w-8 h-8 text-red-400 animate-pulse" />
            )}
          </div>
        </div>

        {/* Phase label */}
        <h3 className={`text-center text-lg font-bold mb-1 ${phaseInfo.color || 'text-white'}`}>
          {phaseInfo.label || 'Starting Audit...'}
        </h3>

        {/* Sub-status */}
        {phase === 'code_batch' && batchTotal > 0 && (
          <p className="text-center text-sm text-gray-400 mb-3">
            Batch {batchCurrent} of {batchTotal}
            {filesProcessed > 0 && ` · ${filesProcessed}/${totalFiles} files`}
          </p>
        )}
        {phase === 'code_reviewing' && (
          <p className="text-center text-sm text-gray-400 mb-3">
            {totalFiles > 0 ? `${totalFiles} files to analyze` : 'Preparing analysis...'}
          </p>
        )}

        {/* Progress bar */}
        <div className="w-full bg-gray-800 rounded-full h-2 mb-5 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              phase === 'complete' ? 'bg-green-500' :
              phase === 'error' ? 'bg-red-500' :
              'bg-gradient-to-r from-red-500 to-purple-500'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Issue counters */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-[#0d1117] border border-gray-800 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span className="text-xs text-gray-400">RLS Issues</span>
            </div>
            <div className="text-xl font-bold text-white">{rlsIssues ?? '—'}</div>
          </div>
          <div className="bg-[#0d1117] border border-gray-800 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Github className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-gray-400">Code Issues</span>
            </div>
            <div className="text-xl font-bold text-white">{codeIssues ?? '—'}</div>
          </div>
        </div>

        {/* Total */}
        {totalIssues > 0 && (
          <div className="text-center mb-4">
            <span className="text-sm text-gray-300">Total Issues Found: </span>
            <span className={`text-sm font-bold ${totalIssues > 5 ? 'text-red-400' : totalIssues > 0 ? 'text-yellow-400' : 'text-green-400'}`}>
              {totalIssues}
            </span>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2 mb-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Done button */}
        {canClose && (
          <Button
            onClick={onClose}
            className={`w-full text-white font-bold py-2.5 rounded-lg ${
              phase === 'complete'
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            {phase === 'complete' ? 'View Results' : 'Close'}
          </Button>
        )}

        {/* Running indicator */}
        {isRunning && (
          <div className="flex items-center justify-center gap-2 text-gray-500 text-xs mt-2">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span>Do not close this window</span>
          </div>
        )}
      </div>
    </div>
  );
}