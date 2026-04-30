import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Send, Sparkles, Loader2, Twitter, Linkedin, RefreshCw, Save, X } from "lucide-react";
import toast from "react-hot-toast";

export default function GenerateWithAIModal({ isOpen, onClose, onSaved }) {
  const [type, setType] = useState("blog");
  const [topic, setTopic] = useState("");
  const [details, setDetails] = useState("");
  const [instructions, setInstructions] = useState("");
  const [tone, setTone] = useState("professional");
  const [categories, setCategories] = useState("");
  const [tags, setTags] = useState("");
  const [platforms, setPlatforms] = useState({ twitter: true, linkedin: true });
  const [includeImage, setIncludeImage] = useState(true);

  const [generating, setGenerating] = useState(false);
  const [draft, setDraft] = useState(null);

  const reset = () => {
    setType("blog");
    setTopic("");
    setDetails("");
    setInstructions("");
    setTone("professional");
    setCategories("");
    setTags("");
    setPlatforms({ twitter: true, linkedin: true });
    setIncludeImage(true);
    setDraft(null);
    setGenerating(false);
  };

  const handleClose = () => {
    if (generating) return;
    reset();
    onClose?.();
  };

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.error("Please enter a topic");
      return;
    }
    if (type === "social") {
      const selected = Object.entries(platforms).filter(([, v]) => v).map(([k]) => k);
      if (selected.length === 0) {
        toast.error("Select at least one platform");
        return;
      }
    }
    setGenerating(true);
    setDraft(null);
    try {
      const payload = {
        type,
        topic: topic.trim(),
        details: details.trim(),
        instructions: instructions.trim(),
        tone,
        includeImage,
      };
      if (type === "blog") {
        payload.categories = categories.split(",").map((c) => c.trim()).filter(Boolean);
        payload.tags = tags.split(",").map((t) => t.trim()).filter(Boolean);
      } else {
        payload.platforms = Object.entries(platforms).filter(([, v]) => v).map(([k]) => k);
      }
      const res = await base44.functions.invoke("generateMarketingContent", payload);
      if (res?.data?.error) {
        throw new Error(res.data.error);
      }
      setDraft(res.data?.draft);
      toast.success("Draft saved!");
      onSaved?.(type);
    } catch (err) {
      toast.error(err.message || "Generation failed");
    } finally {
      setGenerating(false);
    }
  };

  const togglePlatform = (key) => {
    setPlatforms((p) => ({ ...p, [key]: !p[key] }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl bg-[#0d1117] border-gray-800 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white">
            <Sparkles className="w-5 h-5 text-red-400" />
            Generate with AI
          </DialogTitle>
        </DialogHeader>

        {!draft ? (
          <div className="space-y-5">
            {/* Type selector */}
            <div>
              <Label className="text-gray-300 mb-2 block">Content Type</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setType("blog")}
                  className={`p-4 rounded-lg border text-left transition-colors ${
                    type === "blog"
                      ? "border-red-500 bg-red-500/10"
                      : "border-gray-800 bg-[#161b22] hover:border-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <span className="font-semibold text-white">Blog Post</span>
                  </div>
                  <p className="text-xs text-gray-400">Full HTML article + featured image</p>
                </button>
                <button
                  type="button"
                  onClick={() => setType("social")}
                  className={`p-4 rounded-lg border text-left transition-colors ${
                    type === "social"
                      ? "border-red-500 bg-red-500/10"
                      : "border-gray-800 bg-[#161b22] hover:border-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Send className="w-4 h-4 text-cyan-400" />
                    <span className="font-semibold text-white">Social Post</span>
                  </div>
                  <p className="text-xs text-gray-400">Twitter/X + LinkedIn + image</p>
                </button>
              </div>
            </div>

            {/* Topic */}
            <div>
              <Label className="text-gray-300 mb-2 block">Topic *</Label>
              <Input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. How to ship faster with AI prompts"
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500"
              />
            </div>

            {/* Details */}
            <div>
              <Label className="text-gray-300 mb-2 block">Details / Context</Label>
              <Textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Anything the AI should know — key points, audience, links, examples..."
                rows={3}
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500"
              />
            </div>

            {/* Instructions */}
            <div>
              <Label className="text-gray-300 mb-2 block">Specific Instructions</Label>
              <Textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="e.g. Include a CTA to /services, mention Sentinel, use a story-driven hook..."
                rows={2}
                className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500"
              />
            </div>

            {/* Tone */}
            <div>
              <Label className="text-gray-300 mb-2 block">Tone</Label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger className="bg-[#161b22] border-gray-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700">
                  <SelectItem value="professional" className="text-white">Professional</SelectItem>
                  <SelectItem value="casual" className="text-white">Casual</SelectItem>
                  <SelectItem value="bold" className="text-white">Bold / Punchy</SelectItem>
                  <SelectItem value="educational" className="text-white">Educational</SelectItem>
                  <SelectItem value="story-driven" className="text-white">Story-driven</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Type-specific fields */}
            {type === "blog" ? (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-300 mb-2 block">Categories (comma-separated)</Label>
                  <Input
                    value={categories}
                    onChange={(e) => setCategories(e.target.value)}
                    placeholder="Tutorial, AI"
                    className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500"
                  />
                </div>
                <div>
                  <Label className="text-gray-300 mb-2 block">Tags (comma-separated)</Label>
                  <Input
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="base44, prompts"
                    className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500"
                  />
                </div>
              </div>
            ) : (
              <div>
                <Label className="text-gray-300 mb-2 block">Platforms</Label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => togglePlatform("twitter")}
                    className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border transition-colors ${
                      platforms.twitter
                        ? "border-red-500 bg-red-500/10 text-white"
                        : "border-gray-800 bg-[#161b22] text-gray-400 hover:border-gray-700"
                    }`}
                  >
                    <Twitter className="w-4 h-4" />
                    Twitter / X
                  </button>
                  <button
                    type="button"
                    onClick={() => togglePlatform("linkedin")}
                    className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border transition-colors ${
                      platforms.linkedin
                        ? "border-red-500 bg-red-500/10 text-white"
                        : "border-gray-800 bg-[#161b22] text-gray-400 hover:border-gray-700"
                    }`}
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </button>
                </div>
              </div>
            )}

            {/* Image toggle */}
            <div className="flex items-center gap-2 p-3 bg-[#161b22] border border-gray-800 rounded-lg">
              <Checkbox
                id="includeImage"
                checked={includeImage}
                onCheckedChange={(v) => setIncludeImage(!!v)}
              />
              <Label htmlFor="includeImage" className="text-gray-300 cursor-pointer">
                Generate AI image to go with the post
              </Label>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="outline"
                onClick={handleClose}
                disabled={generating}
                className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                onClick={handleGenerate}
                disabled={generating}
                className="bg-red-600 hover:bg-red-700 text-white gap-2"
              >
                {generating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate &amp; Save Draft
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 border border-green-500/30 rounded-lg text-sm text-green-300">
              <Save className="w-4 h-4" />
              Draft saved. Review below — you can edit or publish from the {type === "blog" ? "Blog Posts" : "Social"} tab.
            </div>

            {type === "blog" ? (
              <div className="space-y-3">
                {draft.featured_image && (
                  <img
                    src={draft.featured_image}
                    alt={draft.title}
                    className="w-full h-56 object-cover rounded-lg border border-gray-800"
                  />
                )}
                <div>
                  <div className="text-xs text-gray-500 uppercase mb-1">Title</div>
                  <div className="text-xl font-bold text-white">{draft.title}</div>
                </div>
                {draft.excerpt && (
                  <div>
                    <div className="text-xs text-gray-500 uppercase mb-1">Excerpt</div>
                    <div className="text-gray-300 text-sm">{draft.excerpt}</div>
                  </div>
                )}
                {draft.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {draft.tags.map((t, i) => (
                      <span key={i} className="text-xs bg-white/5 border border-gray-800 text-gray-300 px-2 py-1 rounded">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
                <div>
                  <div className="text-xs text-gray-500 uppercase mb-1">Preview</div>
                  <div
                    className="bg-[#161b22] border border-gray-800 rounded-lg p-4 text-sm text-gray-300 max-h-72 overflow-y-auto blog-html-content"
                    dangerouslySetInnerHTML={{ __html: draft.content }}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {draft.image_url && (
                  <img
                    src={draft.image_url}
                    alt="Generated"
                    className="w-full h-56 object-cover rounded-lg border border-gray-800"
                  />
                )}
                {draft.platforms?.includes("linkedin") && (
                  <div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 uppercase mb-1">
                      <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                    </div>
                    <div className="bg-[#161b22] border border-gray-800 rounded-lg p-4 text-sm text-gray-200 whitespace-pre-wrap">
                      {draft.content}
                    </div>
                  </div>
                )}
                {draft.platforms?.includes("twitter") && draft.twitter_content && (
                  <div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 uppercase mb-1">
                      <Twitter className="w-3.5 h-3.5" /> Twitter / X
                    </div>
                    <div className="bg-[#161b22] border border-gray-800 rounded-lg p-4 text-sm text-gray-200 whitespace-pre-wrap">
                      {draft.twitter_content}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => setDraft(null)}
                className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Generate Another
              </Button>
              <Button
                onClick={handleClose}
                className="bg-red-600 hover:bg-red-700 text-white gap-2"
              >
                <X className="w-4 h-4" />
                Done
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}