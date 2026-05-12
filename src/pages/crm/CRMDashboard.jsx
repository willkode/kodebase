import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import CRMLayout from '@/components/crm/CRMLayout';
import DashboardKPIs from '@/components/crm/DashboardKPIs';
import DashboardPipelineChart from '@/components/crm/DashboardPipelineChart';
import DashboardConversionFunnel from '@/components/crm/DashboardConversionFunnel';
import DashboardAtRisk from '@/components/crm/DashboardAtRisk';
import DashboardActivityChart from '@/components/crm/DashboardActivityChart';
import StatusBadge from '@/components/crm/StatusBadge';
import { Plus, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import moment from 'moment';
import CRMActionQueueLauncher from '@/components/agents/launchers/CRMActionQueueLauncher';

export default function CRMDashboard() {
  const { data: contacts = [] } = useQuery({ queryKey: ['crm-contacts'], queryFn: () => base44.entities.CRMContact.list('-created_date', 200) });
  const { data: leads = [] } = useQuery({ queryKey: ['crm-leads'], queryFn: () => base44.entities.CRMLead.list('-created_date', 200) });
  const { data: orders = [] } = useQuery({ queryKey: ['crm-orders'], queryFn: () => base44.entities.CRMOrder.list('-created_date', 100) });
  const { data: companies = [] } = useQuery({ queryKey: ['crm-companies'], queryFn: () => base44.entities.CRMCompany.list('-created_date', 100) });
  const { data: interactions = [] } = useQuery({ queryKey: ['crm-interactions-all'], queryFn: () => base44.entities.CRMInteraction.list('-created_date', 200) });

  const needsFollowup = interactions.filter(i => i.followup_required);
  const recentContacts = contacts.slice(0, 5);
  const recentLeads = leads.filter(l => !['won', 'lost'].includes(l.stage)).slice(0, 5);

  return (
    <CRMLayout>
      <div className="space-y-6">
        {/* KPI Cards */}
        <DashboardKPIs contacts={contacts} leads={leads} orders={orders} interactions={interactions} />

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <DashboardPipelineChart leads={leads} />
          <DashboardActivityChart interactions={interactions} />
        </div>

        {/* Funnel + At-Risk Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <DashboardConversionFunnel leads={leads} />
          <DashboardAtRisk contacts={contacts} interactions={interactions} />
        </div>

        {/* Action Alert + Recent Lists */}
        {needsFollowup.length > 0 && (
          <div className="bg-[#111827] border border-amber-800/50 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <h3 className="text-white font-semibold">Pending Follow-ups ({needsFollowup.length})</h3>
              </div>
              <Link to="/crm/actions" className="text-red-400 text-sm hover:text-red-300 flex items-center gap-1">
                View queue <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {needsFollowup.slice(0, 4).map(i => (
                <div key={i.id} className="flex items-start justify-between py-2 px-3 bg-amber-500/5 border border-amber-500/10 rounded-lg">
                  <div className="min-w-0">
                    <Link to={`/crm/contacts/${i.contact_id}`} className="text-white text-sm font-medium hover:text-red-400 transition-colors">{i.contact_name || 'Unknown'}</Link>
                    <p className="text-gray-400 text-xs mt-0.5 line-clamp-1">{i.summary}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{moment(i.created_date).fromNow()}</p>
                  </div>
                  <StatusBadge value={i.type} />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Contacts */}
          <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Recent Contacts</h3>
              <Link to="/crm/contacts" className="text-red-400 text-sm hover:text-red-300 flex items-center gap-1">View all <ArrowRight className="w-3 h-3" /></Link>
            </div>
            {recentContacts.length === 0 ? (
              <p className="text-gray-500 text-sm py-4">No contacts yet.</p>
            ) : (
              <div className="space-y-3">
                {recentContacts.map(c => (
                  <Link key={c.id} to={`/crm/contacts/${c.id}`} className="flex items-center justify-between py-2 hover:bg-white/5 -mx-2 px-2 rounded-lg transition-colors">
                    <div>
                      <div className="text-white text-sm font-medium">{c.full_name || c.first_name}</div>
                      <div className="text-gray-500 text-xs">{c.company_name || c.email}</div>
                    </div>
                    <StatusBadge value={c.relationship_temperature} />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Active Leads */}
          <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Active Leads</h3>
              <Link to="/crm/pipeline" className="text-red-400 text-sm hover:text-red-300 flex items-center gap-1">Pipeline <ArrowRight className="w-3 h-3" /></Link>
            </div>
            {recentLeads.length === 0 ? (
              <p className="text-gray-500 text-sm py-4">No active leads.</p>
            ) : (
              <div className="space-y-3">
                {recentLeads.map(l => (
                  <div key={l.id} className="flex items-center justify-between py-2">
                    <div>
                      <div className="text-white text-sm font-medium">{l.contact_name || 'Unknown'}</div>
                      <div className="text-gray-500 text-xs">{l.service_of_interest}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {l.estimated_value && <span className="text-green-400 text-xs font-medium">${l.estimated_value.toLocaleString()}</span>}
                      <StatusBadge value={l.stage} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-3">Quick Actions</h3>
          <div className="flex flex-wrap gap-2">
            <Link to="/crm/contacts"><Button size="sm" className="bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-600/30 gap-1"><Plus className="w-3 h-3" />New Contact</Button></Link>
            <Link to="/crm/leads"><Button size="sm" className="bg-amber-600/20 text-amber-400 hover:bg-amber-600/30 border border-amber-600/30 gap-1"><Plus className="w-3 h-3" />New Lead</Button></Link>
            <Link to="/crm/orders"><Button size="sm" className="bg-green-600/20 text-green-400 hover:bg-green-600/30 border border-green-600/30 gap-1"><Plus className="w-3 h-3" />New Order</Button></Link>
            <Link to="/crm/interactions"><Button size="sm" className="bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 border border-purple-600/30 gap-1"><Plus className="w-3 h-3" />Log Interaction</Button></Link>
            <Link to="/crm/actions"><Button size="sm" className="bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-600/30 gap-1"><Zap className="w-3 h-3" />Action Queue</Button></Link>
          </div>
        </div>
      </div>
      <CRMActionQueueLauncher />
    </CRMLayout>
  );
}