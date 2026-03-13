import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from '@/components/crm/StatusBadge';
import { AlertTriangle, Clock } from 'lucide-react';
import moment from 'moment';

export default function DashboardAtRisk({ contacts, interactions }) {
  // Find contacts going cold: no interaction in 14+ days or temperature already drifting/cold/at_risk
  const atRisk = contacts
    .map(c => {
      const contactInteractions = interactions.filter(i => i.contact_id === c.id);
      const lastInteraction = contactInteractions.length > 0
        ? contactInteractions.reduce((latest, i) => new Date(i.created_date) > new Date(latest.created_date) ? i : latest)
        : null;
      const daysSince = lastInteraction
        ? moment().diff(moment(lastInteraction.created_date), 'days')
        : c.last_contact_date
          ? moment().diff(moment(c.last_contact_date), 'days')
          : 999;

      const isColdTemp = ['cold', 'at_risk', 'drifting', 'stalled'].includes(c.relationship_temperature);
      const isStale = daysSince >= 14;

      return { ...c, daysSince, lastInteraction, isAtRisk: isColdTemp || isStale };
    })
    .filter(c => c.isAtRisk)
    .sort((a, b) => b.daysSince - a.daysSince)
    .slice(0, 6);

  if (atRisk.length === 0) {
    return (
      <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h3 className="text-white font-semibold">At-Risk Contacts</h3>
        </div>
        <p className="text-gray-600 text-sm py-4 text-center">All contacts are in good standing.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#111827] border border-amber-800/30 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-4 h-4 text-amber-400" />
        <h3 className="text-white font-semibold">At-Risk Contacts</h3>
        <span className="text-gray-500 text-xs bg-gray-800 px-2 py-0.5 rounded-full ml-auto">{atRisk.length}</span>
      </div>
      <div className="space-y-2">
        {atRisk.map(c => (
          <Link
            key={c.id}
            to={`/crm/contacts/${c.id}`}
            className="flex items-center justify-between py-2 px-3 bg-white/[0.02] hover:bg-white/5 rounded-lg transition-colors"
          >
            <div className="min-w-0">
              <div className="text-white text-sm font-medium">{c.full_name || c.first_name}</div>
              <div className="text-gray-500 text-xs flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3" />
                {c.daysSince < 999 ? `${c.daysSince}d since last contact` : 'Never contacted'}
              </div>
            </div>
            <StatusBadge value={c.relationship_temperature} />
          </Link>
        ))}
      </div>
    </div>
  );
}