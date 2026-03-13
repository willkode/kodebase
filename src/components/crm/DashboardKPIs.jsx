import React from 'react';
import { TrendingUp, Target, DollarSign, Users, Percent, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardKPIs({ contacts, leads, orders, interactions }) {
  const totalContacts = contacts.length;
  const activeLeads = leads.filter(l => !['won', 'lost'].includes(l.stage));
  const wonLeads = leads.filter(l => l.stage === 'won');
  const lostLeads = leads.filter(l => l.stage === 'lost');
  const totalPipeline = activeLeads.reduce((s, l) => s + (l.estimated_value || 0), 0);
  const wonValue = wonLeads.reduce((s, l) => s + (l.estimated_value || 0), 0);
  const avgDealSize = wonLeads.length > 0 ? Math.round(wonValue / wonLeads.length) : 0;
  const closedLeads = wonLeads.length + lostLeads.length;
  const conversionRate = closedLeads > 0 ? Math.round((wonLeads.length / closedLeads) * 100) : 0;
  const activeOrders = orders.filter(o => ['pending', 'in_progress'].includes(o.status));

  const kpis = [
    { label: 'Contacts', value: totalContacts, icon: Users, color: 'text-blue-400', bgColor: 'bg-blue-500/10 border-blue-500/20', link: '/crm/contacts' },
    { label: 'Pipeline', value: `$${totalPipeline.toLocaleString()}`, icon: TrendingUp, color: 'text-emerald-400', bgColor: 'bg-emerald-500/10 border-emerald-500/20', link: '/crm/pipeline' },
    { label: 'Active Leads', value: activeLeads.length, icon: Target, color: 'text-amber-400', bgColor: 'bg-amber-500/10 border-amber-500/20', link: '/crm/leads' },
    { label: 'Win Rate', value: `${conversionRate}%`, icon: Percent, color: 'text-green-400', bgColor: 'bg-green-500/10 border-green-500/20', link: '/crm/pipeline' },
    { label: 'Avg Deal', value: avgDealSize > 0 ? `$${avgDealSize.toLocaleString()}` : '—', icon: DollarSign, color: 'text-purple-400', bgColor: 'bg-purple-500/10 border-purple-500/20', link: '/crm/leads' },
    { label: 'Active Orders', value: activeOrders.length, icon: Clock, color: 'text-cyan-400', bgColor: 'bg-cyan-500/10 border-cyan-500/20', link: '/crm/orders' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {kpis.map(kpi => {
        const Icon = kpi.icon;
        return (
          <Link
            key={kpi.label}
            to={kpi.link}
            className={`border rounded-xl p-4 hover:border-gray-600 transition-colors ${kpi.bgColor}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon className={`w-4 h-4 ${kpi.color}`} />
              <span className="text-gray-400 text-xs font-medium">{kpi.label}</span>
            </div>
            <div className="text-white text-xl font-bold">{kpi.value}</div>
          </Link>
        );
      })}
    </div>
  );
}