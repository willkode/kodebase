import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import CRMLayout from '@/components/crm/CRMLayout';
import StatusBadge from '@/components/crm/StatusBadge';
import { Users, Building2, Target, ShoppingCart, TrendingUp, Clock, AlertTriangle, ArrowRight, Plus, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import moment from 'moment';

export default function CRMDashboard() {
  const { data: contacts = [] } = useQuery({ queryKey: ['crm-contacts'], queryFn: () => base44.entities.CRMContact.list('-created_date', 50) });
  const { data: leads = [] } = useQuery({ queryKey: ['crm-leads'], queryFn: () => base44.entities.CRMLead.list('-created_date', 50) });
  const { data: orders = [] } = useQuery({ queryKey: ['crm-orders'], queryFn: () => base44.entities.CRMOrder.list('-created_date', 50) });
  const { data: companies = [] } = useQuery({ queryKey: ['crm-companies'], queryFn: () => base44.entities.CRMCompany.list('-created_date', 50) });
  const { data: interactions = [] } = useQuery({ queryKey: ['crm-interactions-recent'], queryFn: () => base44.entities.CRMInteraction.list('-created_date', 20) });

  const activeLeads = leads.filter(l => !['won', 'lost'].includes(l.stage));
  const hotLeads = leads.filter(l => l.temperature === 'hot' && !['won', 'lost'].includes(l.stage));
  const activeOrders = orders.filter(o => ['pending', 'in_progress'].includes(o.status));
  const totalPipelineValue = activeLeads.reduce((sum, l) => sum + (l.estimated_value || 0), 0);
  const recentContacts = contacts.slice(0, 5);
  const recentLeads = leads.slice(0, 5);
  const needsFollowup = interactions.filter(i => i.followup_required);

  const stats = [
    { label: 'Contacts', value: contacts.length, icon: Users, color: 'text-blue-400', link: '/crm/contacts' },
    { label: 'Companies', value: companies.length, icon: Building2, color: 'text-purple-400', link: '/crm/companies' },
    { label: 'Active Leads', value: activeLeads.length, icon: Target, color: 'text-amber-400', link: '/crm/leads' },
    { label: 'Active Orders', value: activeOrders.length, icon: ShoppingCart, color: 'text-green-400', link: '/crm/orders' },
    { label: 'Pipeline Value', value: `$${totalPipelineValue.toLocaleString()}`, icon: TrendingUp, color: 'text-emerald-400', link: '/crm/leads' },
    { label: 'Hot Leads', value: hotLeads.length, icon: AlertTriangle, color: 'text-red-400', link: '/crm/leads' },
  ];

  return (
    <CRMLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {stats.map(stat => {
            const Icon = stat.icon;
            return (
              <Link key={stat.label} to={stat.link} className="bg-[#111827] border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                  <span className="text-gray-500 text-xs font-medium">{stat.label}</span>
                </div>
                <div className="text-white text-xl font-bold">{stat.value}</div>
              </Link>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Contacts */}
          <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Recent Contacts</h3>
              <Link to="/crm/contacts" className="text-red-400 text-sm hover:text-red-300 flex items-center gap-1">View all <ArrowRight className="w-3 h-3" /></Link>
            </div>
            {recentContacts.length === 0 ? (
              <p className="text-gray-500 text-sm py-4">No contacts yet. Add your first contact to get started.</p>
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

          {/* Recent Leads */}
          <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Active Leads</h3>
              <Link to="/crm/leads" className="text-red-400 text-sm hover:text-red-300 flex items-center gap-1">View all <ArrowRight className="w-3 h-3" /></Link>
            </div>
            {recentLeads.length === 0 ? (
              <p className="text-gray-500 text-sm py-4">No leads yet.</p>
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

        {/* Needs Follow-up */}
        {needsFollowup.length > 0 && (
          <div className="bg-[#111827] border border-amber-800/50 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-amber-400" />
              <h3 className="text-white font-semibold">Needs Follow-up ({needsFollowup.length})</h3>
            </div>
            <div className="space-y-2">
              {needsFollowup.slice(0, 5).map(i => (
                <div key={i.id} className="flex items-start justify-between py-2 px-3 bg-amber-500/5 border border-amber-500/10 rounded-lg">
                  <div className="min-w-0">
                    <div className="text-white text-sm font-medium">{i.contact_name || 'Unknown'}</div>
                    <p className="text-gray-400 text-xs mt-0.5 line-clamp-1">{i.summary}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{moment(i.created_date).fromNow()}</p>
                  </div>
                  <StatusBadge value={i.type} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">
          <h3 className="text-white font-semibold mb-3">Quick Actions</h3>
          <div className="flex flex-wrap gap-2">
            <Link to="/crm/contacts"><Button size="sm" className="bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-600/30 gap-1"><Plus className="w-3 h-3" />New Contact</Button></Link>
            <Link to="/crm/leads"><Button size="sm" className="bg-amber-600/20 text-amber-400 hover:bg-amber-600/30 border border-amber-600/30 gap-1"><Plus className="w-3 h-3" />New Lead</Button></Link>
            <Link to="/crm/orders"><Button size="sm" className="bg-green-600/20 text-green-400 hover:bg-green-600/30 border border-green-600/30 gap-1"><Plus className="w-3 h-3" />New Order</Button></Link>
            <Link to="/crm/interactions"><Button size="sm" className="bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 border border-purple-600/30 gap-1"><Plus className="w-3 h-3" />Log Interaction</Button></Link>
          </div>
        </div>
      </div>
    </CRMLayout>
  );
}