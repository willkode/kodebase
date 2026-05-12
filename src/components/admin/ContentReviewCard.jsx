import React from "react";
import { CheckCircle2, XCircle, Clock, Eye, Pencil, Trash2, ExternalLink, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ContentReviewCard({ item, type, onApprove, onReject, onDelete, onEdit, onApproveSchedule }) {
  const statusColors = {
    draft: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    published: "bg-green-500/20 text-green-300 border-green-500/30",
    upcoming: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    completed: "bg-gray-500/20 text-gray-400 border-gray-500/30",
    cancelled: "bg-red-500/20 text-red-300 border-red-500/30",
  };

  const getTitle = () => item.title || item.page_name || "Untitled";
  const getStatus = () => item.status || "draft";
  const getSubtitle = () => {
    if (type === "blog") return item.excerpt || item.categories?.join(", ") || "No excerpt";
    if (type === "video") return item.category || "No category";
    if (type === "event") return `${item.date || "No date"} • ${item.time || "No time"} • ${item.location || "YouTube Live"}`;
    if (type === "api_prompt") return item.category || "No category";
    return "";
  };
  const getImage = () => item.featured_image || item.cover_image || item.image || item.featured_image_url || null;

  const status = getStatus();
  const isDraft = status === "draft";

  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-colors">
      {/* Image preview */}
      {getImage() && (
        <div className="h-32 bg-gray-900 overflow-hidden">
          <img src={getImage()} alt={getTitle()} className="w-full h-full object-cover opacity-80" />
        </div>
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-white font-semibold text-sm line-clamp-2 flex-1">{getTitle()}</h3>
          <Badge className={`text-xs shrink-0 ${statusColors[status] || statusColors.draft}`}>
            {status}
          </Badge>
        </div>

        {/* Subtitle */}
        <p className="text-gray-400 text-xs mb-3 line-clamp-2">{getSubtitle()}</p>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
          {item.author && <span>By {item.author}</span>}
          {item.read_time && <span>{item.read_time}</span>}
          {item.created_date && (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {new Date(item.created_date).toLocaleDateString()}
            </span>
          )}
        </div>

        {/* Tags */}
        {item.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {item.tags.slice(0, 3).map((tag, i) => (
              <span key={i} className="text-xs bg-white/5 text-gray-400 px-2 py-0.5 rounded-full">{tag}</span>
            ))}
            {item.tags.length > 3 && (
              <span className="text-xs text-gray-500">+{item.tags.length - 3}</span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {isDraft && type === "blog" && onApproveSchedule && (
            <Button
              size="sm"
              onClick={() => onApproveSchedule(item)}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-xs h-8"
              title="Approve & auto-schedule into next open slot"
            >
              <CalendarClock className="w-3.5 h-3.5 mr-1" />
              Approve & Schedule
            </Button>
          )}
          {isDraft && (
            <Button
              size="sm"
              onClick={() => onApprove(item)}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs h-8"
            >
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Publish
            </Button>
          )}
          {!isDraft && status === "published" && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onReject(item)}
              className="flex-1 border-yellow-600/50 text-yellow-400 hover:bg-yellow-600/10 text-xs h-8 bg-transparent"
            >
              <XCircle className="w-3.5 h-3.5 mr-1" />
              Unpublish
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => onEdit(item)}
            className="border-gray-700 text-gray-300 hover:bg-white/5 text-xs h-8 bg-transparent"
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDelete(item)}
            className="border-gray-700 text-red-400 hover:bg-red-600/10 text-xs h-8 bg-transparent"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}