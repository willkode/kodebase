import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FileText, Video, Calendar, Zap, AlertTriangle, CheckCircle2, Filter, RefreshCw, MessageSquare, Send, Sparkles } from "lucide-react";
import SocialPostTab from "@/components/admin/SocialPostTab";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ContentReviewCard from "@/components/admin/ContentReviewCard";
import ContentEditModal from "@/components/admin/ContentEditModal";
import ApproveAllProgressModal from "@/components/admin/ApproveAllProgressModal";
import GenerateWithAIModal from "@/components/admin/GenerateWithAIModal";
import AISuggestModal from "@/components/admin/AISuggestModal";
import toast from "react-hot-toast";
import NoIndex from "@/components/seo/NoIndex";
import ContentStudioLauncher from "@/components/agents/launchers/ContentStudioLauncher";

const contentTypes = [
  { key: "blog", label: "Blog Posts", icon: FileText, entity: "BlogPost", color: "text-blue-400" },
  { key: "video", label: "Videos", icon: Video, entity: "Video", color: "text-red-400" },
  { key: "event", label: "Events", icon: Calendar, entity: "Event", color: "text-purple-400" },
  { key: "api_prompt", label: "API Prompts", icon: Zap, entity: "APIPrompt", color: "text-yellow-400" },
  { key: "social", label: "Social", icon: Send, entity: null, color: "text-cyan-400" },
];

