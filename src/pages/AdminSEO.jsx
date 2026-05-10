import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Plus, Pencil, Trash2, Globe, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import NoIndex from '@/components/seo/NoIndex';

const defaultPages = [
  { name: 'Home', title: 'KodeBase - Master the Art of Vibe Coding', description: 'Learn to build full-stack apps with AI, master prompt engineering, and get access to pro tools, templates, and a community of builders.' },
  { name: 'Videos', title: 'Videos - KodeBase', description: 'Watch tutorials, live builds, and learn vibe coding techniques from Will Kode.' },
  { name: 'Resources', title: 'Resources - KodeBase', description: 'Guides, articles, and resources to help you on your vibe coding journey.' },
  { name: 'Tools', title: 'Tools - KodeBase', description: 'AI-powered tools to supercharge your development workflow.' },
  { name: 'Community', title: 'Community - KodeBase', description: 'Join the KodeBase Discord community and connect with fellow vibe coders.' },
  { name: 'About', title: 'About Will Kode - KodeBase', description: 'Learn about Will Kode and his 30+ years of development experience.' },
  { name: 'HireMe', title: 'Hire Me - KodeBase', description: 'Work with Will Kode on your next project.' },
];

export default function AdminSEO() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    page_name: '',
    title: '',
    description: '',
    image: '',
    keywords: '',
    canonical_url: '',
    no_index: false
  });

  const queryClient = useQueryClient();

  const { data: seoSettings = [], isLoading } = useQuery({
    queryKey: ['pageSEO'],
    queryFn: () => base44.entities.PageSEO.list()
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.PageSEO.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pageSEO'] });
      closeModal();
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.PageSEO.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pageSEO'] });
      closeModal();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.PageSEO.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['pageSEO'] })
  });

  const openCreateModal = (defaultPage = null) => {
    if (defaultPage) {
      setFormData({
        page_name: defaultPage.name,
        title: defaultPage.title,
        description: defaultPage.description,
        image: '',
        keywords: '',
        canonical_url: '',
        no_index: false
      });
    } else {
      setFormData({
        page_name: '',
        title: '',
        description: '',
        image: '',
        keywords: '',
        canonical_url: '',
        no_index: false
      });
    }
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setFormData({
      page_name: item.page_name,
      title: item.title,
      description: item.description || '',
      image: item.image || '',
      keywords: item.keywords || '',
      canonical_url: item.canonical_url || '',
      no_index: item.no_index || false
    });
    setEditingItem(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingItem(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      updateMutation.mutate({ id: editingItem.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const configuredPages = seoSettings.map(s => s.page_name);
  const unconfiguredPages = defaultPages.filter(p => !configuredPages.includes(p.name));

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white p-6">
      <NoIndex />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to={createPageUrl('Admin')} className="text-gray-400 hover:text-white">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold">SEO Management</h1>
            <p className="text-gray-400">Manage meta tags and SEO settings for all pages</p>
          </div>
        </div>

        {/* Unconfigured Pages */}
        {unconfiguredPages.length > 0 && (
          <div className="bg-[#1a2332] border border-yellow-500/30 rounded-xl p-4 mb-6">
            <h3 className="text-yellow-400 font-semibold mb-3">Pages without SEO settings:</h3>
            <div className="flex flex-wrap gap-2">
              {unconfiguredPages.map(page => (
                <Button
                  key={page.name}
                  variant="outline"
                  size="sm"
                  onClick={() => openCreateModal(page)}
                  className="border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 bg-transparent"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  {page.name}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-gray-400">
            {seoSettings.length} page(s) configured
          </div>
          <Button onClick={() => openCreateModal()} className="bg-red-600 hover:bg-red-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Custom Page
          </Button>
        </div>

        {/* Table */}
        <div className="bg-[#1a2332] border border-gray-800 rounded-xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-gray-800 hover:bg-transparent">
                <TableHead className="text-gray-400">Page</TableHead>
                <TableHead className="text-gray-400">Title</TableHead>
                <TableHead className="text-gray-400">Description</TableHead>
                <TableHead className="text-gray-400">No Index</TableHead>
                <TableHead className="text-gray-400 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {seoSettings.map((item) => (
                <TableRow key={item.id} className="border-gray-800">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-red-400" />
                      {item.page_name}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate">{item.title}</TableCell>
                  <TableCell className="max-w-[250px] truncate text-gray-400">
                    {item.description || '-'}
                  </TableCell>
                  <TableCell>
                    {item.no_index ? (
                      <span className="text-yellow-400 text-sm">Yes</span>
                    ) : (
                      <span className="text-green-400 text-sm">No</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEditModal(item)}
                        className="text-gray-400 hover:text-white"
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteMutation.mutate(item.id)}
                        className="text-gray-400 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {seoSettings.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                    No SEO settings configured yet. Click on a page above to get started.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Modal */}
        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="bg-[#1a2332] border-gray-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingItem ? 'Edit SEO Settings' : 'Add SEO Settings'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Page Name</Label>
                <Input
                  value={formData.page_name}
                  onChange={(e) => setFormData({ ...formData, page_name: e.target.value })}
                  placeholder="e.g., Home, Videos, About"
                  className="bg-[#0f1923] border-gray-700 mt-1"
                  required
                />
              </div>

              <div>
                <Label>Title</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Page title for search engines"
                  className="bg-[#0f1923] border-gray-700 mt-1"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">{formData.title.length}/60 characters recommended</p>
              </div>

              <div>
                <Label>Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Meta description for search results"
                  className="bg-[#0f1923] border-gray-700 mt-1"
                  rows={3}
                />
                <p className="text-xs text-gray-500 mt-1">{formData.description.length}/160 characters recommended</p>
              </div>

              <div>
                <Label>Open Graph Image URL</Label>
                <Input
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://..."
                  className="bg-[#0f1923] border-gray-700 mt-1"
                />
              </div>

              <div>
                <Label>Keywords</Label>
                <Input
                  value={formData.keywords}
                  onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                  placeholder="vibe coding, AI development, prompt engineering"
                  className="bg-[#0f1923] border-gray-700 mt-1"
                />
              </div>

              <div>
                <Label>Canonical URL</Label>
                <Input
                  value={formData.canonical_url}
                  onChange={(e) => setFormData({ ...formData, canonical_url: e.target.value })}
                  placeholder="https://kodebase.us/page"
                  className="bg-[#0f1923] border-gray-700 mt-1"
                />
              </div>

              <div className="flex items-center gap-3">
                <Switch
                  checked={formData.no_index}
                  onCheckedChange={(checked) => setFormData({ ...formData, no_index: checked })}
                />
                <Label>No Index (hide from search engines)</Label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                {/* No white background buttons - use dark styling */}
                <Button type="button" variant="outline" onClick={closeModal} className="border-gray-700 text-white hover:bg-gray-700 bg-transparent">
                  Cancel
                </Button>
                <Button type="submit" className="bg-red-600 hover:bg-red-700">
                  {editingItem ? 'Update' : 'Create'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}