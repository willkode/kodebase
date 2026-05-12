import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Plus, Pencil, Trash2, Eye, Loader2, Upload, Sparkles } from 'lucide-react';
import AIBlogIdeasModal from '@/components/admin/AIBlogIdeasModal';
import NoIndex from '@/components/seo/NoIndex';
import ContentStudioLauncher from '@/components/agents/launchers/ContentStudioLauncher';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const defaultCategoryOptions = ['Guides', 'Tutorials', 'Tips & Tricks', 'Case Studies', 'Mindset', 'Tools'];

export default function AdminBlogPosts() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isAIIdeasOpen, setIsAIIdeasOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [categoryOptions, setCategoryOptions] = useState(defaultCategoryOptions);
  const [newCategory, setNewCategory] = useState('');
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [importCategory, setImportCategory] = useState('Guides');
  const [importStatus, setImportStatus] = useState('draft');
  const [isImporting, setIsImporting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    categories: [],
    tags: '',
    prompt: '',
    content: '',
    featured_image: '',
    status: 'draft',
    scheduled_publish_date: ''
  });

  const queryClient = useQueryClient();

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['blogPosts'],
    queryFn: () => base44.entities.BlogPost.list('-created_date', 50),
    staleTime: 60 * 1000, // Cache for 1 minute
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.BlogPost.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
      closeModal();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.BlogPost.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
      closeModal();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.BlogPost.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
    },
  });

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const generateContent = async () => {
    setIsGenerating(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are writing a blog post for KodeBase, a platform teaching "vibe coding" - building apps fast with AI assistance.

Title: ${formData.title}
Categories: ${formData.categories.join(', ')}
Tags: ${formData.tags}

Author Instructions:
${formData.prompt}

Write engaging, conversational content in HTML format. Use:
- <h2> for main sections with emoji icons
- <p> for paragraphs with proper styling classes
- <div> blocks for callouts, tips, and examples
- Include practical examples and actionable advice
- Keep the tone fun, energetic, and encouraging
- Use analogies and real-world examples

The content should feel like it's written by Will Kode - a 30-year developer who keeps things real and practical.

Return ONLY the HTML content for the article body (not including title or metadata).`,
        response_json_schema: {
          type: "object",
          properties: {
            content: { type: "string", description: "The HTML content of the blog post" },
            excerpt: { type: "string", description: "A 1-2 sentence summary for previews" },
            read_time: { type: "string", description: "Estimated read time like '10 min read'" }
          }
        }
      });

      return result;
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const slug = generateSlug(formData.title);
    let postData = {
      ...formData,
      slug,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      author: 'Will Kode',
      // Convert empty string to null so the backend doesn't reject it
      scheduled_publish_date: formData.scheduled_publish_date
        ? new Date(formData.scheduled_publish_date).toISOString()
        : null
    };

    // Only generate content if no content was provided
    if (!formData.content.trim()) {
      const generated = await generateContent();
      postData.content = generated.content;
      postData.excerpt = generated.excerpt;
      postData.read_time = generated.read_time;
    }

    if (editingPost) {
      updateMutation.mutate({ id: editingPost.id, data: postData });
    } else {
      createMutation.mutate(postData);
    }
  };

  const openModal = (post = null) => {
    if (post) {
      setEditingPost(post);
      // Convert ISO UTC → "yyyy-MM-ddTHH:mm" local string for datetime-local input
      let scheduledLocal = '';
      if (post.scheduled_publish_date) {
        const d = new Date(post.scheduled_publish_date);
        const pad = n => String(n).padStart(2, '0');
        scheduledLocal = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
      }
      setFormData({
        title: post.title,
        categories: post.categories || [],
        tags: Array.isArray(post.tags) ? post.tags.join(', ') : '',
        prompt: post.prompt || '',
        content: post.content || '',
        featured_image: post.featured_image || '',
        status: post.status || 'draft',
        scheduled_publish_date: scheduledLocal
      });
    } else {
      setEditingPost(null);
      setFormData({
        title: '',
        categories: [],
        tags: '',
        prompt: '',
        content: '',
        featured_image: '',
        status: 'draft',
        scheduled_publish_date: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPost(null);
  };

  const toggleCategory = (category) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleBulkImport = async () => {
    setIsImporting(true);
    try {
      const data = JSON.parse(jsonInput);
      const items = Array.isArray(data) ? data : [data];
      
      const importedPosts = [];
      for (const item of items) {
        const slug = generateSlug(item.title || 'untitled');
        const postData = {
          title: item.title || 'Untitled',
          slug,
          categories: [importCategory],
          tags: item.tags || [],
          content: item.content || '',
          excerpt: item.excerpt || '',
          prompt: item.prompt || '',
          featured_image: item.featured_image || item.image || '',
          read_time: item.read_time || item.readTime || '',
          status: importStatus,
          author: 'Will Kode'
        };
        
        const created = await base44.entities.BlogPost.create(postData);
        importedPosts.push(created);
      }
      
      queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
      setIsImportModalOpen(false);
      setJsonInput('');
      alert(`Successfully imported ${importedPosts.length} post(s)!`);
    } catch (error) {
      alert(`Import failed: ${error.message}`);
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <NoIndex />
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to={createPageUrl('Admin')} className="text-gray-400 hover:text-white">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-white">Blog Posts</h1>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button onClick={() => setIsAIIdeasOpen(true)} variant="outline" className="border-red-500/40 text-red-300 hover:text-white hover:bg-red-500/10">
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Ideas with AI
            </Button>
            <Button onClick={() => setIsImportModalOpen(true)} variant="outline" className="border-gray-700 text-gray-300 hover:text-white hover:bg-white/5">
              <Upload className="w-4 h-4 mr-2" />
              Bulk Import JSON
            </Button>
            <Button onClick={() => openModal()} className="bg-red-600 hover:bg-red-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-red-500 animate-spin" />
          </div>
        ) : (
          <div className="bg-[#1a2332] rounded-xl border border-gray-800 overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#0f1520] border-b border-gray-800">
                <tr>
                  <th className="text-left text-gray-400 font-medium px-6 py-4">Title</th>
                  <th className="text-left text-gray-400 font-medium px-6 py-4">Categories</th>
                  <th className="text-left text-gray-400 font-medium px-6 py-4">Status</th>
                  <th className="text-left text-gray-400 font-medium px-6 py-4">Views</th>
                  <th className="text-left text-gray-400 font-medium px-6 py-4">Date</th>
                  <th className="text-right text-gray-400 font-medium px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-b border-gray-800/50 hover:bg-[#0f1520]/50">
                    <td className="px-6 py-4">
                      <span className="text-white font-medium">{post.title}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1 flex-wrap">
                        {post.categories?.map((cat) => (
                          <span key={cat} className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className={`text-xs px-2 py-1 rounded inline-block w-fit ${
                          post.status === 'published'
                            ? 'bg-green-500/20 text-green-400'
                            : post.status === 'scheduled'
                              ? 'bg-blue-500/20 text-blue-300'
                              : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {post.status}
                        </span>
                        {post.status === 'scheduled' && post.scheduled_publish_date && (
                          <span className="text-[11px] text-blue-300/80">
                            {new Date(post.scheduled_publish_date).toLocaleString('en-US', {
                              month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
                              timeZone: 'America/Chicago'
                            })} CT
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-sm">
                      {post.views || 0}
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-sm">
                      {new Date(post.created_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={createPageUrl(post.slug)}>
                          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white" onClick={() => openModal(post)}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-400" onClick={() => deleteMutation.mutate(post.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {posts.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                      No blog posts yet. Create your first one!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <Dialog open={isImportModalOpen} onOpenChange={setIsImportModalOpen}>
          <DialogContent className="bg-[#1a2332] border-gray-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Bulk Import Blog Posts from JSON</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">JSON Data</label>
                <p className="text-xs text-gray-500 mb-2">
                  Paste an array of posts or a single post object. Supported fields: title, content, excerpt, tags, featured_image, read_time, prompt
                </p>
                <Textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  placeholder={`[\n  {\n    "title": "My Post Title",\n    "content": "<p>Post content...</p>",\n    "excerpt": "Brief summary",\n    "tags": ["tag1", "tag2"],\n    "featured_image": "https://...",\n    "read_time": "5 min read"\n  }\n]`}
                  className="bg-[#0a0e17] border-gray-700 text-white min-h-[300px] font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Category (applies to all)</label>
                <Select value={importCategory} onValueChange={setImportCategory}>
                  <SelectTrigger className="bg-[#0a0e17] border-gray-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a2332] border-gray-700">
                    {categoryOptions.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Status (applies to all)</label>
                <Select value={importStatus} onValueChange={setImportStatus}>
                  <SelectTrigger className="bg-[#0a0e17] border-gray-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a2332] border-gray-700">
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={() => setIsImportModalOpen(false)} 
                  className="text-gray-400"
                  disabled={isImporting}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleBulkImport} 
                  className="bg-red-600 hover:bg-red-700 text-white"
                  disabled={isImporting || !jsonInput.trim()}
                >
                  {isImporting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Importing...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 mr-2" />
                      Import Posts
                    </>
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="bg-[#1a2332] border-gray-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPost ? 'Edit Blog Post' : 'Create Blog Post'}</DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="The Ultimate Guide to..."
                  className="bg-[#0a0e17] border-gray-700 text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Categories</label>
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        formData.categories.includes(cat)
                          ? 'bg-red-600 text-white'
                          : 'bg-[#0a0e17] text-gray-400 hover:text-white border border-gray-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                {!showAddCategory ? (
                  <button
                    type="button"
                    onClick={() => setShowAddCategory(true)}
                    className="text-red-400 hover:text-red-300 text-sm mt-3 flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Add new category
                  </button>
                ) : (
                  <div className="flex gap-2 mt-3">
                    <Input
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      placeholder="New category name"
                      className="bg-[#0a0e17] border-gray-700 text-white text-sm h-8"
                    />
                    <Button
                      type="button"
                      size="sm"
                      className="bg-red-600 hover:bg-red-700 text-white h-8"
                      onClick={() => {
                        if (newCategory.trim() && !categoryOptions.includes(newCategory.trim())) {
                          setCategoryOptions([...categoryOptions, newCategory.trim()]);
                          toggleCategory(newCategory.trim());
                        }
                        setNewCategory('');
                        setShowAddCategory(false);
                      }}
                    >
                      Add
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="text-gray-400 h-8"
                      onClick={() => {
                        setNewCategory('');
                        setShowAddCategory(false);
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Tags (comma separated)</label>
                <Input
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="vibe coding, mvp, beginner"
                  className="bg-[#0a0e17] border-gray-700 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Featured Image URL</label>
                <Input
                  value={formData.featured_image}
                  onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="bg-[#0a0e17] border-gray-700 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Content Generation Prompt</label>
                <Textarea
                  value={formData.prompt}
                  onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
                  placeholder="Write detailed instructions for how the AI should generate this blog post. Include key points, tone, examples to use, structure, etc."
                  className="bg-[#0a0e17] border-gray-700 text-white min-h-[100px]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Content (HTML)</label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Paste your article content here (HTML format). Leave empty to use AI generation."
                  className="bg-[#0a0e17] border-gray-700 text-white min-h-[200px] font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger className="bg-[#0a0e17] border-gray-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a2332] border-gray-700">
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.status === 'scheduled' && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Scheduled Publish Date <span className="text-gray-500 font-normal">(your local time)</span>
                  </label>
                  <Input
                    type="datetime-local"
                    value={formData.scheduled_publish_date}
                    onChange={(e) => setFormData({ ...formData, scheduled_publish_date: e.target.value })}
                    className="bg-[#0a0e17] border-gray-700 text-white"
                  />
                  <p className="text-xs text-gray-500 mt-1.5">
                    Auto-publishes within 15 minutes of this time.
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="ghost" onClick={closeModal} className="text-gray-400">
                  Cancel
                </Button>
                <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white" disabled={isGenerating}>
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    editingPost ? 'Update Post' : 'Generate & Create'
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        <AIBlogIdeasModal
          open={isAIIdeasOpen}
          onClose={() => setIsAIIdeasOpen(false)}
          onCreated={() => {
            queryClient.invalidateQueries({ queryKey: ['blogPosts'] });
          }}
        />
      </div>
      <ContentStudioLauncher />
    </div>
  );
}