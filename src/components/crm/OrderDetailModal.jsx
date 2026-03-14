import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Edit2, Trash2, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge';
import moment from 'moment';

export default function OrderDetailModal({ open, onClose, order, onEdit, onDelete }) {
  if (!order) return null;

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
          {/* Contact & Company */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-500 text-xs font-medium uppercase">Contact</label>
              <p className="text-white font-medium mt-1">{order.contact_name}</p>
            </div>
            {order.company_name && (
              <div>
                <label className="text-gray-500 text-xs font-medium uppercase">Company</label>
                <p className="text-gray-300 mt-1">{order.company_name}</p>
              </div>
            )}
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