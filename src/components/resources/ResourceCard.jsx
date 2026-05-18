import React from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Eye } from 'lucide-react';

export default function ResourceCard({
  title,
  category,
  description,
  tags = [],
  primaryLabel = 'View',
  PrimaryIcon = Eye,
  onPrimary,
  secondaryHref,
  secondaryLabel,
  isAdmin,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-5 flex flex-col hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-base font-semibold text-white leading-snug">{title}</h3>
        {category && (
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider bg-red-500/10 text-red-300 border border-red-500/30 px-2 py-1 rounded-full">
            {category}
          </span>
        )}
      </div>
      {description && (
        <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-3 flex-1">
          {description}
        </p>
      )}
      {Array.isArray(tags) && tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.slice(0, 4).map((t) => (
            <span key={t} className="text-[11px] text-gray-400 bg-gray-800/80 px-2 py-0.5 rounded">
              {t}
            </span>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-2 mt-auto">
        <Button
          size="sm"
          onClick={onPrimary}
          className="bg-red-600 hover:bg-red-700 text-white"
        >
          <PrimaryIcon className="w-4 h-4 mr-1.5" />
          {primaryLabel}
        </Button>
        {secondaryHref && (
          <a href={secondaryHref} target="_blank" rel="noopener noreferrer">
            <Button
              size="sm"
              variant="outline"
              className="border-gray-700 text-gray-200 bg-transparent hover:bg-white/5"
            >
              <ExternalLink className="w-4 h-4 mr-1.5" />
              {secondaryLabel || 'Open'}
            </Button>
          </a>
        )}
        {isAdmin && (
          <>
            <Button
              size="sm"
              variant="outline"
              onClick={onEdit}
              className="border-gray-700 text-gray-200 bg-transparent hover:bg-white/5 ml-auto"
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onDelete}
              className="border-red-500/40 text-red-300 bg-transparent hover:bg-red-500/10"
            >
              Delete
            </Button>
          </>
        )}
      </div>
    </div>
  );
}