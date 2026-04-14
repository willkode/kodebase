import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Shield, ShieldAlert, ShieldCheck, ChevronDown, ChevronRight, AlertTriangle, CheckCircle2, Loader2, Eye, EyeOff, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';

const SEVERITY_STYLES = {
  HIGH: 'bg-red-500/15 border-red-500/40 text-red-300',
  MEDIUM: 'bg-yellow-500/15 border-yellow-500/40 text-yellow-300',
  LOW: 'bg-blue-500/15 border-blue-500/40 text-blue-300',
};

const SEVERITY_ICON = {
  HIGH: AlertTriangle,
  MEDIUM: AlertTriangle,
  LOW: CheckCircle2,
};

function RlsBlock({ rls }) {
  if (!rls) return <p className="text-red-400 text-xs italic">No RLS defined</p>;
  return (
    <pre className="bg-[#0d1117] text-green-300 text-xs rounded-lg p-3 overflow-x-auto leading-relaxed border border-gray-800 whitespace-pre-wrap break-words">
      {JSON.stringify(rls, null, 2)}
    </pre>
  );
}

function EntityCard({ entity }) {
  const [expanded, setExpanded] = useState(false);
  const highCount = entity.issues.filter(i => i.severity === 'HIGH').length;
  const medCount = entity.issues.filter(i => i.severity === 'MEDIUM').length;
  const isClean = entity.issues.length === 0;

  return (
    <div className={`border rounded-xl overflow-hidden transition-colors ${
      highCount > 0 ? 'border-red-500/40 bg-red-500/5' :
      medCount > 0 ? 'border-yellow-500/30 bg-yellow-500/5' :
      'border-green-500/30 bg-green-500/5'
    }`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/5 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          {isClean
            ? <ShieldCheck className="w-5 h-5 text-green-400 flex-shrink-0" />
            : highCount > 0
              ? <ShieldAlert className="w-5 h-5 text-red-400 flex-shrink-0" />
              : <Shield className="w-5 h-5 text-yellow-400 flex-shrink-0" />
          }
          <div>
            <span className="text-white font-semibold">{entity.entity_name}</span>
            <span className="text-gray-500 text-xs ml-2">{entity.fieldCount} fields</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {highCount > 0 && (
            <span className="text-[11px] font-bold bg-red-500/20 text-red-300 border border-red-500/30 px-2 py-0.5 rounded-full">{highCount} HIGH</span>
          )}
          {medCount > 0 && (
            <span className="text-[11px] font-bold bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 px-2 py-0.5 rounded-full">{medCount} MED</span>
          )}
          {isClean && (
            <span className="text-[11px] font-bold bg-green-500/20 text-green-300 border border-green-500/30 px-2 py-0.5 rounded-full">CLEAN</span>
          )}
          {expanded ? <ChevronDown className="w-4 h-4 text-gray-500" /> : <ChevronRight className="w-4 h-4 text-gray-500" />}
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-gray-800/60">
          {entity.issues.length > 0 && (
            <div className="space-y-2 pt-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Issues Found</p>
              {entity.issues.map((issue, i) => {
                const Icon = SEVERITY_ICON[issue.severity] || AlertTriangle;
                return (
                  <div key={i} className={`flex items-start gap-2.5 border rounded-lg px-3 py-2.5 text-sm ${SEVERITY_STYLES[issue.severity]}`}>
                    <Icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-xs mr-2">{issue.severity}</span>
                      {issue.message}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="pt-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">RLS Definition</p>
            <RlsBlock rls={entity.rls} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function RLSAuditor() {
  const [apiKey, setApiKey] = useState('');
  const [appId, setAppId] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleAudit = async () => {
    if (!apiKey.trim()) {
      setError('Please enter an API key.');
      return;
    }
    if (!appId.trim()) {
      setError('Please enter your App ID.');
      return;
    }
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const res = await base44.functions.invoke('auditApp', { targetApiKey: apiKey.trim(), appId: appId.trim() });
      if (res.data?.error) {
        setError(res.data.error);
      } else {
        setResult(res.data);
      }
    } catch (err) {
      const msg = err?.response?.data?.error || err?.response?.data?.detail || err?.message || 'Audit failed. Please check your API key and try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const highTotal = result?.entities?.reduce((acc, e) => acc + e.issues.filter(i => i.severity === 'HIGH').length, 0) ?? 0;
  const medTotal = result?.entities?.reduce((acc, e) => acc + e.issues.filter(i => i.severity === 'MEDIUM').length, 0) ?? 0;
  const cleanCount = result?.entities?.filter(e => e.issues.length === 0).length ?? 0;

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <SEO title="RLS Auditor — Base44 Security Scanner" description="Visualize the Row Level Security rules in any Base44 app to find exposed entities and misconfigured access rules." />

      {/* Hero */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-red-600/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-20 w-64 h-64 bg-orange-500/10 rounded-full blur-[100px]" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-300">RLS Security Scanner</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">RLS Auditor</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Paste your Base44 app's API key to instantly visualize every entity's Row Level Security rules — and catch the holes the built-in scanner misses.
          </p>
        </div>
      </section>

      {/* Input Panel */}
      <div className="container mx-auto px-6 pb-16 max-w-3xl">
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="w-4 h-4 text-gray-500" />
            <p className="text-xs text-gray-500">Your API key is only used to read entity schemas. No data is modified.</p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">App ID</label>
            <input
              type="text"
              value={appId}
              onChange={e => setAppId(e.target.value)}
              placeholder="e.g. 6929fb00a7a87c74088419c3"
              className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 font-mono"
            />
            <p className="text-xs text-gray-600 mt-1">Found in your Base44 editor URL: /apps/<strong className="text-gray-500">your-app-id</strong>/editor/</p>
          </div>

          <label className="block text-sm font-medium text-gray-300 mb-2">Base44 App API Key</label>
          <div className="relative mb-4">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAudit()}
              placeholder="Paste your API key here..."
              className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-4 py-3 pr-12 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-500 font-mono"
            />
            <button
              onClick={() => setShowKey(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
              aria-label="Toggle visibility"
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 mb-4 text-sm text-red-300">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          <Button
            onClick={handleAudit}
            disabled={loading || !apiKey.trim()}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 text-base font-bold rounded-lg shadow-lg shadow-red-500/20 disabled:opacity-50"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Scanning Entities...</>
            ) : (
              <><ShieldAlert className="w-4 h-4 mr-2" /> Start Audit</>
            )}
          </Button>
        </div>

        {/* Results */}
        {result && (
          <div>
            {/* Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { label: 'Entities Scanned', value: result.entities.length, color: 'text-white' },
                { label: 'HIGH Issues', value: highTotal, color: highTotal > 0 ? 'text-red-400' : 'text-gray-400' },
                { label: 'MEDIUM Issues', value: medTotal, color: medTotal > 0 ? 'text-yellow-400' : 'text-gray-400' },
                { label: 'Clean', value: cleanCount, color: cleanCount > 0 ? 'text-green-400' : 'text-gray-400' },
              ].map(s => (
                <div key={s.label} className="bg-[#161b22] border border-gray-800 rounded-xl p-4 text-center">
                  <div className={`text-3xl font-bold mb-1 ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-600 mb-4">Scanned at {new Date(result.scannedAt).toLocaleString()} · App ID: {result.appId}</p>

            <div className="space-y-3">
              {result.entities
                .sort((a, b) => {
                  const score = e => e.issues.filter(i => i.severity === 'HIGH').length * 10 + e.issues.filter(i => i.severity === 'MEDIUM').length;
                  return score(b) - score(a);
                })
                .map(entity => (
                  <EntityCard key={entity.entity_name} entity={entity} />
                ))
              }
            </div>
          </div>
        )}

        {!result && !loading && (
          <div className="text-center py-12 text-gray-600">
            <Shield className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Enter an API key and click Start Audit to scan your app's entity RLS rules.</p>
          </div>
        )}
      </div>
    </div>
  );
}