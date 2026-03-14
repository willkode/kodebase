import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Check, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge';
import moment from 'moment';

export default function ActionDetailModal({ open, onClose, action, onDismiss }) {
  if (!action) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#111827] border-gray-800 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center justify-between">
            <span>{action.contact_name}</span>
            <button onClick={onClose} className="text-gray-500 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Title */}
          <div>
            <label className="text-gray-500 text-xs font-medium uppercase">Action</label>
            <p className="text-white mt-2 text-sm font-medium">{action.title}</p>
          </div>

          {/* Subtitle/Context */}
          {action.subtitle && (
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Context</label>
              <p className="text-gray-300 text-sm mt-2">{action.subtitle}</p>
            </div>
          )}

          {/* Status & Due Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Due</label>
              <div className="flex items-center gap-2 mt-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-gray-300 text-sm">{moment(action.date).format('MMM D, YYYY')}</span>
              </div>
            </div>
            {action.stage && (
              <div>
                <label className="text-gray-500 text-xs font-medium uppercase">Stage</label>
                <div className="mt-2"><StatusBadge value={action.stage} /></div>
              </div>
            )}
          </div>

          {/* Urgency & Value */}
          {(action.isOverdue || action.isDueToday || action.value) && (
            <div className="flex gap-2 flex-wrap">
              {action.isOverdue && (
                <div className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs font-medium">
                  🔴 Overdue
                </div>
              )}
              {action.isDueToday && (
                <div className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-400 text-xs font-medium">
                  ⚠️ Due Today
                </div>
              )}
              {action.value && (
                <div className="px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-xs font-medium">
                  ${action.value.toLocaleString()}
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          {onDismiss && (
            <div className="flex gap-2 pt-4 border-t border-gray-800">
              <Button
                onClick={() => { onDismiss(); onClose(); }}
                className="flex-1 bg-green-600/20 hover:bg-green-600/30 text-green-400 gap-2"
              >
                <Check className="w-4 h-4" /> Mark Complete
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}