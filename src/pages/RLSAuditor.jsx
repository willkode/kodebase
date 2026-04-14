import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Shield, ShieldAlert, ShieldCheck, ChevronDown, ChevronRight, AlertTriangle, CheckCircle2, Loader2, LogIn, Sparkles, Copy, Check, Github, CreditCard, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import { redirectToStripeCheckout } from '@/components/services/useStripeCheckout';
import AuditProgressModal from '@/components/rls-auditor/AuditProgressModal';
import CodeReviewFindings from '@/components/rls-auditor/CodeReviewFindings';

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
  const [appLabel, setAppLabel] = useState('');
  const [generatingPrompts, setGeneratingPrompts] = useState(false);
  const [fixPrompts, setFixPrompts] = useState('');
  const [copied, setCopied] = useState(false);
  const [repoUrl, setRepoUrl] = useState('');
  const [repoFiles, setRepoFiles] = useState(null);
  const [fetchingRepo, setFetchingRepo] = useState(false);
  const [repoError, setRepoError] = useState('');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [bypassCode, setBypassCode] = useState('');
  const [bypassLoading, setBypassLoading] = useState(false);
  const [bypassError, setBypassError] = useState('');
  const [savedAuditId, setSavedAuditId] = useState(null);
  const [codeReviewFindings, setCodeReviewFindings] = useState(null);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [auditProgress, setAuditProgress] = useState({
    phase: 'idle', rlsIssues: null, codeIssues: null,
    totalFiles: 0, filesProcessed: 0,
    batchCurrent: 0, batchTotal: 0,
    error: null, canClose: false,
  });

  // Check if user already paid via URL param (returned from Stripe success page)
  const urlParams = new URLSearchParams(window.location.search);
  const [hasPaid, setHasPaid] = useState(urlParams.get('rls_paid') === 'true');

  const queryClient = useQueryClient();

  const { data: user, isLoading: isLoadingUser } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  // Load a saved audit or pre-fill for rescan from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const loadId = params.get('load');
    const rescanId = params.get('rescan');
    const targetId = loadId || rescanId;
    if (!targetId) return;

    (async () => {
      try {
        const audit = await base44.entities.RLSAuditResult.get(targetId);
        if (!audit) return;
        setAppId(audit.app_id || '');
        setAppLabel(audit.app_label || '');
        setRepoUrl(audit.repo_url || '');
        if (loadId && audit.scan_data) {
          try {
            const parsed = JSON.parse(audit.scan_data);
            setResult(parsed);
            setSavedAuditId(audit.id);
          } catch {}
          if (audit.code_review_data) {
            try { setCodeReviewFindings(JSON.parse(audit.code_review_data)); } catch {}
          }
        }
      } catch {}
    })();
  }, []);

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
        <SEO title="KodeAudit — AI Security & Code Auditor" description="Scan your Base44 app for RLS misconfigurations, code vulnerabilities, and security gaps." />
        <div className="flex items-center justify-center min-h-screen px-6">
          <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-10 max-w-md w-full text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 mb-6">
              <Shield className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">Sign In Required</h2>
            <p className="text-gray-400 mb-6">You need to be signed in to use KodeAudit. Create a free account or sign in to get started.</p>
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

  const fetchRepoFiles = async () => {
    if (!repoUrl.trim()) return null;
    setFetchingRepo(true);
    setRepoError('');
    try {
      const res = await base44.functions.invoke('fetchGithubRepo', { repoUrl: repoUrl.trim() });
      if (res.data?.error) {
        setRepoError(res.data.error);
        return null;
      }
      setRepoFiles(res.data);
      return res.data;
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || 'Could not fetch repo.';
      setRepoError(msg);
      return null;
    } finally {
      setFetchingRepo(false);
    }
  };

  const updateProgress = (updates) => {
    setAuditProgress(prev => ({ ...prev, ...updates }));
  };

  const handleAudit = async () => {
    setError('');
    setResult(null);
    setFixPrompts('');
    setCopied(false);
    setRepoFiles(null);
    setRepoError('');
    setCodeReviewFindings(null);

    if (!apiKey.trim() || !appId.trim()) {
      setError('Please enter both an API Key and an App ID.');
      return;
    }

    setLoading(true);
    setShowProgressModal(true);
    setAuditProgress({
      phase: 'rls_scanning', rlsIssues: null, codeIssues: null,
      totalFiles: 0, filesProcessed: 0,
      batchCurrent: 0, batchTotal: 0,
      error: null, canClose: false,
    });

    let auditData = null;
    let fetchedRepoData = null;
    let allCodeFindings = [];

    try {
      // ── PHASE 1: RLS Scan ──
      const auditRes = await base44.functions.invoke('auditApp', { apiKey: apiKey.trim(), appId: appId.trim() });

      if (auditRes.data?.error) {
        updateProgress({ phase: 'error', error: auditRes.data.error, canClose: true });
        setError(auditRes.data.error);
        setLoading(false);
        return;
      }

      auditData = auditRes.data;
      setResult(auditData);
      const rlsTotals = auditData.totals || {};
      const rlsIssueCount = (rlsTotals.high || 0) + (rlsTotals.med || 0) + (rlsTotals.low || 0);
      updateProgress({ phase: 'rls_done', rlsIssues: rlsIssueCount });

      // ── PHASE 2: GitHub Repo Fetch + Deep Code Review ──
      if (repoUrl.trim()) {
        updateProgress({ phase: 'repo_fetching' });

        const repoRes = await fetchRepoFiles();
        fetchedRepoData = repoRes;

        if (!repoRes || !repoRes.files?.length) {
          updateProgress({ phase: 'repo_done', totalFiles: 0 });
        } else {
          updateProgress({ phase: 'repo_done', totalFiles: repoRes.files.length });

          // ── PHASE 3: Batched Deep Code Review ──
          updateProgress({ phase: 'code_reviewing', totalFiles: repoRes.files.length });

          const BATCH_SIZE = 15;
          const fileBatches = [];
          for (let i = 0; i < repoRes.files.length; i += BATCH_SIZE) {
            fileBatches.push(repoRes.files.slice(i, i + BATCH_SIZE));
          }

          // Build a brief RLS summary for context
          const rlsSummary = auditData.entities
            .filter(e => e.issues.length > 0)
            .map(e => `${e.entity_name}: ${e.issues.map(i => `[${i.severity}] ${i.message}`).join('; ')}`)
            .join('\n');

          let processed = 0;
          for (let idx = 0; idx < fileBatches.length; idx++) {
            updateProgress({
              phase: 'code_batch',
              batchCurrent: idx + 1,
              batchTotal: fileBatches.length,
              filesProcessed: processed,
            });

            try {
              const batchRes = await base44.functions.invoke('auditCodebase', {
                files: fileBatches[idx].map(f => ({ path: f.path, content: f.content?.slice(0, 4000) })),
                batchIndex: idx,
                totalBatches: fileBatches.length,
                rlsSummary: idx === 0 ? rlsSummary : undefined,
              });

              if (batchRes.data?.findings) {
                allCodeFindings = [...allCodeFindings, ...batchRes.data.findings];
                updateProgress({ codeIssues: allCodeFindings.length });
              }
            } catch (batchErr) {
              console.log(`Code review batch ${idx + 1} failed:`, batchErr.message);
              // Continue with remaining batches
            }

            processed += fileBatches[idx].length;
            updateProgress({ filesProcessed: processed });

            // Small delay between batches to avoid rate limits
            if (idx < fileBatches.length - 1) {
              await new Promise(r => setTimeout(r, 1500));
            }
          }

          setCodeReviewFindings(allCodeFindings);
          updateProgress({ phase: 'code_done', codeIssues: allCodeFindings.length, filesProcessed: repoRes.files.length });
        }
      }

      // ── PHASE 4: Save Results ──
      updateProgress({ phase: 'saving' });
      try {
        const totals = auditData.totals || {};
        const saveData = {
          app_id: appId.trim(),
          app_label: appLabel.trim() || appId.trim(),
          overall_posture: auditData.overallPosture || '',
          total_entities: totals.total || auditData.entities?.length || 0,
          total_high: totals.high || 0,
          total_med: totals.med || 0,
          total_low: totals.low || 0,
          total_clean: totals.clean || 0,
          total_code_issues: allCodeFindings.length,
          scan_data: JSON.stringify(auditData),
          code_review_data: allCodeFindings.length > 0 ? JSON.stringify(allCodeFindings) : '',
          repo_url: repoUrl.trim() || '',
        };
        if (savedAuditId) {
          await base44.entities.RLSAuditResult.update(savedAuditId, saveData);
        } else {
          const created = await base44.entities.RLSAuditResult.create(saveData);
          setSavedAuditId(created.id);
        }
        queryClient.invalidateQueries({ queryKey: ['savedAudits'] });
      } catch (saveErr) {
        console.log('Failed to save audit result:', saveErr.message);
      }

      updateProgress({ phase: 'complete', canClose: true });
    } catch (err) {
      const msg = err?.response?.data?.error || err?.response?.data?.detail || err?.message || 'Audit failed.';
      setError(msg);
      updateProgress({ phase: 'error', error: msg, canClose: true });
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
      return `Entity: "${e.entity_name}"\nCurrent RLS: ${JSON.stringify(e.rls, null, 2)}\nIssues:\n${e.issues.map(i => `- [${i.severity}][${i.category || ''}] ${i.message}${i.abuse ? ` | Abuse: ${i.abuse}` : ''}`).join('\n')}`;
    }).join('\n\n---\n\n');

    // Build repo code context if available
    let repoContext = '';
    if (repoFiles?.files?.length > 0) {
      // Include entity files, pages that reference flagged entities, and functions
      const flaggedNames = entitiesWithIssues.map(e => e.entity_name.toLowerCase());
      const relevantFiles = repoFiles.files.filter(f => {
        const pathLower = f.path.toLowerCase();
        if (pathLower.includes('entities/')) return true;
        if (pathLower.includes('functions/')) return true;
        // Include pages/components that reference flagged entities
        if (flaggedNames.some(name => f.content?.toLowerCase().includes(name))) return true;
        if (pathLower.includes('layout')) return true;
        if (pathLower.includes('app.')) return true;
        return false;
      });

      // Limit to ~60 files to stay within prompt limits
      const selectedFiles = relevantFiles.slice(0, 60);
      if (selectedFiles.length > 0) {
        repoContext = `\n\n═══ CODEBASE CONTEXT (${selectedFiles.length} files from ${repoFiles.owner}/${repoFiles.repo}) ═══\n\n` +
          selectedFiles.map(f => `── ${f.path} ──\n${f.content?.slice(0, 3000) || '(empty)'}`).join('\n\n');
      }
    }

    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a Base44 RLS (Row Level Security) expert and full-stack security auditor. Below are entity schemas with security issues found during an audit.${repoFiles ? ' You also have access to the full codebase — use it to understand how entities are used, what data flows exist, and provide more precise, context-aware fixes.' : ''}

