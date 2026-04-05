import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const fieldConfigs = {
  blog: [
    { key: "title", label: "Title", type: "input" },
    { key: "slug", label: "Slug", type: "input" },
    { key: "excerpt", label: "Excerpt", type: "textarea" },
    { key: "categories", label: "Categories (comma separated)", type: "input", isArray: true },
    { key: "tags", label: "Tags (comma separated)", type: "input", isArray: true },
    { key: "featured_image", label: "Featured Image URL", type: "input" },
    { key: "author", label: "Author", type: "input" },
    { key: "read_time", label: "Read Time", type: "input" },
    { key: "status", label: "Status", type: "select", options: ["draft", "published"] },
  ],
  video: [
    { key: "title", label: "Title", type: "input" },
    { key: "youtube_url", label: "YouTube URL", type: "input" },
    { key: "category", label: "Category", type: "input" },
    { key: "tags", label: "Tags (comma separated)", type: "input", isArray: true },
    { key: "cover_image", label: "Cover Image URL", type: "input" },
    { key: "status", label: "Status", type: "select", options: ["draft", "published"] },
  ],
  event: [
    { key: "title", label: "Title", type: "input" },
    { key: "subtitle", label: "Subtitle", type: "input" },
    { key: "date", label: "Date", type: "input" },
    { key: "time", label: "Time", type: "input" },
    { key: "location", label: "Location", type: "input" },
    { key: "type", label: "Type", type: "select", options: ["Live Build", "Q&A", "Workshop", "Tutorial"] },
    { key: "status", label: "Status", type: "select", options: ["upcoming", "live", "completed", "cancelled"] },
  ],
  api_prompt: [
    { key: "title", label: "Title", type: "input" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "instructions", label: "Instructions", type: "textarea" },
    { key: "prompts", label: "Prompts", type: "textarea" },
    { key: "category", label: "Category", type: "input" },
    { key: "tags", label: "Tags (comma separated)", type: "input", isArray: true },
    { key: "is_featured", label: "Featured", type: "select", options: ["true", "false"] },
  ],
};

export default function ContentEditModal({ isOpen, onClose, item, type, onSave }) {
  const [formData, setFormData] = useState({});
  const fields = fieldConfigs[type || "blog"] || [];

  useEffect(() => {
    if (item) {
      const data = { ...item };
      fields.forEach(f => {
        if (f.isArray && Array.isArray(data[f.key])) {
          data[f.key] = data[f.key].join(", ");
        }
      });
      setFormData(data);
    }
  }, [item]);

  if (!isOpen || !item || !type) return null;

  const handleSave = () => {
    const cleaned = { ...formData };
    fields.forEach(f => {
      if (f.isArray && typeof cleaned[f.key] === "string") {
        cleaned[f.key] = cleaned[f.key].split(",").map(s => s.trim()).filter(Boolean);
      }
      if (f.key === "is_featured") {
        cleaned[f.key] = cleaned[f.key] === "true" || cleaned[f.key] === true;
      }
    });
    onSave(cleaned);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d1117] border-gray-800 text-white sm:max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-white">Edit {type === "api_prompt" ? "API Prompt" : (type || "").charAt(0).toUpperCase() + (type || "").slice(1)}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="text-sm text-gray-300 mb-1 block">{field.label}</label>
              {field.type === "input" && (
                <Input
                  value={formData[field.key] || ""}
                  onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  className="bg-[#161b22] border-gray-700 text-white"
                />
              )}
              {field.type === "textarea" && (
                <Textarea
                  value={formData[field.key] || ""}
                  onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  className="bg-[#161b22] border-gray-700 text-white min-h-[80px]"
                />
              )}
              {field.type === "select" && (
                <Select value={String(formData[field.key] || "")} onValueChange={(v) => setFormData({ ...formData, [field.key]: v })}>
                  <SelectTrigger className="bg-[#161b22] border-gray-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#161b22] border-gray-700">
                    {field.options.map((opt) => (
                      <SelectItem key={opt} value={opt} className="text-white">{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          ))}
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-800">
            <Button variant="outline" onClick={onClose} className="border-gray-700 text-gray-300 bg-transparent hover:bg-white/5">Cancel</Button>
            <Button onClick={handleSave} className="bg-red-600 hover:bg-red-700 text-white">Save Changes</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}