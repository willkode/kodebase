import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Trash2, Star } from 'lucide-react';
import StatusBadge from './StatusBadge';
import moment from 'moment';

export default function InteractionDetailModal({ open, onClose, interaction, onDelete }) {
  if (!interaction) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#111827] border-gray-800 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center justify-between">
            <span>{interaction.contact_name}</span>
            <button onClick={onClose} className="text-gray-500 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Summary */}
          <div>
            <label className="text-gray-500 text-xs font-medium uppercase">Summary</label>
            <p className="text-white mt-2 text-sm leading-relaxed">{interaction.summary}</p>
          </div>

          {/* Type & Sentiment */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Type</label>
              <div className="mt-2"><StatusBadge value={interaction.type} /></div>
            </div>
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Sentiment</label>
              <div className="mt-2"><StatusBadge value={interaction.sentiment} /></div>
            </div>
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Date</label>
              <p className="text-gray-300 text-sm mt-2">{moment(interaction.created_date).format('MMM D, YYYY h:mm A')}</p>
            </div>
          </div>

          {/* Outcome */}
          {interaction.outcome && (
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Outcome</label>
              <p className="text-gray-300 text-sm mt-2">{interaction.outcome}</p>
            </div>
          )}

          {/* Flags */}
          {(interaction.is_meaningful || interaction.followup_required) && (
            <div className="flex gap-2">
              {interaction.is_meaningful && (
                <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-amber-400 text-sm font-medium">Meaningful Interaction</span>
                </div>
              )}
              {interaction.followup_required && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                  <span className="text-red-400 text-sm font-medium">⚡ Follow-up Needed</span>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t border-gray-800">
            <Button
              onClick={() => { if (confirm('Delete interaction?')) { onDelete(); onClose(); } }}
              className="flex-1 bg-red-600/20 hover:bg-red-600/30 text-red-400 gap-2"
            >
              <Trash2 className="w-4 h-4" /> Delete
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}