import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Sparkles, BookOpen, Trash2, RefreshCw, Loader2, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import NoIndex from '@/components/seo/NoIndex';

export default function AdminKnowledgeBase() {
  const qc = useQueryClient();
  const [generating, setGenerating] = useState(false);
  const [genResult, setGenResult] = useState(null);
  const [genError, setGenError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ['kb-articles'],
    queryFn: () => base44.entities.KnowledgeBaseArticle.list('-created_date', 200),
    enabled: !!user && user.role === 'admin',
  });

  if (userLoading) {
    return (
      <div className="bg-[#0a0e17] min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="bg-[#0a0e17] min-h-screen flex items-center justify-center px-6">
        <div className="bg-[#161b22] border border-gray-800 rounded-xl p-8 text-center max-w-md">
          <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
          <h1 className="text-white text-xl font-bold mb-2">Admin Only</h1>
          <p className="text-gray-400 text-sm">You need admin access to view the knowledge base.</p>
        </div>
      </div>
    );
  }

  const handleGenerate = async () => {
    if (!confirm('Generate a fresh knowledge base by crawling all entities? This may take 30-60 seconds and will add new articles (existing ones are kept).')) return;
    setGenerating(true);
    setGenResult(null);
    setGenError(null);
    try {
      const res = await base44.functions.invoke('generateKnowledgeBase', {});
      setGenResult(res.data);
      qc.invalidateQueries({ queryKey: ['kb-articles'] });
    } catch (e) {
      setGenError(e?.message || 'Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this article?')) return;
    await base44.entities.KnowledgeBaseArticle.delete(id);
    if (selectedId === id) setSelectedId(null);
    qc.invalidateQueries({ queryKey: ['kb-articles'] });
  };

  const handleClearAll = async () => {
    if (!confirm(`Delete ALL ${articles.length} knowledge base articles? This cannot be undone.`)) return;
    for (const a of articles) {
      await base44.entities.KnowledgeBaseArticle.delete(a.id);
    }
    setSelectedId(null);
    qc.invalidateQueries({ queryKey: ['kb-articles'] });
  };

  const selected = articles.find(a => a.id === selectedId);

  // Group articles by category
  const grouped = articles.reduce((acc, a) => {
    const cat = a.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(a);
    return acc;
  }, {});

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <NoIndex />
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-red-400" />
              </div>
              <h1 className="text-3xl font-bold text-white">Knowledge Base</h1>
            </div>
            <p className="text-gray-500 text-sm ml-13">AI-generated reference of everything on the website.</p>
          </div>
          <div className="flex items-center gap-2">
            {articles.length > 0 && (
              <Button
                onClick={handleClearAll}
                variant="outline"
                className="border-gray-700 bg-transparent text-gray-300 hover:bg-white/5 hover:text-white"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            )}
            <Button
              onClick={handleGenerate}
              disabled={generating}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {generating ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating…</>
              ) : (
                <><Sparkles className="w-4 h-4 mr-2" /> Generate Knowledge Base</>
              )}
            </Button>
          </div>
        </div>

        {/* Generation status */}
        {genError && (
          <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-red-300 text-sm">
            <strong>Error:</strong> {genError}
          </div>
        )}
        {genResult && (
          <div className="mb-6 bg-green-500/10 border border-green-500/30 rounded-lg p-4 text-green-300 text-sm">
            <strong>Generated {genResult.created?.length || 0} article(s).</strong>
            {genResult.errors?.length > 0 && (
              <div className="mt-1 text-yellow-300 text-xs">{genResult.errors.length} source(s) had errors.</div>
            )}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && articles.length === 0 && (
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-12 text-center">
            <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h2 className="text-white text-lg font-semibold mb-2">No articles yet</h2>
            <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
              Click "Generate Knowledge Base" to crawl all entities (blog posts, videos, events, prompts, services, etc.) and create AI-written reference articles.
            </p>
          </div>
        )}

        {/* Articles layout */}
        {articles.length > 0 && (
          <div className="grid lg:grid-cols-[320px_1fr] gap-6">
            {/* Sidebar list */}
            <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden h-fit lg:sticky lg:top-24">
              <div className="px-4 py-3 border-b border-gray-800 flex items-center justify-between">
                <span className="text-white font-medium text-sm">{articles.length} article{articles.length === 1 ? '' : 's'}</span>
                <button
                  onClick={() => qc.invalidateQueries({ queryKey: ['kb-articles'] })}
                  className="text-gray-500 hover:text-white"
                  title="Refresh"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="max-h-[70vh] overflow-y-auto">
                {Object.entries(grouped).map(([cat, list]) => (
                  <div key={cat} className="border-b border-gray-800/50 last:border-0">
                    <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500 bg-[#0a0e17]">
                      {cat}
                    </div>
                    {list.map(a => (
                      <button
                        key={a.id}
                        onClick={() => setSelectedId(a.id)}
                        className={`w-full text-left px-4 py-3 border-b border-gray-800/30 last:border-0 hover:bg-white/5 transition-colors ${selectedId === a.id ? 'bg-white/5' : ''}`}
                      >
                        <div className="text-white text-sm font-medium">{a.title}</div>
                        {a.source_count > 0 && (
                          <div className="text-gray-500 text-xs mt-0.5">{a.source_count} source records</div>
                        )}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Article viewer */}
            <div className="bg-[#161b22] border border-gray-800 rounded-xl p-6 lg:p-8 min-h-[60vh]">
              {selected ? (
                <>
                  <div className="flex items-start justify-between gap-4 mb-4 pb-4 border-b border-gray-800">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-red-400 font-semibold mb-1">{selected.category}</div>
                      <h2 className="text-2xl font-bold text-white">{selected.title}</h2>
                      {selected.summary && <p className="text-gray-400 text-sm mt-2">{selected.summary}</p>}
                      <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
                        <span>{new Date(selected.created_date).toLocaleString()}</span>
                        {selected.source_entities?.length > 0 && (
                          <span>Sources: {selected.source_entities.join(', ')}</span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(selected.id)}
                      className="text-gray-500 hover:text-red-400 p-2"
                      title="Delete article"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="prose prose-invert prose-sm max-w-none prose-headings:text-white prose-p:text-gray-300 prose-li:text-gray-300 prose-strong:text-white prose-a:text-red-400 prose-code:text-red-300 prose-code:bg-[#0a0e17] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded">
                    <ReactMarkdown>{selected.content}</ReactMarkdown>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <BookOpen className="w-10 h-10 text-gray-600 mb-3" />
                  <p className="text-gray-400">Select an article from the list to read it.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}