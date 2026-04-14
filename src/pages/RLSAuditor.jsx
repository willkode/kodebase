import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Shield, ShieldAlert, ShieldCheck, ChevronDown, ChevronRight, AlertTriangle, CheckCircle2, Loader2, LogIn, Sparkles, Copy, Check } from 'lucide-react';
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

const VERDICT_STYLES = {
  CRITICAL: 'text-red-400 bg-red-500/10 border-red-500/30',
  'NEEDS REVIEW': 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  ACCEPTABLE: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  SECURE: 'text-green-400 bg-green-500/10 border-green-500/30',
};

const CATEGORY_COLORS = {
  RLS: 'bg-red-500/20 text-red-300 border-red-500/30',
  CRUD: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  Ownership: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'Tenant Isolation': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  'Privilege Escalation': 'bg-red-500/20 text-red-300 border-red-500/30',
  'Sensitive Data': 'bg-pink-500/20 text-pink-300 border-pink-500/30',
  'Audit Integrity': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  'Relationship Leak': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  'Access Pattern': 'bg-gray-500/20 text-gray-300 border-gray-500/30',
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
  const [showRls, setShowRls] = useState(false);
  const s = entity.summary || {};
  const highCount = s.high ?? entity.issues.filter(i => i.severity === 'HIGH').length;
  const medCount = s.med ?? entity.issues.filter(i => i.severity === 'MEDIUM').length;
  const lowCount = s.low ?? entity.issues.filter(i => i.severity === 'LOW').length;
  const verdict = s.verdict || (entity.issues.length === 0 ? 'SECURE' : 'NEEDS REVIEW');
  const categories = s.categories || [];
  const isClean = entity.issues.length === 0;

  return (
    <div className={`border rounded-xl overflow-hidden ${
      highCount > 0 ? 'border-red-500/40 bg-red-500/5' :
      medCount > 0 ? 'border-yellow-500/30 bg-yellow-500/5' :
      'border-green-500/30 bg-green-500/5'
    }`}>
      {/* Overview Header */}
      <div className="px-5 py-4">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex items-start gap-3 min-w-0">
            {isClean
              ? <ShieldCheck className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
              : highCount > 0
                ? <ShieldAlert className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                : <Shield className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
            }
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-white font-semibold text-base">{entity.entity_name}</span>
                <span className="text-gray-500 text-xs">{entity.fieldCount} fields</span>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${VERDICT_STYLES[verdict] || VERDICT_STYLES.SECURE}`}>{verdict}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0 flex-wrap justify-end">
            {highCount > 0 && (
              <span className="text-[11px] font-bold bg-red-500/20 text-red-300 border border-red-500/30 px-2 py-0.5 rounded-full">{highCount} HIGH</span>
            )}
            {medCount > 0 && (
              <span className="text-[11px] font-bold bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 px-2 py-0.5 rounded-full">{medCount} MED</span>
            )}
            {lowCount > 0 && (
              <span className="text-[11px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded-full">{lowCount} LOW</span>
            )}
            {isClean && (
              <span className="text-[11px] font-bold bg-green-500/20 text-green-300 border border-green-500/30 px-2 py-0.5 rounded-full">CLEAN</span>
            )}
          </div>
        </div>
        {/* Category tags */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5 ml-9">
            {categories.map(cat => (
              <span key={cat} className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${CATEGORY_COLORS[cat] || CATEGORY_COLORS['Access Pattern']}`}>{cat}</span>
            ))}
          </div>
        )}
      </div>

      {/* Issues — always visible */}
      {entity.issues.length > 0 && (
        <div className="px-5 pb-4 space-y-2.5">
          {entity.issues.map((issue, i) => {
            const Icon = SEVERITY_ICON[issue.severity] || AlertTriangle;
            return (
              <div key={i} className={`border rounded-lg px-4 py-3 ${SEVERITY_STYLES[issue.severity]}`}>
                <div className="flex items-start gap-2.5">
                  <Icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap text-sm">
                      <span className="font-bold text-xs uppercase">{issue.severity}</span>
                      {issue.category && (
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${CATEGORY_COLORS[issue.category] || CATEGORY_COLORS['Access Pattern']}`}>{issue.category}</span>
                      )}
                      <span>{issue.message}</span>
                    </div>
                    {issue.description && (
                      <p className="text-xs text-gray-400 leading-relaxed">{issue.description}</p>
                    )}
                    {issue.abuse && (
                      <div className="text-xs">
                        <span className="font-semibold text-red-400">Abuse vector: </span>
                        <span className="text-gray-400">{issue.abuse}</span>
                      </div>
                    )}
                    {issue.fix && (
                      <div className="text-xs">
                        <span className="font-semibold text-green-400">Recommended fix: </span>
                        <span className="text-gray-400">{issue.fix}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* RLS toggle */}
      <div className="px-5 pb-4">
        <button
          onClick={() => setShowRls(!showRls)}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors"
        >
          {showRls ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          {showRls ? 'Hide' : 'View'} RLS Definition
        </button>
        {showRls && (
          <div className="mt-2">
            <RlsBlock rls={entity.rls} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function RLSAuditor() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [apiKey, setApiKey] = useState('');
  const [appId, setAppId] = useState('');
  const [generatingPrompts, setGeneratingPrompts] = useState(false);
  const [fixPrompts, setFixPrompts] = useState('');
  const [copied, setCopied] = useState(false);

  const { data: user, isLoading: isLoadingUser } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  if (isLoadingUser) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0e17]">
        <SEO title="RLS Auditor — Base44 Security Scanner" description="Visualize the Row Level Security rules in any Base44 app." />
        <div className="flex items-center justify-center min-h-screen px-6">
          <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-10 max-w-md w-full text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 mb-6">
              <Shield className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">Sign In Required</h2>
            <p className="text-gray-400 mb-6">You need to be signed in to use the RLS Auditor. Create a free account or sign in to get started.</p>
            <Button
              onClick={() => base44.auth.redirectToLogin()}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 text-base font-bold rounded-lg"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In to Continue
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleAudit = async () => {
    setError('');
    setResult(null);
    setFixPrompts('');
    setCopied(false);
    if (!apiKey.trim() || !appId.trim()) {
      setError('Please enter both an API Key and an App ID.');
      return;
    }
    setLoading(true);
    try {
      const res = await base44.functions.invoke('auditApp', { apiKey: apiKey.trim(), appId: appId.trim() });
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

  const handleGeneratePrompts = async () => {
    setGeneratingPrompts(true);
    setFixPrompts('');
    setCopied(false);
    const entitiesWithIssues = result.entities.filter(e => e.issues.length > 0);
    const issuesSummary = entitiesWithIssues.map(e => {
      return `Entity: "${e.entity_name}"\nCurrent RLS: ${JSON.stringify(e.rls, null, 2)}\nIssues:\n${e.issues.map(i => `- [${i.severity}] ${i.message}`).join('\n')}`;
    }).join('\n\n---\n\n');

    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a Base44 RLS (Row Level Security) expert. Below are entity schemas with security issues found during an audit.

For each entity with issues, generate a specific, copy-paste ready Base44 RLS JSON fix. Each fix should:
1. Be a complete, valid JSON "rls" object for that entity
2. Include proper role checks (admin for write ops) and ownership checks (created_by for user data)
3. Include a brief explanation of what the fix does and why

Format your response as a series of fixes, one per entity. Use this format for each:

## Entity: [name]
**Problem:** [brief summary]
**Fix:** Paste this RLS configuration into the entity JSON schema:
\`\`\`json
{ "rls": { ... } }
\`\`\`
**Explanation:** [why this fix works]

Here are the entities with issues:

${issuesSummary}`,
        model: 'gpt_5_4',
      });
      setFixPrompts(response);
    } catch (err) {
      setFixPrompts('Error generating prompts: ' + (err.message || 'Unknown error'));
    } finally {
      setGeneratingPrompts(false);
    }
  };

  const handleCopyPrompts = () => {
    navigator.clipboard.writeText(fixPrompts);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totals = result?.totals || {};
  const highTotal = totals.high ?? result?.entities?.reduce((acc, e) => acc + e.issues.filter(i => i.severity === 'HIGH').length, 0) ?? 0;
  const medTotal = totals.med ?? result?.entities?.reduce((acc, e) => acc + e.issues.filter(i => i.severity === 'MEDIUM').length, 0) ?? 0;
  const lowTotal = totals.low ?? result?.entities?.reduce((acc, e) => acc + e.issues.filter(i => i.severity === 'LOW').length, 0) ?? 0;
  const cleanCount = totals.clean ?? result?.entities?.filter(e => e.issues.length === 0).length ?? 0;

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
          <p className="text-sm text-gray-400 mb-4">Enter the API key and App ID of the Base44 app you want to audit. Find these in your app's dashboard under Settings.</p>

          <div className="space-y-3 mb-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">App ID</label>
              <input
                type="text"
                value={appId}
                onChange={e => setAppId(e.target.value)}
                placeholder="e.g. a1b2c3d4e5f6..."
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">API Key</label>
              <input
                type="password"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                placeholder="Paste your Base44 API key..."
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 mb-4 text-sm text-red-300">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          <Button
            onClick={handleAudit}
            disabled={loading}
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
            {/* Overall Posture Banner */}
            {result.overallPosture && (
              <div className={`rounded-xl border px-5 py-4 mb-6 ${
                highTotal > 0 ? 'bg-red-500/10 border-red-500/30' :
                medTotal > 0 ? 'bg-yellow-500/10 border-yellow-500/30' :
                'bg-green-500/10 border-green-500/30'
              }`}>
                <div className="flex items-center gap-3">
                  {highTotal > 0
                    ? <ShieldAlert className="w-6 h-6 text-red-400 flex-shrink-0" />
                    : medTotal > 0
                      ? <Shield className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                      : <ShieldCheck className="w-6 h-6 text-green-400 flex-shrink-0" />
                  }
                  <div>
                    <p className={`font-bold text-sm ${
                      highTotal > 0 ? 'text-red-300' : medTotal > 0 ? 'text-yellow-300' : 'text-green-300'
                    }`}>
                      Production Readiness: {result.overallPosture}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {result.entities.length} entities scanned — {highTotal} critical, {medTotal} warnings, {lowTotal} info, {cleanCount} clean
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
              {[
                { label: 'Entities', value: result.entities.length, color: 'text-white' },
                { label: 'Critical', value: highTotal, color: highTotal > 0 ? 'text-red-400' : 'text-gray-400' },
                { label: 'Warnings', value: medTotal, color: medTotal > 0 ? 'text-yellow-400' : 'text-gray-400' },
                { label: 'Info', value: lowTotal, color: lowTotal > 0 ? 'text-blue-400' : 'text-gray-400' },
                { label: 'Clean', value: cleanCount, color: cleanCount > 0 ? 'text-green-400' : 'text-gray-400' },
              ].map(s => (
                <div key={s.label} className="bg-[#161b22] border border-gray-800 rounded-xl p-4 text-center">
                  <div className={`text-2xl font-bold mb-1 ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-600 mb-4">Scanned at {new Date(result.scannedAt).toLocaleString()}</p>

            {/* Generate Prompts Button */}
            {(highTotal > 0 || medTotal > 0) && (
              <div className="mb-6">
                <Button
                  onClick={handleGeneratePrompts}
                  disabled={generatingPrompts}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-3 text-base font-bold rounded-lg shadow-lg shadow-purple-500/20 disabled:opacity-50"
                >
                  {generatingPrompts ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating Fix Prompts...</>
                  ) : (
                    <><Sparkles className="w-4 h-4 mr-2" /> Generate Prompts to Fix RLS Issues</>
                  )}
                </Button>

                {fixPrompts && (
                  <div className="mt-4 bg-[#161b22] border border-purple-500/30 rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800/60">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <span className="text-sm font-semibold text-purple-300">AI-Generated Fix Prompts</span>
                      </div>
                      <Button
                        onClick={handleCopyPrompts}
                        variant="ghost"
                        className="text-gray-400 hover:text-white h-8 px-3 text-xs"
                      >
                        {copied ? <><Check className="w-3 h-3 mr-1" /> Copied!</> : <><Copy className="w-3 h-3 mr-1" /> Copy All</>}
                      </Button>
                    </div>
                    <div className="p-4 max-h-[500px] overflow-y-auto">
                      <pre className="text-sm text-gray-300 whitespace-pre-wrap break-words leading-relaxed font-mono">{fixPrompts}</pre>
                    </div>
                  </div>
                )}
              </div>
            )}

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
            <p className="text-sm">Enter the App ID and API key of any Base44 app, then click Start Audit.</p>
          </div>
        )}
      </div>
    </div>
  );
}