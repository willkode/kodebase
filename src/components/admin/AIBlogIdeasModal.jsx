import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Sparkles, Loader2, RefreshCw, Wand2, ArrowLeft, CalendarClock, CheckSquare, Square } from 'lucide-react';

export default function AIBlogIdeasModal({ open, onClose, onCreated }) {
  const [ideas, setIdeas] = useState([]);
  const [isLoadingIdeas, setIsLoadingIdeas] = useState(false);
  const [ideasError, setIdeasError] = useState('');
  const [generatingIdx, setGeneratingIdx] = useState(null);
  const [createError, setCreateError] = useState('');
  const [selected, setSelected] = useState(new Set());
  const [isScheduling, setIsScheduling] = useState(false);

  const fetchIdeas = async () => {
    setIsLoadingIdeas(true);
    setIdeasError('');
    setCreateError('');
    try {
      const res = await base44.functions.invoke('generateBlogPostIdeas', {});
      const data = res?.data || {};
      if (data.error) {
        setIdeasError(data.error);
        setIdeas([]);
      } else {
        setIdeas(Array.isArray(data.ideas) ? data.ideas : []);
      }
    } catch (e) {
      setIdeasError(e.message || 'Failed to generate ideas');
      setIdeas([]);
    } finally {
      setIsLoadingIdeas(false);
    }
  };

  // Auto-fetch when modal opens
  useEffect(() => {
    if (open) {
      setIdeas([]);
      setIdeasError('');
      setCreateError('');
      setGeneratingIdx(null);
      setSelected(new Set());
      fetchIdeas();
    }
  }, [open]);

  const toggleSelect = (idx) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx); else next.add(idx);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === ideas.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(ideas.map((_, i) => i)));
    }
  };

  const handleGenerate = async (idea, idx) => {
    if (generatingIdx !== null || isScheduling) return;
    setGeneratingIdx(idx);
    setCreateError('');
    try {
      const res = await base44.functions.invoke('generateBlogPostFromIdea', {
        title: idea.title,
        description: idea.description,
        category: idea.category,
        tags: idea.tags,
      });
      const data = res?.data || {};
      if (data.error) {
        setCreateError(data.error);
      } else if (data.post) {
        onCreated?.(data.post);
        onClose?.();
      } else {
        setCreateError('Unexpected response from server.');
      }
    } catch (e) {
      setCreateError(e.message || 'Failed to generate blog post');
    } finally {
      setGeneratingIdx(null);
    }
  };

  const handleScheduleSelected = async () => {
    if (selected.size === 0 || isScheduling || generatingIdx !== null) return;
    setIsScheduling(true);
    setCreateError('');
    try {
      const chosen = ideas.filter((_, i) => selected.has(i));
      const res = await base44.functions.invoke('scheduleBlogPostsBatch', { ideas: chosen });
      const data = res?.data || {};
      if (data.error) {
        setCreateError(data.error);
      } else {
        onCreated?.(data.created);
        onClose?.();
      }
    } catch (e) {
      setCreateError(e.message || 'Failed to schedule selected posts');
    } finally {
      setIsScheduling(false);
    }
  };

  const isBusy = generatingIdx !== null || isScheduling;
  const allSelected = ideas.length > 0 && selected.size === ideas.length;

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v && !isBusy) onClose?.(); }}>
      <DialogContent className="bg-[#1a2332] border-gray-800 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-400" />
            AI Blog Post Ideas
          </DialogTitle>
        </DialogHeader>

        <div className="mt-2">
          <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
            <p className="text-sm text-gray-400 flex-1 min-w-[200px]">
              Pick one to generate now, or select multiple to auto-schedule (8am &amp; 3pm CT, 2/day).
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={fetchIdeas}
              disabled={isLoadingIdeas || isBusy}
              className="border-gray-700 text-gray-200 hover:text-white hover:bg-white/5 shrink-0"
            >
              {isLoadingIdeas ? (
                <><Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> Loading…</>
              ) : (
                <><RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Regenerate</>
              )}
            </Button>
          </div>

          {ideasError && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-sm text-red-300 mb-4">
              {ideasError}
            </div>
          )}

          {createError && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-sm text-red-300 mb-4">
              {createError}
            </div>
          )}

          {isLoadingIdeas && ideas.length === 0 && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-7 h-7 text-red-500 animate-spin" />
            </div>
          )}

          {!isLoadingIdeas && ideas.length === 0 && !ideasError && (
            <div className="text-center py-10 text-gray-500 text-sm">
              No ideas yet. Click Regenerate.
            </div>
          )}

          {ideas.length > 0 && (
            <div className="flex items-center justify-between mb-3 px-1">
              <button
                type="button"
                onClick={toggleAll}
                disabled={isBusy}
                className="flex items-center gap-2 text-xs text-gray-300 hover:text-white"
              >
                {allSelected ? (
                  <CheckSquare className="w-4 h-4 text-red-400" />
                ) : (
                  <Square className="w-4 h-4" />
                )}
                {allSelected ? 'Deselect all' : 'Select all'}
              </button>
              <span className="text-xs text-gray-500">
                {selected.size} selected
              </span>
            </div>
          )}

          <div className="space-y-3">
            {ideas.map((idea, idx) => {
              const isThisGenerating = generatingIdx === idx;
              const isChecked = selected.has(idx);
              return (
                <div
                  key={idx}
                  className={`bg-[#0f1520] border rounded-xl p-4 transition-colors ${
                    isChecked ? 'border-red-500/60' : 'border-gray-800 hover:border-red-500/40'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleSelect(idx)}
                      disabled={isBusy}
                      aria-label={isChecked ? 'Deselect idea' : 'Select idea'}
                      className="mt-1 shrink-0 text-gray-400 hover:text-white"
                    >
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-red-400" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold text-base mb-1.5">{idea.title}</h3>
                      <p className="text-gray-400 text-sm mb-3 leading-relaxed">{idea.description}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        {idea.category && (
                          <span className="text-[11px] font-medium bg-red-500/20 text-red-300 px-2 py-0.5 rounded">
                            {idea.category}
                          </span>
                        )}
                        {Array.isArray(idea.tags) && idea.tags.slice(0, 6).map(tag => (
                          <span key={tag} className="text-[11px] text-gray-400 bg-gray-800 px-2 py-0.5 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleGenerate(idea, idx)}
                      disabled={isBusy}
                      className="bg-red-600 hover:bg-red-700 text-white shrink-0"
                    >
                      {isThisGenerating ? (
                        <><Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> Generating…</>
                      ) : (
                        <><Wand2 className="w-3.5 h-3.5 mr-1.5" /> Generate</>
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {isBusy && (
            <p className="text-xs text-gray-500 text-center mt-4">
              {isScheduling
                ? `Scheduling ${selected.size} post(s) — this can take 30–60 seconds per post.`
                : 'Writing the post and creating the AI cover image — this can take 20–40 seconds.'}
            </p>
          )}

          <div className="flex flex-wrap justify-between gap-3 pt-5 mt-2 border-t border-gray-800">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              disabled={isBusy}
              className="text-gray-400"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Close
            </Button>
            <Button
              type="button"
              onClick={handleScheduleSelected}
              disabled={isBusy || selected.size === 0}
              className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white"
            >
              {isScheduling ? (
                <><Loader2 className="w-4 h-4 mr-1.5 animate-spin" /> Scheduling {selected.size}…</>
              ) : (
                <><CalendarClock className="w-4 h-4 mr-1.5" /> Schedule {selected.size > 0 ? selected.size : ''} selected</>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}