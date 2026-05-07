import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Sparkles, Loader2, RefreshCw, Wand2, ArrowLeft } from 'lucide-react';

export default function AIBlogIdeasModal({ open, onClose, onCreated }) {
  const [ideas, setIdeas] = useState([]);
  const [isLoadingIdeas, setIsLoadingIdeas] = useState(false);
  const [ideasError, setIdeasError] = useState('');
  const [generatingIdx, setGeneratingIdx] = useState(null);
  const [createError, setCreateError] = useState('');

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
      fetchIdeas();
    }
  }, [open]);

  const handleGenerate = async (idea, idx) => {
    if (generatingIdx !== null) return;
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

  const isBusy = generatingIdx !== null;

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
          <div className="flex items-center justify-between gap-3 mb-4">
            <p className="text-sm text-gray-400">
              Fresh topic ideas based on your existing posts. Pick one and AI will write the full post + cover image as a draft.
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

          <div className="space-y-3">
            {ideas.map((idea, idx) => {
              const isThisGenerating = generatingIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#0f1520] border border-gray-800 rounded-xl p-4 hover:border-red-500/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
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
              Writing the post and creating the AI cover image — this can take 20–40 seconds.
            </p>
          )}

          <div className="flex justify-end pt-5 mt-2 border-t border-gray-800">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              disabled={isBusy}
              className="text-gray-400"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}