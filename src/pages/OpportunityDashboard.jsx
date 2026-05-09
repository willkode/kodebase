import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { ExternalLink, ChevronRight, X, Loader2, Zap } from 'lucide-react';
import { format } from 'date-fns';
import NoIndex from '@/components/seo/NoIndex';

const PLATFORM_COLORS = {
  Reddit: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Twitter: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  LinkedIn: 'bg-blue-600/20 text-blue-300 border-blue-600/30',
};

const INTENT_COLORS = {
  'Free Resource': 'bg-green-500/20 text-green-400',
  'Kode Sessions': 'bg-purple-500/20 text-purple-400',
  'ER Service': 'bg-red-500/20 text-red-400',
  'Security Audit': 'bg-yellow-500/20 text-yellow-400',
  'Sentinel Pro': 'bg-red-600/20 text-red-300',
  'KodeCare': 'bg-pink-500/20 text-pink-400',
};

export default function OpportunityDashboard() {
  const [selectedLead, setSelectedLead] = useState(null);
  const [filters, setFilters] = useState({
    platform: null,
    intent_type: null,
    status: null,
    minScore: 1,
  });
  const [generatingReply, setGeneratingReply] = useState(false);
  const queryClient = useQueryClient();

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ['socialLeads'],
    queryFn: () => base44.entities.SocialLead.list('-found_date', 1000),
  });

  const updateLeadMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.SocialLead.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['socialLeads'] }),
  });

  const dismissMultipleMutation = useMutation({
    mutationFn: (ids) => Promise.all(ids.map(id => base44.entities.SocialLead.update(id, { status: 'Dismissed' }))),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['socialLeads'] }),
  });

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      if (filters.platform && lead.platform !== filters.platform) return false;
      if (filters.intent_type && lead.intent_type !== filters.intent_type) return false;
      if (filters.status && lead.status !== filters.status) return false;
      if (lead.relevance_score < filters.minScore) return false;
      return true;
    });
  }, [leads, filters]);

  const stats = useMemo(() => ({
    total: leads.length,
    new: leads.filter(l => l.status === 'New').length,
    highIntent: leads.filter(l => l.relevance_score >= 7).length,
    converted: leads.filter(l => l.status === 'Converted').length,
  }), [leads]);

  const newLeads = filteredLeads.filter(l => l.status === 'New');

  const handleGenerateReply = async (lead) => {
    setGeneratingReply(true);
    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a professional business development assistant. Generate a concise, personalized reply to this social media post/comment that addresses the person's needs and offers relevant help.

Platform: ${lead.platform}
User: ${lead.username}
Their Post: "${lead.full_content || lead.content_snippet}"
Detected Intent: ${lead.intent_type}
Matched Keywords: ${lead.matched_keywords?.join(', ') || 'N/A'}

Generate a friendly, professional 2-3 sentence reply that:
1. Acknowledges what they said
2. Shows you understand their need
3. Offers help or a relevant resource

Keep it conversational and not salesy.`,
      });
      updateLeadMutation.mutate({
        id: lead.id,
        data: { suggested_reply: response },
      });
    } catch (error) {
      console.error('Failed to generate reply', error);
    } finally {
      setGeneratingReply(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-red-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <NoIndex />
      {/* Header */}
      <div className="border-b border-gray-800 bg-[#0f1923] sticky top-0 z-40">
        <div className="container mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold mb-4">Opportunity Dashboard</h1>
          
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#1a2332] rounded-lg p-4 border border-gray-800">
              <div className="text-2xl font-bold text-white">{stats.total}</div>
              <div className="text-xs text-gray-400">Total Leads</div>
            </div>
            <div className="bg-[#1a2332] rounded-lg p-4 border border-gray-800">
              <div className="text-2xl font-bold text-blue-400">{stats.new}</div>
              <div className="text-xs text-gray-400">New</div>
            </div>
            <div className="bg-[#1a2332] rounded-lg p-4 border border-gray-800">
              <div className="text-2xl font-bold text-yellow-400">{stats.highIntent}</div>
              <div className="text-xs text-gray-400">High Intent (7+)</div>
            </div>
            <div className="bg-[#1a2332] rounded-lg p-4 border border-gray-800">
              <div className="text-2xl font-bold text-green-400">{stats.converted}</div>
              <div className="text-xs text-gray-400">Converted</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Bulk Actions */}
      <div className="border-b border-gray-800 bg-[#0a0e17]">
        <div className="container mx-auto px-6 py-4 space-y-4">
          <div className="flex flex-wrap gap-3 items-center">
            <select
              value={filters.platform || ''}
              onChange={(e) => setFilters({ ...filters, platform: e.target.value || null })}
              className="bg-[#1a2332] border border-gray-700 rounded px-3 py-2 text-sm text-white"
            >
              <option value="">All Platforms</option>
              <option value="Reddit">Reddit</option>
              <option value="Twitter">Twitter</option>
              <option value="LinkedIn">LinkedIn</option>
            </select>

            <select
              value={filters.intent_type || ''}
              onChange={(e) => setFilters({ ...filters, intent_type: e.target.value || null })}
              className="bg-[#1a2332] border border-gray-700 rounded px-3 py-2 text-sm text-white"
            >
              <option value="">All Intents</option>
              <option value="Free Resource">Free Resource</option>
              <option value="Kode Sessions">Kode Sessions</option>
              <option value="ER Service">ER Service</option>
              <option value="Security Audit">Security Audit</option>
              <option value="Sentinel Pro">Sentinel Pro</option>
              <option value="KodeCare">KodeCare</option>
            </select>

            <select
              value={filters.status || ''}
              onChange={(e) => setFilters({ ...filters, status: e.target.value || null })}
              className="bg-[#1a2332] border border-gray-700 rounded px-3 py-2 text-sm text-white"
            >
              <option value="">All Status</option>
              <option value="New">New</option>
              <option value="Reviewed">Reviewed</option>
              <option value="Contacted">Contacted</option>
              <option value="Converted">Converted</option>
              <option value="Dismissed">Dismissed</option>
            </select>

            <select
              value={filters.minScore}
              onChange={(e) => setFilters({ ...filters, minScore: parseInt(e.target.value) })}
              className="bg-[#1a2332] border border-gray-700 rounded px-3 py-2 text-sm text-white"
            >
              <option value="1">Min Score: 1+</option>
              <option value="5">Min Score: 5+</option>
              <option value="7">Min Score: 7+</option>
              <option value="9">Min Score: 9+</option>
            </select>

            {newLeads.length > 0 && (
              <button
                onClick={() => dismissMultipleMutation.mutate(newLeads.map(l => l.id))}
                className="ml-auto text-xs text-gray-400 hover:text-red-400 transition-colors"
              >
                Dismiss All New ({newLeads.length})
              </button>
            )}
          </div>
          <div className="text-xs text-gray-500">
            Showing {filteredLeads.length} of {leads.length} leads
          </div>
        </div>
      </div>

      {/* Lead Cards */}
      <div className="container mx-auto px-6 py-8">
        <div className="space-y-4">
          {filteredLeads.length === 0 ? (
            <div className="text-center py-12 text-gray-400">No leads match your filters</div>
          ) : (
            filteredLeads.map((lead) => (
              <div
                key={lead.id}
                onClick={() => setSelectedLead(lead)}
                className={`p-5 rounded-lg border cursor-pointer transition-all ${
                  lead.status === 'New'
                    ? 'bg-blue-500/10 border-blue-500/30 hover:border-blue-500/50'
                    : 'bg-[#1a2332] border-gray-800 hover:border-gray-700'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs font-bold px-2 py-1 rounded border ${PLATFORM_COLORS[lead.platform]}`}>
                        {lead.platform}
                      </span>
                      <span className={`text-xs font-bold px-2 py-1 rounded ${INTENT_COLORS[lead.intent_type]}`}>
                        {lead.intent_type}
                      </span>
                      <span className="text-xs text-gray-400 ml-auto">Score: {lead.relevance_score}/10</span>
                    </div>
                    <h3 className="font-semibold text-white mb-1">@{lead.username}</h3>
                    <p className="text-sm text-gray-300 line-clamp-2 mb-2">{lead.content_snippet}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>Status: {lead.status}</span>
                      <span>{format(new Date(lead.found_date), 'MMM d, yyyy')}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-500 flex-shrink-0 mt-1" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Detail Panel */}
      {selectedLead && (
        <DetailPanel
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdate={(data) => updateLeadMutation.mutate({ id: selectedLead.id, data })}
          onGenerateReply={() => handleGenerateReply(selectedLead)}
          generating={generatingReply}
        />
      )}
    </div>
  );
}

function DetailPanel({ lead, onClose, onUpdate, onGenerateReply, generating }) {
  const [notes, setNotes] = useState(lead.notes || '');
  const [status, setStatus] = useState(lead.status);
  const [replyText, setReplyText] = useState(lead.suggested_reply || '');

  const handleSaveNotes = () => {
    onUpdate({ notes });
  };

  const handleChangeStatus = (newStatus) => {
    setStatus(newStatus);
    onUpdate({ status: newStatus });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
      <div className="min-h-screen flex items-start justify-end">
        <div className="w-full max-w-2xl bg-[#0f1923] border-l border-gray-800 min-h-screen p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs font-bold px-2 py-1 rounded border ${PLATFORM_COLORS[lead.platform]}`}>
                  {lead.platform}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white">@{lead.username}</h2>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-gray-800 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Links */}
          <div className="space-y-2">
            <a href={lead.profile_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm">
              Profile <ExternalLink className="w-3 h-3" />
            </a>
            <a href={lead.post_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm">
              Original Post <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Full Content */}
          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-2">Full Content</h3>
            <div className="bg-[#1a2332] rounded p-3 text-sm text-gray-300 border border-gray-800">
              {lead.full_content || lead.content_snippet}
            </div>
          </div>

          {/* Keywords */}
          {lead.matched_keywords?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-2">Matched Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {lead.matched_keywords.map((kw) => (
                  <span key={kw} className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Intent & Score */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-xs text-gray-400 mb-1 uppercase">Intent Type</h3>
              <span className={`inline-block text-xs font-bold px-2 py-1 rounded ${INTENT_COLORS[lead.intent_type]}`}>
                {lead.intent_type}
              </span>
            </div>
            <div>
              <h3 className="text-xs text-gray-400 mb-1 uppercase">Relevance Score</h3>
              <div className="text-lg font-bold text-yellow-400">{lead.relevance_score}/10</div>
            </div>
          </div>

          {/* Status */}
          <div>
            <h3 className="text-xs text-gray-400 mb-2 uppercase">Status</h3>
            <select
              value={status}
              onChange={(e) => handleChangeStatus(e.target.value)}
              className="w-full bg-[#1a2332] border border-gray-700 rounded px-3 py-2 text-white text-sm"
            >
              <option>New</option>
              <option>Reviewed</option>
              <option>Contacted</option>
              <option>Converted</option>
              <option>Dismissed</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <h3 className="text-xs text-gray-400 mb-2 uppercase">Notes</h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={handleSaveNotes}
              className="w-full bg-[#1a2332] border border-gray-700 rounded px-3 py-2 text-white text-sm h-24 resize-none"
              placeholder="Add notes..."
            />
          </div>

          {/* Generate Reply */}
          <div>
            <Button
              onClick={onGenerateReply}
              disabled={generating}
              className="w-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center gap-2"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
              {generating ? 'Generating...' : 'Rewrite Reply'}
            </Button>
          </div>

          {/* Suggested Reply */}
          {replyText && (
            <div>
              <h3 className="text-xs text-gray-400 mb-2 uppercase">Suggested Reply</h3>
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full bg-[#1a2332] border border-gray-700 rounded px-3 py-2 text-white text-sm h-24 resize-none"
              />
              <button
                onClick={() => navigator.clipboard.writeText(replyText)}
                className="mt-2 text-xs text-gray-400 hover:text-white transition-colors"
              >
                Copy to Clipboard
              </button>
            </div>
          )}

          {/* Suggested Resource */}
          {lead.suggested_resource_url && (
            <div>
              <h3 className="text-xs text-gray-400 mb-2 uppercase">Suggested Resource</h3>
              <a href={lead.suggested_resource_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm break-all">
                {lead.suggested_resource_url} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          {/* Back Button */}
          <button onClick={onClose} className="w-full bg-gray-800 hover:bg-gray-700 text-white rounded px-4 py-2 text-sm font-medium">
            Back to List
          </button>
        </div>
      </div>
    </div>
  );
}