export default function AdminMarketing() {
  const [activeTab, setActiveTab] = useState("blog");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editItem, setEditItem] = useState(null);
  const [editType, setEditType] = useState(null);
  const [showGenerateAI, setShowGenerateAI] = useState(false);
  const [showAISuggest, setShowAISuggest] = useState(false);
  const queryClient = useQueryClient();

  const { data: blogs = [], isLoading: blogsLoading } = useQuery({
    queryKey: ["admin-blogs"],
    queryFn: () => base44.entities.BlogPost.list("-created_date", 100),
  });

  const { data: videos = [], isLoading: videosLoading } = useQuery({
    queryKey: ["admin-videos"],
    queryFn: () => base44.entities.Video.list("-created_date", 100),
  });

  const { data: events = [], isLoading: eventsLoading } = useQuery({
    queryKey: ["admin-events"],
    queryFn: () => base44.entities.Event.list("-created_date", 100),
  });

  const { data: prompts = [], isLoading: promptsLoading } = useQuery({
    queryKey: ["admin-prompts"],
    queryFn: () => base44.entities.APIPrompt.list("-created_date", 100),
  });

  const getItems = () => {
    const map = { blog: blogs, video: videos, event: events, api_prompt: prompts };
    let items = map[activeTab] || [];
    if (statusFilter !== "all") {
      items = items.filter((i) => i.status === statusFilter);
    }
    return items;
  };

  const getEntity = () => contentTypes.find((c) => c.key === activeTab)?.entity;

  const getStats = () => {
    const all = { blog: blogs, video: videos, event: events, api_prompt: prompts };
    let drafts = 0;
    let issues = 0;
    Object.values(all).forEach((list) => {
      list.forEach((item) => {
        if (item.status === "draft") drafts++;
        if ((item.cover_image === undefined || item.cover_image === "") && item.youtube_url) issues++;
        if ((item.featured_image === undefined || item.featured_image === "") && item.content) issues++;
        if (item.tags?.length === 0 || !item.tags) issues++;
      });
    });
    const staleEvents = events.filter(
      (e) => e.status === "upcoming" && e.date && new Date(e.date) < new Date()
    ).length;
    return { drafts, issues, staleEvents, total: blogs.length + videos.length + events.length + prompts.length };
  };

  const handleApprove = async (item) => {
    const entity = getEntity();
    await base44.entities[entity].update(item.id, { status: "published" });
    toast.success("Published!");
    queryClient.invalidateQueries(["admin-" + activeTab + "s"]);
    queryClient.invalidateQueries(["admin-" + activeTab]);
  };

  const handleReject = async (item) => {
    const entity = getEntity();
    await base44.entities[entity].update(item.id, { status: "draft" });
    toast.success("Moved back to draft");
    queryClient.invalidateQueries(["admin-" + activeTab + "s"]);
    queryClient.invalidateQueries(["admin-" + activeTab]);
  };

  const handleDelete = async (item) => {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    const entity = getEntity();
    await base44.entities[entity].delete(item.id);
    toast.success("Deleted");
    queryClient.invalidateQueries(["admin-" + activeTab + "s"]);
    queryClient.invalidateQueries(["admin-" + activeTab]);
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setEditType(activeTab);
  };

  const handleApproveSchedule = async (item) => {
    try {
      const res = await base44.functions.invoke("approveAndScheduleBlogDraft", { post_id: item.id });
      const data = res?.data || {};
      if (data.error) throw new Error(data.error);
      const when = data.scheduled_for ? new Date(data.scheduled_for).toLocaleString() : "next open slot";
      toast.success(`Scheduled for ${when}`);
      queryClient.invalidateQueries(["admin-blogs"]);
    } catch (err) {
      toast.error(err.message || "Failed to schedule");
    }
  };

  const handleSaveEdit = async (data) => {
    const entity = getEntity();
    const { id, created_date, updated_date, created_by, ...cleanData } = data;
    await base44.entities[entity].update(editItem.id, cleanData);
    toast.success("Updated!");
    setEditItem(null);
    queryClient.invalidateQueries(["admin-" + activeTab + "s"]);
    queryClient.invalidateQueries(["admin-" + activeTab]);
  };

  const [approvingAll, setApprovingAll] = useState(false);
  const [approveProgress, setApproveProgress] = useState(null);
  const [showApproveModal, setShowApproveModal] = useState(false);

  const handleApproveAllPrompts = async () => {
    setShowApproveModal(true);

    const drafts = prompts.filter((p) => p.status === "draft");
    if (drafts.length === 0) {
      setApproveProgress({ total: 0, processed: 0, results: [], status: "no_drafts", skippedCount: 0 });
      return;
    }

    setApproveProgress({ total: drafts.length, processed: 0, results: [], status: "validating", skippedCount: 0 });

    const incomplete = drafts.filter((p) => !p.title || !p.description || !p.category);
    if (incomplete.length > 0) {
      setApproveProgress({
        total: drafts.length,
        processed: 0,
        results: incomplete.map((p) => ({ id: p.id, title: p.title })),
        status: "validation_failed",
        skippedCount: 0,
      });
      return;
    }

    setApprovingAll(true);
    const results = [];
    let processed = 0;

    setApproveProgress({
      total: drafts.length,
      processed: 0,
      results: drafts.map((p) => ({ id: p.id, title: p.title, status: "pending" })),
      status: "running",
      skippedCount: 0,
    });

    for (const p of drafts) {
      try {
        await base44.entities.APIPrompt.update(p.id, { status: "published" });
        results.push({ id: p.id, title: p.title, status: "success" });
      } catch (err) {
        results.push({ id: p.id, title: p.title, status: "error" });
      }
      processed++;
      setApproveProgress({
        total: drafts.length,
        processed,
        results: [
          ...results,
          ...drafts.slice(processed).map((pp) => ({ id: pp.id, title: pp.title, status: "pending" })),
        ],
        status: processed === drafts.length ? "done" : "running",
        skippedCount: 0,
      });
    }

    queryClient.invalidateQueries(["admin-prompts"]);
    setApprovingAll(false);
  };

  const handleFixStaleEvents = async () => {
    const stale = events.filter(
      (e) => e.status === "upcoming" && e.date && new Date(e.date) < new Date()
    );
    if (stale.length === 0) {
      toast("No stale events found");
      return;
    }
    for (const e of stale) {
      await base44.entities.Event.update(e.id, { status: "completed" });
    }
    toast.success(`Fixed ${stale.length} stale event(s)`);
    queryClient.invalidateQueries(["admin-events"]);
  };

  const stats = getStats();
  const items = getItems();
  const isLoading = blogsLoading || videosLoading || eventsLoading || promptsLoading;

  const renderContent = () => {
    if (activeTab === "social") {
      return <SocialPostTab />;
    }
    if (isLoading) {
      return (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
        </div>
      );
    }
    if (items.length === 0) {
      return (
        <div className="text-center py-20 bg-[#161b22] border border-gray-800 rounded-xl">
          <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No content found</h3>
          <p className="text-gray-400 text-sm">
            {statusFilter !== "all"
              ? "Try changing the status filter."
              : "Ask Mr Kode to create some content for you!"}
          </p>
        </div>
      );
    }
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map((item) => (
          <ContentReviewCard
            key={item.id}
            item={item}
            type={activeTab}
            onApprove={handleApprove}
            onReject={handleReject}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onApproveSchedule={activeTab === "blog" ? handleApproveSchedule : undefined}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white py-12">
      <NoIndex />
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Marketing Hub</h1>
            <p className="text-gray-400 mt-1">Review, approve, and manage all content from Mr Kode and your team.</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <Button
              onClick={() => setShowAISuggest(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
            >
              <Sparkles className="w-4 h-4" />
              AI Suggest
            </Button>
            <Button
              onClick={() => setShowGenerateAI(true)}
              className="bg-red-600 hover:bg-red-700 text-white gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Generate with AI
            </Button>
            <Button
              onClick={handleFixStaleEvents}
              variant="outline"
              className="border-gray-700 text-gray-300 hover:bg-white/5 bg-transparent gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Fix Stale Events
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-4">
            <div className="text-3xl font-bold text-white">{stats.total}</div>
            <div className="text-sm text-gray-400">Total Content</div>
          </div>
          <div className="bg-[#161b22] border border-yellow-800/50 rounded-xl p-4">
            <div className="text-3xl font-bold text-yellow-400">{stats.drafts}</div>
            <div className="text-sm text-gray-400">Pending Review</div>
          </div>
          <div className="bg-[#161b22] border border-orange-800/50 rounded-xl p-4">
            <div className="text-3xl font-bold text-orange-400">{stats.issues}</div>
            <div className="text-sm text-gray-400">Data Issues</div>
          </div>
          <div className="bg-[#161b22] border border-red-800/50 rounded-xl p-4">
            <div className="text-3xl font-bold text-red-400">{stats.staleEvents}</div>
            <div className="text-sm text-gray-400">Stale Events</div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <TabsList className="bg-[#161b22] border border-gray-800 p-1">
              {contentTypes.map((ct) => (
                <TabsTrigger
                  key={ct.key}
                  value={ct.key}
                  className="data-[state=active]:bg-red-600 data-[state=active]:text-white text-gray-400 gap-2"
                >
                  <ct.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{ct.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="flex items-center gap-3">
              {activeTab === "api_prompt" && (
                <Button
                  onClick={handleApproveAllPrompts}
                  disabled={approvingAll}
                  className="bg-green-600 hover:bg-green-700 text-white gap-2"
                >
                  {approvingAll ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  {approvingAll ? "Approving..." : "Approve All"}
                </Button>
              )}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40 bg-[#161b22] border-gray-800 text-white">
                  <Filter className="w-4 h-4 mr-2 text-gray-400" />
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-gray-700">
                  <SelectItem value="all" className="text-white">All Statuses</SelectItem>
                  <SelectItem value="draft" className="text-white">Draft</SelectItem>
                  <SelectItem value="published" className="text-white">Published</SelectItem>
                  {activeTab === "event" && (
                    <>
                      <SelectItem value="upcoming" className="text-white">Upcoming</SelectItem>
                      <SelectItem value="completed" className="text-white">Completed</SelectItem>
                      <SelectItem value="cancelled" className="text-white">Cancelled</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>

          {renderContent()}
        </Tabs>
      </div>

      {/* Approve All Progress Modal */}
      <ApproveAllProgressModal
        isOpen={showApproveModal}
        onClose={() => { setShowApproveModal(false); setApproveProgress(null); }}
        progress={approveProgress}
      />

      {/* Edit Modal */}
      <ContentEditModal
        isOpen={!!editItem}
        onClose={() => setEditItem(null)}
        item={editItem}
        type={editType}
        onSave={handleSaveEdit}
      />

      {/* Generate with AI Modal */}
      <GenerateWithAIModal
        isOpen={showGenerateAI}
        onClose={() => setShowGenerateAI(false)}
        onSaved={(type) => {
          if (type === "blog") {
            queryClient.invalidateQueries(["admin-blogs"]);
            setActiveTab("blog");
          } else if (type === "social") {
            setActiveTab("social");
          }
        }}
      />

      {/* AI Suggest Modal (analytics-driven) */}
      <AISuggestModal
        isOpen={showAISuggest}
        onClose={() => setShowAISuggest(false)}
        onGenerated={() => {
          queryClient.invalidateQueries(["admin-blogs"]);
          setActiveTab("blog");
          setStatusFilter("draft");
        }}
      />
      <ContentStudioLauncher />
    </div>
  );
}