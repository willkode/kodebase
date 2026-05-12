import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sparkles, BarChart3, Loader2, CheckCircle2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import toast from "react-hot-toast";

export default function AISuggestModal({ isOpen, onClose, onGenerated }) {
  const [step, setStep] = useState("idle"); // idle | analyzing | review | generating | done
  const [ideas, setIdeas] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [analytics, setAnalytics] = useState(null);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  const reset = () => {
    setStep("idle");
    setIdeas([]);
    setSelected(new Set());
    setAnalytics(null);
    setProgress({ current: 0, total: 0 });
  };

  const handleClose = () => {
    if (step === "generating") return; // prevent close mid-generation
    reset();
    onClose();
  };

  const handleAnalyze = async () => {
    setStep("analyzing");
    try {
      const res = await base44.functions.invoke("suggestBlogIdeasFromAnalytics", {});
      const data = res?.data || {};
      if (data.error) throw new Error(data.error);
      setIdeas(data.ideas || []);
      setAnalytics(data.analytics || null);
      // Pre-select all 5 by default for convenience.
      setSelected(new Set((data.ideas || []).map((_, i) => i)));
      setStep("review");
    } catch (err) {
      toast.error(err.message || "Failed to analyze content");
      setStep("idle");
    }
  };

  const toggle = (idx) => {
    const next = new Set(selected);
    if (next.has(idx)) next.delete(idx);
    else next.add(idx);
    setSelected(next);
  };

  const handleGenerate = async () => {
    const picks = Array.from(selected).map(i => ideas[i]).filter(Boolean);
    if (picks.length === 0) {
      toast.error("Select at least one idea");
      return;
    }
    setStep("generating");
    setProgress({ current: 0, total: picks.length });
    let created = 0;
    for (let i = 0; i < picks.length; i++) {
      const idea = picks[i];
      try {
        await base44.functions.invoke("generateBlogPostFromIdea", {
          title: idea.title,
          description: idea.description,
          category: idea.category,
          tags: idea.tags,
        });
        created++;
      } catch (err) {
        console.error("Failed to generate:", idea.title, err);
      }
      setProgress({ current: i + 1, total: picks.length });
    }
    setStep("done");
    toast.success(`Created ${created} draft${created === 1 ? "" : "s"}`);
    if (onGenerated) onGenerated(created);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(o) => { if (!o) handleClose(); }}>
      <DialogContent className="bg-[#161b22] border-gray-800 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white">
            <Sparkles className="w-5 h-5 text-red-400" />
            AI Suggest — Data-Driven Blog Ideas
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Analyzes blog views, page traffic, and user events to suggest 5 fresh post ideas.
            Selected ideas are generated as drafts (you approve before scheduling).
          </DialogDescription>
        </DialogHeader>

        {step === "idle" && (
          <div className="py-8 text-center">
            <BarChart3 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-300 mb-6">
              Ready to analyze your content engagement data and suggest 5 high-potential blog ideas?
            </p>
            <Button onClick={handleAnalyze} className="bg-red-600 hover:bg-red-700 text-white gap-2">
              <Sparkles className="w-4 h-4" />
              Analyze & Suggest
            </Button>
          </div>
        )}

        {step === "analyzing" && (
          <div className="py-12 text-center">
            <Loader2 className="w-10 h-10 text-red-400 animate-spin mx-auto mb-4" />
            <p className="text-gray-300">Analyzing engagement signals…</p>
            <p className="text-gray-500 text-sm mt-1">Reading blog views, page traffic, and user events.</p>
          </div>
        )}

        {step === "review" && (
          <div className="space-y-4">
            {analytics && (
              <div className="bg-[#0a0e17] border border-gray-800 rounded-lg p-3 text-xs text-gray-400">
                <div className="font-semibold text-gray-300 mb-1 flex items-center gap-1">
                  <BarChart3 className="w-3.5 h-3.5" /> Based on:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>📚 {analytics.total_posts || 0} blog posts analyzed</div>
                  <div>🏷️ Top categories: {(analytics.top_categories || []).slice(0, 3).map(c => c.name).join(", ") || "—"}</div>
                  <div>👁️ Top performing post: {analytics.top_posts_by_views?.[0]?.title?.slice(0, 50) || "—"}</div>
                  <div>📊 Tracked pages: {analytics.top_pages?.length || 0}</div>
                </div>
              </div>
            )}

            <div className="text-sm text-gray-400 mb-2">
              Select ideas to generate as drafts ({selected.size} of {ideas.length} selected):
            </div>

            <div className="space-y-3">
              {ideas.map((idea, idx) => (
                <label
                  key={idx}
                  className={`flex gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                    selected.has(idx)
                      ? "bg-red-600/10 border-red-600/50"
                      : "bg-[#0a0e17] border-gray-800 hover:border-gray-700"
                  }`}
                >
                  <Checkbox
                    checked={selected.has(idx)}
                    onCheckedChange={() => toggle(idx)}
                    className="mt-1 border-gray-600 data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-semibold text-sm mb-1">{idea.title}</h4>
                    <p className="text-gray-400 text-xs mb-2">{idea.description}</p>
                    {idea.why_this && (
                      <p className="text-yellow-400/80 text-xs mb-2 italic">💡 {idea.why_this}</p>
                    )}
                    <div className="flex flex-wrap gap-1 items-center">
                      <span className="text-xs bg-red-600/20 text-red-300 px-2 py-0.5 rounded-full">
                        {idea.category}
                      </span>
                      {(idea.tags || []).slice(0, 4).map((t, i) => (
                        <span key={i} className="text-xs bg-white/5 text-gray-400 px-2 py-0.5 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </label>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-800">
              <Button
                variant="outline"
                onClick={handleClose}
                className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                onClick={handleGenerate}
                disabled={selected.size === 0}
                className="bg-red-600 hover:bg-red-700 text-white gap-2 disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                Generate {selected.size} Draft{selected.size === 1 ? "" : "s"}
              </Button>
            </div>
          </div>
        )}

        {step === "generating" && (
          <div className="py-12 text-center">
            <Loader2 className="w-10 h-10 text-red-400 animate-spin mx-auto mb-4" />
            <p className="text-gray-300 mb-2">
              Generating drafts… ({progress.current} of {progress.total})
            </p>
            <p className="text-gray-500 text-sm">Writing content + creating featured images.</p>
            <div className="w-full max-w-xs mx-auto mt-4 bg-gray-800 rounded-full h-2">
              <div
                className="bg-red-600 h-2 rounded-full transition-all"
                style={{ width: `${(progress.current / progress.total) * 100}%` }}
              />
            </div>
          </div>
        )}

        {step === "done" && (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <p className="text-white font-semibold mb-2">All drafts created!</p>
            <p className="text-gray-400 text-sm mb-6">
              Find them in the Blog Posts tab. Click "Approve & Schedule" on each to auto-schedule into the next open slot.
            </p>
            <Button onClick={handleClose} className="bg-red-600 hover:bg-red-700 text-white">
              Done
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}