import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

// Generic edit modal used by Agent Kits and MCP Servers (and optionally API Prompts).
// `fields` is an array of { key, label, type: 'text'|'textarea'|'tags', required?: boolean }
export default function ResourceEditModal({ open, onClose, onSave, initial, title, fields }) {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (open) {
      const seed = {};
      for (const f of fields) {
        seed[f.key] = initial?.[f.key] ?? (f.type === 'tags' ? [] : '');
      }
      setForm(seed);
    }
  }, [open, initial, fields]);

  const handleChange = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form };
    for (const f of fields) {
      if (f.type === 'tags' && typeof payload[f.key] === 'string') {
        payload[f.key] = payload[f.key].split(',').map((s) => s.trim()).filter(Boolean);
      }
    }
    onSave(payload);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="bg-[#111827] border-gray-800 text-white max-w-xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl text-white">{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((f) => {
            const tagsValue = Array.isArray(form[f.key]) ? form[f.key].join(', ') : (form[f.key] || '');
            return (
              <div key={f.key}>
                <label className="text-sm font-medium mb-1.5 block text-gray-200">{f.label}</label>
                {f.type === 'textarea' ? (
                  <Textarea
                    value={form[f.key] || ''}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    rows={f.rows || 5}
                    required={f.required}
                    className="bg-[#0d1117] border-gray-800 text-white"
                  />
                ) : f.type === 'tags' ? (
                  <Input
                    value={tagsValue}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    placeholder="comma, separated, tags"
                    className="bg-[#0d1117] border-gray-800 text-white"
                  />
                ) : (
                  <Input
                    value={form[f.key] || ''}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    required={f.required}
                    type={f.type === 'url' ? 'url' : 'text'}
                    className="bg-[#0d1117] border-gray-800 text-white"
                  />
                )}
              </div>
            );
          })}
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-gray-700 text-gray-200 bg-transparent hover:bg-white/5"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white">
              Save
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}