import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Loader2, AlertTriangle } from 'lucide-react';
import ResourcesNav from '@/components/resources/ResourcesNav';
import ResourceCard from '@/components/resources/ResourceCard';
import ResourceDetailModal from '@/components/resources/ResourceDetailModal';

const GOALS = [
  'Automate workflows',
  'Scrape data',
  'Build AI features',
  'Integrate payments',
  'Other',
];

export default function ResourcesRecommender() {
  const [description, setDescription] = useState('');
  const [platform, setPlatform] = useState('Base44');
  const [goal, setGoal] = useState('Build AI features');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailKind, setDetailKind] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setResults(null);
    try {
      const res = await base44.functions.invoke('aiRecommend', { description, platform, goal });
      if (res?.data?.ok === false) {
        setError(res.data.error || 'Insufficient credits or error.');
      } else {
        setResults(res.data);
      }
    } catch (err) {
      const status = err?.response?.status;
      if (status === 402) {
        setError(err.response?.data?.error || 'Insufficient credits.');
      } else {
        setError(err.message || 'Something went wrong.');
      }
    } finally {
      setLoading(false);
    }
  };

  const openDetail = (item, kind) => {
    setDetail(item);
    setDetailKind(kind);
  };

  const renderColumn = (label, list, kind) => (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">{label}</h2>
      {(!list || list.length === 0) ? (
        <div className="text-gray-500 text-sm border border-dashed border-gray-800 rounded-xl p-6 text-center">
          No strong matches.
        </div>
      ) : (
        <div className="space-y-3">
          {list.map((item) => (
            <div key={item.id}>
              <ResourceCard
                title={item.title || item.name}
                category={item.category}
                description={item._reason || item.description}
                tags={item.tags}
                primaryLabel="Details"
                onPrimary={() => openDetail(item, kind)}
                secondaryHref={item.url}
                secondaryLabel="Open"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-2">
          <h1 className="text-3xl font-bold mb-1">AI Tool Recommender</h1>
          <p className="text-gray-400">
            Describe what you're building and we'll recommend the best APIs, Agent Kits, and MCP Servers for your stack.
          </p>
        </div>

        <ResourcesNav />

        <form onSubmit={handleSubmit} className="bg-[#111827] border border-gray-800 rounded-xl p-6 space-y-4 mb-8">
          <div>
            <label className="text-sm font-medium mb-1.5 block text-gray-200">What are you building?</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              placeholder="e.g. A SaaS that helps freelancers track time, generate invoices, and get paid via Stripe..."
              className="bg-[#0d1117] border-gray-800 text-white"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block text-gray-200">What platform?</label>
              <Input
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                placeholder="Base44, React, Next.js..."
                className="bg-[#0d1117] border-gray-800 text-white"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block text-gray-200">What's your main goal?</label>
              <Select value={goal} onValueChange={setGoal}>
                <SelectTrigger className="bg-[#0d1117] border-gray-800 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#111827] border-gray-800 text-white">
                  {GOALS.map((g) => (
                    <SelectItem key={g} value={g} className="text-white">{g}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg p-3">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <div>{error}</div>
            </div>
          )}

          <div className="flex items-center justify-between flex-wrap gap-2">
            <p className="text-xs text-gray-500">Uses 3 credits per recommendation.</p>
            <Button
              type="submit"
              disabled={loading || !description.trim()}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...</>
              ) : (
                <><Sparkles className="w-4 h-4 mr-2" /> Get Recommendations</>
              )}
            </Button>
          </div>
        </form>

        {results && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {renderColumn('API Prompts', results.api_prompts, 'API Prompt')}
            {renderColumn('Agent Kits', results.agent_kits, 'Agent Kit')}
            {renderColumn('MCP Servers', results.mcp_servers, 'MCP Server')}
          </div>
        )}
      </div>

      <ResourceDetailModal
        open={!!detail}
        onClose={() => setDetail(null)}
        resource={detail}
        kind={detailKind}
      />
    </div>
  );
}