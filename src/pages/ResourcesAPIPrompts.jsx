import React, { useMemo, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Plus, Eye } from 'lucide-react';
import ResourcesNav from '@/components/resources/ResourcesNav';
import ResourceFilters from '@/components/resources/ResourceFilters';
import ResourceCard from '@/components/resources/ResourceCard';
import ResourceDetailModal from '@/components/resources/ResourceDetailModal';
import ResourceEditModal from '@/components/resources/ResourceEditModal';

const FIELDS = [
  { key: 'title', label: 'Title', type: 'text', required: true },
  { key: 'slug', label: 'Slug', type: 'text', required: true },
  { key: 'description', label: 'Description', type: 'textarea', rows: 3, required: true },
  { key: 'instructions', label: 'Instructions (markdown supported)', type: 'textarea', rows: 6 },
  { key: 'prompts', label: 'Prompts', type: 'textarea', rows: 6 },
  { key: 'category', label: 'Category', type: 'text', required: true },
  { key: 'tags', label: 'Tags', type: 'tags' },
  { key: 'featured_image_url', label: 'Featured Image URL', type: 'url' },
];

export default function ResourcesAPIPrompts() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('__all__');
  const [detail, setDetail] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const qc = useQueryClient();

  const { data: user } = useQuery({ queryKey: ['user'], queryFn: () => base44.auth.me(), retry: false });
  const isAdmin = user?.role === 'admin';

  const { data: items = [], isLoading } = useQuery({
    queryKey: ['api-prompts'],
    queryFn: () => base44.entities.APIPrompt.list('-created_date', 500),
    initialData: [],
  });

  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category).filter(Boolean))).sort(),
    [items]
  );

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return items.filter((i) => {
      if (category !== '__all__' && i.category !== category) return false;
      if (!s) return true;
      return (
        (i.title || '').toLowerCase().includes(s) ||
        (i.description || '').toLowerCase().includes(s)
      );
    });
  }, [items, search, category]);

  const createMut = useMutation({
    mutationFn: (data) => base44.entities.APIPrompt.create(data),
    onSuccess: () => { qc.invalidateQueries(['api-prompts']); setEditOpen(false); },
  });
  const updateMut = useMutation({
    mutationFn: ({ id, data }) => base44.entities.APIPrompt.update(id, data),
    onSuccess: () => { qc.invalidateQueries(['api-prompts']); setEditOpen(false); },
  });
  const deleteMut = useMutation({
    mutationFn: (id) => base44.entities.APIPrompt.delete(id),
    onSuccess: () => qc.invalidateQueries(['api-prompts']),
  });

  const handleSave = (data) => {
    if (editing) updateMut.mutate({ id: editing.id, data });
    else createMut.mutate(data);
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <h1 className="text-3xl font-bold mb-1">Resources</h1>
            <p className="text-gray-400">Browse curated API prompts, agent kits, and MCP servers.</p>
          </div>
          {isAdmin && (
            <Button
              onClick={() => { setEditing(null); setEditOpen(true); }}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <Plus className="w-4 h-4 mr-1.5" />
              New API Prompt
            </Button>
          )}
        </div>

        <ResourcesNav />

        <ResourceFilters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
        />

        {isLoading ? (
          <div className="text-gray-400">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-gray-400 text-center py-12 border border-dashed border-gray-800 rounded-xl">
            No API prompts match your filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <ResourceCard
                key={item.id}
                title={item.title}
                category={item.category}
                description={item.description}
                tags={item.tags}
                primaryLabel="View"
                PrimaryIcon={Eye}
                onPrimary={() => setDetail(item)}
                isAdmin={isAdmin}
                onEdit={() => { setEditing(item); setEditOpen(true); }}
                onDelete={() => {
                  if (confirm(`Delete "${item.title}"?`)) deleteMut.mutate(item.id);
                }}
              />
            ))}
          </div>
        )}
      </div>

      <ResourceDetailModal
        open={!!detail}
        onClose={() => setDetail(null)}
        resource={detail}
        kind="API Prompt"
      />
      <ResourceEditModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={handleSave}
        initial={editing}
        title={editing ? 'Edit API Prompt' : 'New API Prompt'}
        fields={FIELDS}
      />
    </div>
  );
}