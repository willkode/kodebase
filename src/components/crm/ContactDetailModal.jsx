import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Building2, X, Edit2, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ContactDetailModal({ open, onClose, contact, onEdit, onDelete }) {
  if (!contact) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#111827] border-gray-800 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center justify-between">
            <span>{contact.full_name || contact.first_name}</span>
            <button onClick={onClose} className="text-gray-500 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Name</label>
              <p className="text-white font-medium mt-1">{contact.full_name || `${contact.first_name} ${contact.last_name}`}</p>
            </div>
            {contact.title && (
              <div>
                <label className="text-gray-500 text-xs font-medium uppercase">Title</label>
                <p className="text-white mt-1">{contact.title}</p>
              </div>
            )}
          </div>

          {/* Contact Methods */}
          <div className="space-y-3">
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors group">
                <Mail className="w-4 h-4 text-gray-400 group-hover:text-blue-400" />
                <div className="flex-1 min-w-0">
                  <p className="text-gray-500 text-xs">Email</p>
                  <p className="text-white text-sm truncate">{contact.email}</p>
                </div>
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone}`} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors group">
                <Phone className="w-4 h-4 text-gray-400 group-hover:text-green-400" />
                <div className="flex-1 min-w-0">
                  <p className="text-gray-500 text-xs">Phone</p>
                  <p className="text-white text-sm">{contact.phone}</p>
                </div>
              </a>
            )}
            {contact.company_name && (
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                <Building2 className="w-4 h-4 text-gray-400" />
                <div className="flex-1 min-w-0">
                  <p className="text-gray-500 text-xs">Company</p>
                  <p className="text-white text-sm">{contact.company_name}</p>
                </div>
              </div>
            )}
          </div>

          {/* Status & Metadata */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Status</label>
              <div className="mt-2"><StatusBadge value={contact.status} /></div>
            </div>
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Temperature</label>
              <div className="mt-2"><StatusBadge value={contact.relationship_temperature} /></div>
            </div>
          </div>

          {contact.notes && (
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Notes</label>
              <p className="text-gray-300 text-sm mt-2 whitespace-pre-wrap">{contact.notes}</p>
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
              onClick={() => { if (confirm('Delete contact?')) { onDelete(); onClose(); } }}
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