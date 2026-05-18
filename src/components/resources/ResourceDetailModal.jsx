import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

export default function ResourceDetailModal({ open, onClose, resource, kind }) {
  if (!resource) return null;
  const title = resource.title || resource.name;
  const body = resource.instructions || resource.detailed_info || resource.description || '';
  const link = resource.url || resource.link || '';

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="bg-[#111827] border-gray-800 text-white max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            {resource.category && (
              <span className="text-[10px] font-bold uppercase tracking-wider bg-red-500/10 text-red-300 border border-red-500/30 px-2 py-1 rounded-full">
                {resource.category}
              </span>
            )}
            {kind && (
              <span className="text-[10px] font-bold uppercase tracking-wider bg-gray-800 text-gray-300 px-2 py-1 rounded-full">
                {kind}
              </span>
            )}
          </div>
          <DialogTitle className="text-xl text-white">{title}</DialogTitle>
        </DialogHeader>

        {resource.description && (resource.instructions || resource.detailed_info) && (
          <p className="text-sm text-gray-400 leading-relaxed">{resource.description}</p>
        )}

        <div className="text-sm text-gray-300 leading-relaxed prose prose-invert prose-sm max-w-none">
          <ReactMarkdown>{body}</ReactMarkdown>
        </div>

        {Array.isArray(resource.tags) && resource.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {resource.tags.map((t) => (
              <span key={t} className="text-[11px] text-gray-400 bg-gray-800/80 px-2 py-0.5 rounded">
                {t}
              </span>
            ))}
          </div>
        )}

        {link && (
          <div className="pt-2">
            <a href={link} target="_blank" rel="noopener noreferrer">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <ExternalLink className="w-4 h-4 mr-2" />
                Open Resource
              </Button>
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}