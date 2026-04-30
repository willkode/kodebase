import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Send, Clock, Sparkles, Twitter, Linkedin, Plus, Trash2, Edit3,
  CheckCircle2, XCircle, CalendarClock, Loader2, RefreshCw, AlertTriangle, ImagePlus, X as XIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import toast from "react-hot-toast";
import moment from "moment";

const STATUS_COLORS = {
  draft: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  approved: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  scheduled: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  published: "bg-green-500/20 text-green-400 border-green-500/30",
  failed: "bg-red-500/20 text-red-400 border-red-500/30",
};

const PLATFORM_ICONS = {
  twitter: <Twitter className="w-4 h-4" />,
  linkedin: <Linkedin className="w-4 h-4" />,
  linkedin_company: <Linkedin className="w-4 h-4" />,
};

const PLATFORM_LABELS = {
  twitter: "X",
  linkedin: "LinkedIn (Personal)",
  linkedin_company: "LinkedIn (Company)",
};

export default function SocialPostTab() {
  const queryClient = useQueryClient();
  const [showCompose, setShowCompose] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [generating, setGenerating] = useState(false);
  const [posting, setPosting] = useState(null);
  const [scheduling, setScheduling] = useState(null);

  // Form state
  const [content, setContent] = useState("");
  const [platforms, setPlatforms] = useState(["twitter", "linkedin"]);
  const [aiTopic, setAiTopic] = useState("");
  const [twitterContent, setTwitterContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [generatingImage, setGeneratingImage] = useState(false);

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["social-posts"],
    queryFn: () => base44.entities.SocialPost.list("-created_date", 100),
  });

  const filteredPosts = statusFilter === "all" ? posts : posts.filter(p => p.status === statusFilter);

  const togglePlatform = (p) => {
    setPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  const resetForm = () => {
    setContent("");
    setTwitterContent("");
    setPlatforms(["twitter", "linkedin"]);
    setAiTopic("");
    setImageUrl("");
    setEditingPost(null);
    setShowCompose(false);
  };

  const handleAiGenerate = async () => {
    if (!aiTopic.trim()) {
      toast.error("Enter a topic or description");
      return;
    }
    setGenerating(true);
    try {
      const twitterSelected = platforms.includes("twitter");
      const linkedinSelected = platforms.includes("linkedin");

      if (twitterSelected && linkedinSelected) {
        // Generate separate versions for each platform
        const result = await base44.integrations.Core.InvokeLLM({
          prompt: `You are a social media expert for KodeBase, a platform where vibe coders learn to build apps with AI using Base44. The brand voice is approachable, developer-friendly, knowledgeable, and slightly edgy.

Write TWO versions of a social media post about: ${aiTopic}

VERSION 1 - TWITTER: Must be under 280 characters total. Punchy, engaging, with hashtags. Always include #VibeCoding and #Base44 hashtags.

VERSION 2 - LINKEDIN: Professional but approachable. Can be longer and more detailed. Always include #VibeCoding #Base44 hashtags, and other relevant hashtags like #AI #AppDevelopment #NoCode etc.

Return as JSON with keys "twitter" and "linkedin". Each value is the post text string.`,
          response_json_schema: {
            type: "object",
            properties: {
              twitter: { type: "string" },
              linkedin: { type: "string" },
            },
          },
        });
        setContent(result.linkedin);
        setTwitterContent(result.twitter);
      } else if (twitterSelected) {
        const result = await base44.integrations.Core.InvokeLLM({
          prompt: `You are a social media expert for KodeBase, a platform where vibe coders learn to build apps with AI using Base44. The brand voice is approachable, developer-friendly, knowledgeable, and slightly edgy.

Write a Twitter post about: ${aiTopic}

Must be under 280 characters total. Punchy and engaging. Always include #VibeCoding and #Base44 hashtags.

Return ONLY the post text, nothing else. No quotes around it.`,
        });
        setContent(result);
        setTwitterContent("");
      } else {
        const result = await base44.integrations.Core.InvokeLLM({
          prompt: `You are a social media expert for KodeBase, a platform where vibe coders learn to build apps with AI using Base44. The brand voice is approachable, developer-friendly, knowledgeable, and slightly edgy.

Write a LinkedIn post about: ${aiTopic}

Professional but approachable. Can be longer and detailed. Always include #VibeCoding #Base44 hashtags, and other relevant hashtags like #AI #AppDevelopment #NoCode etc.

Return ONLY the post text, nothing else. No quotes around it.`,
        });
        setContent(result);
        setTwitterContent("");
      }

      // Auto-generate image after content is generated
      await handleGenerateImage(content, aiTopic);
    } catch (err) {
      toast.error("Failed to generate post");
    } finally {
      setGenerating(false);
    }
  };

  const handleGenerateImage = async (postContent, topic) => {
    setGeneratingImage(true);
    try {
      const textForPrompt = postContent || content;
      const topicForPrompt = topic || aiTopic;
      const { url } = await base44.integrations.Core.GenerateImage({
        prompt: `Create a professional, eye-catching social media graphic for KodeBase (a platform for AI app builders and vibe coders). The image should be modern, tech-themed with dark tones, neon accents, and clean design. Topic: ${topicForPrompt || textForPrompt}. Style: sleek digital art, suitable for Twitter and LinkedIn posts. No text overlays.`,
      });
      setImageUrl(url);
    } catch (err) {
      toast.error("Failed to generate image");
    } finally {
      setGeneratingImage(false);
    }
  };

  const handleSaveDraft = async () => {
    if (!content.trim()) { toast.error("Content is required"); return; }
    if (platforms.length === 0) { toast.error("Select at least one platform"); return; }

    try {
      if (editingPost) {
        await base44.entities.SocialPost.update(editingPost.id, {
          content: content.trim(),
          twitter_content: twitterContent.trim() || "",
          platforms,
          image_url: imageUrl || editingPost.image_url || "",
          source_type: editingPost.source_type || "manual",
        });
        toast.success("Post updated");
      } else {
        await base44.entities.SocialPost.create({
          content: content.trim(),
          twitter_content: twitterContent.trim() || "",
          platforms,
          image_url: imageUrl || "",
          status: "draft",
          source_type: aiTopic ? "ai_generated" : "manual",
        });
        toast.success("Draft saved");
      }
      queryClient.invalidateQueries(["social-posts"]);
      resetForm();
    } catch (err) {
      toast.error("Failed to save");
    }
  };

  const handleApprove = async (post) => {
    try {
      // AI recommends a time
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a social media timing expert. Given the current date/time is ${new Date().toISOString()}, recommend the single best time to publish a social media post for maximum engagement on ${post.platforms?.join(" and ")}. The audience is developers and tech builders, primarily in US timezones.

Return a JSON object with:
- "suggested_time": ISO 8601 datetime string for the recommended publish time (must be in the future)
- "reason": A brief 1-sentence explanation

The time should be within the next 7 days at a peak engagement window.`,
        response_json_schema: {
          type: "object",
          properties: {
            suggested_time: { type: "string" },
            reason: { type: "string" },
          },
        },
      });

      await base44.entities.SocialPost.update(post.id, {
        status: "approved",
        suggested_time: result.suggested_time,
      });
      toast.success("Approved! Suggested time: " + moment(result.suggested_time).format("ddd MMM D, h:mm A"));
      queryClient.invalidateQueries(["social-posts"]);
    } catch (err) {
      toast.error("Failed to approve");
    }
  };

  const handleSchedule = async (post) => {
    setScheduling(post);
  };

  const confirmSchedule = async (post, time) => {
    try {
      await base44.entities.SocialPost.update(post.id, {
        status: "scheduled",
        scheduled_time: time,
      });
      toast.success("Scheduled for " + moment(time).format("ddd MMM D, h:mm A"));
      setScheduling(null);
      queryClient.invalidateQueries(["social-posts"]);
    } catch (err) {
      toast.error("Failed to schedule");
    }
  };

  const handlePostNow = async (post) => {
    setPosting(post.id);
    try {
      const res = await base44.functions.invoke("publishSocialPost", { postId: post.id });
      if (res.data?.success) {
        toast.success("Posted successfully!");
      } else {
        toast.error("Some platforms failed. Check post details.");
      }
      queryClient.invalidateQueries(["social-posts"]);
    } catch (err) {
      toast.error("Failed to post: " + err.message);
    } finally {
      setPosting(null);
    }
  };

  const handleDelete = async (post) => {
    if (!confirm("Delete this post?")) return;
    await base44.entities.SocialPost.delete(post.id);
    toast.success("Deleted");
    queryClient.invalidateQueries(["social-posts"]);
  };

  const handleEdit = (post) => {
    setContent(post.content);
    setTwitterContent(post.twitter_content || "");
    setPlatforms(post.platforms || []);
    setImageUrl(post.image_url || "");
    setEditingPost(post);
    setShowCompose(true);
  };

  const twitterText = twitterContent || content;
  const twitterCharCount = twitterText.length;
  const twitterOverLimit = platforms.includes("twitter") && twitterCharCount > 280;

  return (
    <div>
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40 bg-[#161b22] border-gray-800 text-white">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent className="bg-[#161b22] border-gray-700">
              <SelectItem value="all" className="text-white">All Statuses</SelectItem>
              <SelectItem value="draft" className="text-white">Drafts</SelectItem>
              <SelectItem value="approved" className="text-white">Approved</SelectItem>
              <SelectItem value="scheduled" className="text-white">Scheduled</SelectItem>
              <SelectItem value="published" className="text-white">Published</SelectItem>
              <SelectItem value="failed" className="text-white">Failed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => { resetForm(); setShowCompose(true); }} className="bg-red-600 hover:bg-red-700 text-white gap-2">
          <Plus className="w-4 h-4" /> New Post
        </Button>
      </div>

      {/* Posts List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="text-center py-20 bg-[#161b22] border border-gray-800 rounded-xl">
          <Send className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No social posts yet</h3>
          <p className="text-gray-400 text-sm">Create your first post to get started.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredPosts.map((post) => (
            <SocialPostCard
              key={post.id}
              post={post}
              posting={posting}
              onApprove={handleApprove}
              onSchedule={handleSchedule}
              onPostNow={handlePostNow}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Compose Dialog */}
      <Dialog open={showCompose} onOpenChange={(v) => { if (!v) resetForm(); }}>
        <DialogContent className="bg-[#161b22] border-gray-700 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingPost ? "Edit Post" : "Compose Social Post"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* AI Generation */}
            <div className="bg-[#0d1117] border border-gray-800 rounded-lg p-4">
              <Label className="text-sm text-gray-300 mb-2 block">AI Draft Assistant</Label>
              <div className="flex gap-2">
                <Input
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="Describe what this post is about..."
                  className="bg-[#161b22] border-gray-700 text-white placeholder-gray-500 flex-1"
                />
                <Button onClick={handleAiGenerate} disabled={generating} className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
                  {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  Draft
                </Button>
              </div>
            </div>

            {/* Content - LinkedIn / Main */}
            <div>
              <Label className="text-sm text-gray-300 mb-2 block flex items-center gap-2">
                {platforms.includes("twitter") && platforms.includes("linkedin") ? (
                  <><Linkedin className="w-4 h-4" /> LinkedIn Content</>
                ) : (
                  "Post Content"
                )}
              </Label>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your post..."
                rows={5}
                className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 resize-none"
              />
              <div className="text-xs mt-1 text-gray-500">
                {content.length} characters
              </div>
            </div>

            {/* Twitter-specific content */}
            {platforms.includes("twitter") && (
              <div>
                <Label className="text-sm text-gray-300 mb-2 block flex items-center gap-2">
                  <Twitter className="w-4 h-4" /> Twitter / X Content
                </Label>
                <Textarea
                  value={twitterContent}
                  onChange={(e) => setTwitterContent(e.target.value)}
                  placeholder={platforms.includes("linkedin") ? "Shorter version for Twitter (leave empty to use main content)" : "Write your tweet..."}
                  rows={3}
                  className="bg-[#0d1117] border-gray-700 text-white placeholder-gray-500 resize-none"
                />
                <div className={`text-xs mt-1 ${twitterOverLimit ? "text-red-400" : "text-gray-500"}`}>
                  {twitterCharCount} / 280 characters {twitterOverLimit ? " — OVER LIMIT" : ""}
                  {!twitterContent && platforms.includes("linkedin") && <span className="text-gray-600 ml-1">(using main content)</span>}
                </div>
              </div>
            )}

            {/* Image */}
            <div>
              <Label className="text-sm text-gray-300 mb-2 block">Post Image</Label>
              {imageUrl ? (
                <div className="relative rounded-lg overflow-hidden border border-gray-700">
                  <img src={imageUrl} alt="Post image" className="w-full h-40 object-cover" />
                  <div className="absolute top-2 right-2 flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => handleGenerateImage()} disabled={generatingImage} className="bg-black/60 hover:bg-black/80 text-white h-7 px-2 text-xs gap-1">
                      {generatingImage ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />} Regen
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setImageUrl("")} className="bg-black/60 hover:bg-black/80 text-white h-7 w-7 p-0">
                      <XIcon className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ) : (
                <Button onClick={() => handleGenerateImage()} disabled={generatingImage || !content.trim()} variant="outline" className="w-full border-gray-700 text-gray-300 bg-transparent hover:bg-white/5 gap-2">
                  {generatingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
                  {generatingImage ? "Generating..." : "Generate Image"}
                </Button>
              )}
            </div>

            {/* Platforms */}
            <div>
              <Label className="text-sm text-gray-300 mb-2 block">Platforms</Label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={platforms.includes("twitter")}
                    onCheckedChange={() => togglePlatform("twitter")}
                  />
                  <Twitter className="w-4 h-4 text-gray-300" />
                  <span className="text-sm text-gray-300">Twitter / X</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={platforms.includes("linkedin")}
                    onCheckedChange={() => togglePlatform("linkedin")}
                  />
                  <Linkedin className="w-4 h-4 text-gray-300" />
                  <span className="text-sm text-gray-300">LinkedIn (Personal)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={platforms.includes("linkedin_company")}
                    onCheckedChange={() => togglePlatform("linkedin_company")}
                  />
                  <Linkedin className="w-4 h-4 text-gray-300" />
                  <span className="text-sm text-gray-300">LinkedIn (Company)</span>
                </label>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={resetForm} className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5">
              Cancel
            </Button>
            <Button onClick={handleSaveDraft} disabled={!content.trim() || platforms.length === 0 || twitterOverLimit} className="bg-red-600 hover:bg-red-700 text-white">
              {editingPost ? "Update" : "Save Draft"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Dialog */}
      <ScheduleDialog
        post={scheduling}
        onClose={() => setScheduling(null)}
        onConfirm={confirmSchedule}
      />
    </div>
  );
}

function SocialPostCard({ post, posting, onApprove, onSchedule, onPostNow, onEdit, onDelete }) {
  const isPosting = posting === post.id;

  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Status + platforms */}
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${STATUS_COLORS[post.status]}`}>
              {post.status}
            </span>
            {post.platforms?.map(p => (
              <span key={p} className="text-gray-400 flex items-center gap-1 text-xs">
                {PLATFORM_ICONS[p]} {PLATFORM_LABELS[p] || p}
                {post[`${p}_status`] === "posted" && <CheckCircle2 className="w-3 h-3 text-green-400" />}
                {post[`${p}_status`] === "failed" && <XCircle className="w-3 h-3 text-red-400" />}
              </span>
            ))}
            {post.source_type === "ai_generated" && (
              <span className="text-xs text-purple-400 flex items-center gap-1"><Sparkles className="w-3 h-3" /> AI</span>
            )}
          </div>

          {/* Image */}
          {post.image_url && (
            <img src={post.image_url} alt="Post image" className="w-full h-32 object-cover rounded-lg mb-2" />
          )}

          {/* Content */}
          <p className="text-sm text-gray-200 whitespace-pre-wrap break-words">{post.content}</p>
          {post.twitter_content && post.platforms?.includes("twitter") && post.platforms?.includes("linkedin") && (
            <div className="mt-2 pt-2 border-t border-gray-700/50">
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                <Twitter className="w-3 h-3" /> Twitter version:
              </div>
              <p className="text-sm text-gray-400 whitespace-pre-wrap break-words">{post.twitter_content}</p>
            </div>
          )}

          {/* Meta */}
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
            <span>{moment(post.created_date).fromNow()}</span>
            {post.scheduled_time && (
              <span className="flex items-center gap-1">
                <CalendarClock className="w-3 h-3" />
                Scheduled: {moment(post.scheduled_time).format("MMM D, h:mm A")}
              </span>
            )}
            {post.suggested_time && post.status === "approved" && (
              <span className="flex items-center gap-1 text-blue-400">
                <Clock className="w-3 h-3" />
                Suggested: {moment(post.suggested_time).format("MMM D, h:mm A")}
              </span>
            )}
            {post.published_at && (
              <span className="text-green-400">Published {moment(post.published_at).fromNow()}</span>
            )}
          </div>

          {/* Error */}
          {post.error_message && post.status === "failed" && (
            <div className="mt-2 text-xs text-red-400 flex items-start gap-1">
              <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
              <span className="break-all">{post.error_message.slice(0, 200)}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-1 shrink-0">
          {post.status === "draft" && (
            <>
              <Button size="sm" onClick={() => onApprove(post)} className="bg-blue-600 hover:bg-blue-700 text-white text-xs gap-1">
                <CheckCircle2 className="w-3 h-3" /> Approve
              </Button>
              <Button size="sm" onClick={() => onEdit(post)} variant="outline" className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5 text-xs gap-1">
                <Edit3 className="w-3 h-3" /> Edit
              </Button>
            </>
          )}
          {post.status === "approved" && (
            <>
              <Button size="sm" onClick={() => onSchedule(post)} className="bg-purple-600 hover:bg-purple-700 text-white text-xs gap-1">
                <CalendarClock className="w-3 h-3" /> Schedule
              </Button>
              <Button size="sm" onClick={() => onPostNow(post)} disabled={isPosting} className="bg-green-600 hover:bg-green-700 text-white text-xs gap-1">
                {isPosting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />} Post Now
              </Button>
              <Button size="sm" onClick={() => onEdit(post)} variant="outline" className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5 text-xs gap-1">
                <Edit3 className="w-3 h-3" /> Edit
              </Button>
            </>
          )}
          {post.status === "failed" && (
            <Button size="sm" onClick={() => onPostNow(post)} disabled={isPosting} className="bg-orange-600 hover:bg-orange-700 text-white text-xs gap-1">
              {isPosting ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />} Retry
            </Button>
          )}
          {["draft", "approved", "failed"].includes(post.status) && (
            <Button size="sm" onClick={() => onDelete(post)} variant="outline" className="border-red-800/50 text-red-400 bg-transparent hover:bg-red-500/10 text-xs gap-1">
              <Trash2 className="w-3 h-3" /> Delete
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function ScheduleDialog({ post, onClose, onConfirm }) {
  const [customTime, setCustomTime] = useState("");
  const [useSuggested, setUseSuggested] = useState(true);

  if (!post) return null;

  const suggestedFormatted = post.suggested_time
    ? moment(post.suggested_time).format("YYYY-MM-DDTHH:mm")
    : "";

  const handleConfirm = () => {
    const time = useSuggested && post.suggested_time ? post.suggested_time : customTime;
    if (!time) {
      toast.error("Select a time");
      return;
    }
    onConfirm(post, new Date(time).toISOString());
  };

  return (
    <Dialog open={!!post} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="bg-[#161b22] border-gray-700 text-white max-w-sm">
        <DialogHeader>
          <DialogTitle>Schedule Post</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {post.suggested_time && (
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={useSuggested}
                  onChange={() => setUseSuggested(true)}
                  className="accent-purple-500"
                />
                <span className="text-sm text-gray-300">
                  Use suggested time: <span className="text-purple-400 font-medium">{moment(post.suggested_time).format("ddd MMM D, h:mm A")}</span>
                </span>
              </label>
            </div>
          )}

          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={!useSuggested}
                onChange={() => setUseSuggested(false)}
                className="accent-purple-500"
              />
              <span className="text-sm text-gray-300">Choose custom time</span>
            </label>
            {!useSuggested && (
              <Input
                type="datetime-local"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                className="mt-2 bg-[#0d1117] border-gray-700 text-white"
                min={moment().format("YYYY-MM-DDTHH:mm")}
              />
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5">
            Cancel
          </Button>
          <Button onClick={handleConfirm} className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
            <CalendarClock className="w-4 h-4" /> Confirm Schedule
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}