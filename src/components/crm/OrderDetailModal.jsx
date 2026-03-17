import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Edit2, Trash2, Calendar, Mail, Phone, MapPin, Briefcase, MessageCircle, User } from 'lucide-react';
import StatusBadge from './StatusBadge';
import moment from 'moment';

export default function OrderDetailModal({ open, onClose, order, contacts = [], onEdit, onDelete }) {
  if (!order) return null;

  const contact = order.contact_id ? contacts.find(c => c.id === order.contact_id) : null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#111827] border-gray-800 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center justify-between">
            <span>{order.service}</span>
            <button onClick={onClose} className="text-gray-500 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Contact Details */}
          <div className="bg-[#0d1117] border border-gray-800 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center">
                <User className="w-4 h-4 text-gray-400" />
              </div>
              <div>
                <p className="text-white font-medium">{contact?.full_name || order.contact_name || 'Unknown'}</p>
                {contact?.title && <p className="text-gray-500 text-xs">{contact.title}</p>}
              </div>
              {order.company_name && (
                <span className="ml-auto text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">{order.company_name}</span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {contact?.email && (
                <div className="flex items-center gap-2 text-gray-300">
                  <Mail className="w-3.5 h-3.5 text-gray-500" />
                  <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors truncate">{contact.email}</a>
                </div>
              )}
              {contact?.phone && (
                <div className="flex items-center gap-2 text-gray-300">
                  <Phone className="w-3.5 h-3.5 text-gray-500" />
                  <a href={`tel:${contact.phone}`} className="hover:text-white transition-colors">{contact.phone}</a>
                </div>
              )}
              {(contact?.city || contact?.country) && (
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin className="w-3.5 h-3.5 text-gray-500" />
                  <span>{[contact.city, contact.country].filter(Boolean).join(', ')}</span>
                </div>
              )}
              {contact?.preferred_contact_method && (
                <div className="flex items-center gap-2 text-gray-300">
                  <MessageCircle className="w-3.5 h-3.5 text-gray-500" />
                  <span className="capitalize">Prefers {contact.preferred_contact_method}</span>
                </div>
              )}
              {contact?.timezone && (
                <div className="flex items-center gap-2 text-gray-400 text-xs col-span-2">
                  <span>Timezone: {contact.timezone}</span>
                </div>
              )}
            </div>
          </div>

          {/* Order Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Type</label>
              <p className="text-gray-300 mt-1">{order.order_type || '—'}</p>
            </div>
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Status</label>
              <div className="mt-2"><StatusBadge value={order.status} /></div>
            </div>
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Value</label>
              <p className="text-green-400 font-medium mt-1">${order.value?.toLocaleString() || '0'}</p>
            </div>
            {order.delivery_date && (
              <div>
                <label className="text-gray-500 text-xs font-medium uppercase">Delivery Date</label>
                <p className="text-gray-300 mt-1 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {moment(order.delivery_date).format('MMM D, YYYY')}
                </p>
              </div>
            )}
          </div>

          {/* Fulfillment Stage */}
          {order.fulfillment_stage && (
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Fulfillment Stage</label>
              <p className="text-gray-300 mt-1">{order.fulfillment_stage}</p>
            </div>
          )}

          {/* Promises & Notes */}
          {order.promises_made && (
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Promises Made</label>
              <p className="text-gray-300 text-sm mt-2 whitespace-pre-wrap">{order.promises_made}</p>
            </div>
          )}

          {order.notes && (
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Notes</label>
              <p className="text-gray-300 text-sm mt-2 whitespace-pre-wrap">{order.notes}</p>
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
              onClick={() => { if (confirm('Delete order?')) { onDelete(); onClose(); } }}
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