For each entity with issues, generate a specific, copy-paste ready Base44 RLS JSON fix. Each fix should:
1. Be a complete, valid JSON "rls" object for that entity
2. Include proper role checks (admin for write ops) and ownership checks (created_by for user data)
3. Include a brief explanation of what the fix does and why
${repoFiles ? '4. Reference specific code patterns you found in the codebase that informed your recommendation\n5. Flag any frontend code that directly accesses entities without proper auth checks' : ''}

Format your response as a series of fixes, one per entity. Use this format for each:

## Entity: [name]
**Problem:** [brief summary]
${repoFiles ? '**Code Context:** [relevant code patterns found in the repo]\n' : ''}**Fix:** Paste this RLS configuration into the entity JSON schema:
\`\`\`json
{ "rls": { ... } }
\`\`\`
**Explanation:** [why this fix works]
${repoFiles ? '**Additional Code Changes:** [any frontend/backend code that should also be updated]\n' : ''}

Here are the entities with issues:

${issuesSummary}${repoContext}`,
        model: 'gpt_5_4',
      });
      setFixPrompts(response);
    } catch (err) {
      setFixPrompts('Error generating prompts: ' + (err.message || 'Unknown error'));
    } finally {
      setGeneratingPrompts(false);
    }
  };

  const handlePayForPrompts = async () => {
    setPaymentLoading(true);
    try {
      await redirectToStripeCheckout({
        service_name: 'RLS Auditor — AI Fix Prompts',
        amount_cents: 500,
        customer_email: user?.email || '',
        customer_name: user?.full_name || '',
        metadata: {
          service_type: 'rls_auditor_prompts',
          source: 'rls-auditor',
        },
      });
    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.');
      setPaymentLoading(false);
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
      <SEO title="KodeAudit — AI Security & Code Auditor" description="Scan your Base44 app for RLS misconfigurations, code vulnerabilities, and security gaps. Get AI-powered fix prompts in minutes." />

      {/* Hero */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-red-600/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-20 w-64 h-64 bg-orange-500/10 rounded-full blur-[100px]" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-300">AI-Powered App Auditor</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-white">Kode</span><span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Audit</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Scan your Base44 app for RLS misconfigurations, code vulnerabilities, and security gaps — then get AI-powered fixes in minutes.
          </p>
        </div>
      </section>

      {/* Input Panel */}
      <div className="container mx-auto px-6 pb-16 max-w-3xl">
        <div className="bg-[#161b22] border border-gray-800 rounded-2xl p-6 mb-8">
          <div className="mb-5 space-y-3">
            <p className="text-sm text-gray-300 leading-relaxed">
              This tool scans every entity in your Base44 app and analyzes the Row Level Security (RLS) rules to find misconfigurations — open endpoints, missing ownership checks, unprotected sensitive data, and privilege escalation risks. It flags issues by severity and can generate AI-powered fix prompts you can paste directly into your entity schemas.
            </p>
            <div className="bg-[#0d1117] border border-gray-700/60 rounded-lg p-4 space-y-2.5 text-sm">
              <p className="text-white font-semibold text-xs uppercase tracking-wider mb-2">How to get your credentials</p>
              <div className="text-gray-400 leading-relaxed">
                <p><span className="text-gray-200 font-medium">App ID & API Key:</span> In your Base44 app, go to <span className="text-red-400 font-medium">Dashboard → API</span>. Your App ID and API Key are displayed at the top of the page. Copy and paste them below.</p>
              </div>
              <div className="text-gray-400 leading-relaxed">
                <p><span className="text-gray-200 font-medium">GitHub Repo (optional):</span> To enable deeper code-aware analysis:</p>
                <ol className="list-decimal list-inside ml-1 mt-1 space-y-1 text-gray-500">
                  <li>In your Base44 app, go to <span className="text-red-400 font-medium">Dashboard → GitHub</span> and connect your repo (or push your code to a new repo).</li>
                  <li>On GitHub, go to your repo's <span className="text-gray-300">Settings → General</span> and under <span className="text-gray-300">"Danger Zone"</span>, change visibility to <span className="text-gray-300">Public</span>.</li>
                  <li>Paste the repo URL below (e.g. <code className="text-red-400/80 bg-red-500/10 px-1.5 py-0.5 rounded text-xs">https://github.com/you/your-app</code>).</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">App Label <span className="text-gray-600 font-normal normal-case">(optional — for your dashboard)</span></label>
              <input
                type="text"
                value={appLabel}
                onChange={e => setAppLabel(e.target.value)}
                placeholder="e.g. My SaaS App"
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-red-500"
              />
            </div>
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
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                <span className="flex items-center gap-1.5">
                  <Github className="w-3.5 h-3.5" />
                  GitHub Repo URL
                  <span className="text-gray-600 font-normal normal-case">(optional — public repos only)</span>
                </span>
              </label>
              <input
                type="text"
                value={repoUrl}
                onChange={e => setRepoUrl(e.target.value)}
                placeholder="https://github.com/owner/repo"
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-red-500"
              />
              <p className="text-[11px] text-gray-600 mt-1">If provided, the AI will scan your codebase for deeper security context when auditing and generating fixes.</p>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 mb-4 text-sm text-red-300">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          {repoError && (
            <div className="flex items-start gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-3 mb-4 text-sm text-yellow-300">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              GitHub: {repoError}
            </div>
          )}

          <Button
            onClick={handleAudit}
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 text-base font-bold rounded-lg shadow-lg shadow-red-500/20 disabled:opacity-50"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> {fetchingRepo ? 'Fetching Repo & Scanning...' : 'Scanning Entities...'}</>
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

            <p className="text-xs text-gray-600 mb-4">
              Scanned at {new Date(result.scannedAt).toLocaleString()}
              {savedAuditId && (
                <span className="ml-2 text-green-500">
                  <Save className="w-3 h-3 inline mr-0.5" />Saved to dashboard
                </span>
              )}
              {repoFiles && (
                <span className="ml-2 text-green-500">
                  • GitHub repo loaded: {repoFiles.fileCount} files from {repoFiles.owner}/{repoFiles.repo}
                </span>
              )}
            </p>

            {/* Generate Prompts Button */}
            {(highTotal > 0 || medTotal > 0) && (
              <div className="mb-6">
                {!hasPaid ? (
                  <div className="bg-[#161b22] border border-purple-500/30 rounded-xl p-5 text-center">
                    <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                    <h3 className="text-white font-bold text-lg mb-1">Generate AI Fix Prompts</h3>
                    <p className="text-gray-400 text-sm mb-4 max-w-md mx-auto">
                      Get copy-paste ready RLS fixes for every issue found in your audit{repoFiles ? ', powered by your codebase context' : ''}. One-time payment.
                    </p>
                    <Button
                      onClick={handlePayForPrompts}
                      disabled={paymentLoading}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-3 px-8 text-base font-bold rounded-lg shadow-lg shadow-purple-500/20 disabled:opacity-50"
                    >
                      {paymentLoading ? (
                        <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Redirecting to checkout...</>
                      ) : (
                        <><CreditCard className="w-4 h-4 mr-2" /> Unlock for $5</>
                      )}
                    </Button>
                    <p className="text-gray-600 text-xs mt-3">Secure payment via Stripe</p>

                    <div className="mt-5 pt-4 border-t border-gray-700/50">
                      <p className="text-gray-500 text-xs mb-2">Have a review code?</p>
                      <div className="flex gap-2 max-w-sm mx-auto">
                        <input
                          type="text"
                          value={bypassCode}
                          onChange={e => { setBypassCode(e.target.value); setBypassError(''); }}
                          placeholder="Enter code..."
                          className="flex-1 bg-[#0d1117] border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-purple-500"
                        />
                        <Button
                          onClick={async () => {
                            if (!bypassCode.trim()) return;
                            setBypassLoading(true);
                            setBypassError('');
                            try {
                              const res = await base44.functions.invoke('validateBypassCode', { code: bypassCode.trim() });
                              if (res.data?.valid) {
                                setHasPaid(true);
                              } else {
                                setBypassError(res.data?.error || 'Invalid code');
                              }
                            } catch {
                              setBypassError('Could not validate code');
                            } finally {
                              setBypassLoading(false);
                            }
                          }}
                          disabled={bypassLoading || !bypassCode.trim()}
                          variant="outline"
                          className="border-purple-500/40 text-purple-300 hover:bg-purple-500/10"
                        >
                          {bypassLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Apply'}
                        </Button>
                      </div>
                      {bypassError && <p className="text-red-400 text-xs mt-1.5">{bypassError}</p>}
                    </div>
                  </div>
                ) : (
                  <Button
                    onClick={handleGeneratePrompts}
                    disabled={generatingPrompts}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-3 text-base font-bold rounded-lg shadow-lg shadow-purple-500/20 disabled:opacity-50"
                  >
                    {generatingPrompts ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating Fix Prompts...</>
                    ) : (
                      <><Sparkles className="w-4 h-4 mr-2" /> Generate Prompts to Fix RLS Issues{repoFiles ? ' (with Code Context)' : ''}</>
                    )}
                  </Button>
                )}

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

            {/* Deep Code Review Findings */}
            <CodeReviewFindings findings={codeReviewFindings} />
          </div>
        )}

        {!result && !loading && (
          <div className="text-center py-12 text-gray-600">
            <Shield className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Enter the App ID and API key of any Base44 app, then click Start Audit.</p>
          </div>
        )}
      </div>

      {/* Progress Modal */}
      <AuditProgressModal
        open={showProgressModal}
        progress={auditProgress}
        onClose={() => setShowProgressModal(false)}
      />
    </div>
  );
}