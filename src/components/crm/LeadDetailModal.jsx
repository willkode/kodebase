import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Edit2, Trash2, TrendingUp } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function LeadDetailModal({ open, onClose, lead, onEdit, onDelete }) {
  if (!lead) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#111827] border-gray-800 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center justify-between">
            <span>{lead.contact_name}</span>
            <button onClick={onClose} className="text-gray-500 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Service Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Service Interest</label>
              <p className="text-white mt-1 font-medium">{lead.service_of_interest}</p>
            </div>
            {lead.company_name && (
              <div>
                <label className="text-gray-500 text-xs font-medium uppercase">Company</label>
                <p className="text-gray-300 mt-1">{lead.company_name}</p>
              </div>
            )}
          </div>

          {/* Lead Metadata */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Stage</label>
              <div className="mt-2"><StatusBadge value={lead.stage} /></div>
            </div>
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Type</label>
              <div className="mt-2"><StatusBadge value={lead.lead_type} /></div>
            </div>
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Temperature</label>
              <div className="mt-2"><StatusBadge value={lead.temperature} /></div>
            </div>
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Estimated Value</label>
              <p className="text-green-400 font-medium mt-1">{lead.estimated_value ? `$${lead.estimated_value.toLocaleString()}` : '—'}</p>
            </div>
          </div>

          {/* Additional Info */}
          {lead.next_action && (
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Next Action</label>
              <p className="text-gray-300 text-sm mt-2">{lead.next_action}</p>
            </div>
          )}

          {lead.notes && (
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Notes</label>
              <p className="text-gray-300 text-sm mt-2 whitespace-pre-wrap">{lead.notes}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t border-gray-800">
            <Button
              onClick={() => { onEdit(); onClose(); }}
              className="flex-1 bg-gray-800 hover:bg-gray-700 text-white gap-2"
            >
              <Edit2 className="w-4 h-4" /> Edit
            </Button>
            <Button
              onClick={() => { if (confirm('Delete lead?')) { onDelete(); onClose(); } }}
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