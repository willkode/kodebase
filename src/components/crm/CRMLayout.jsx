import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, Target, ShoppingCart, MessageSquare, ArrowLeft, Columns3, Zap } from 'lucide-react';
import NoIndex from '@/components/seo/NoIndex';

const navItems = [
  { name: 'Dashboard', path: '/crm', icon: LayoutDashboard },
  { name: 'Contacts', path: '/crm/contacts', icon: Users },
  { name: 'Companies', path: '/crm/companies', icon: Building2 },
  { name: 'Pipeline', path: '/crm/pipeline', icon: Columns3 },
  { name: 'Leads', path: '/crm/leads', icon: Target },
  { name: 'Orders', path: '/crm/orders', icon: ShoppingCart },
  { name: 'Actions', path: '/crm/actions', icon: Zap },
  { name: 'Interactions', path: '/crm/interactions', icon: MessageSquare },
];

export default function CRMLayout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#0a0e17]">
      <NoIndex />
      {/* Top bar */}
      <div className="border-b border-gray-800 bg-[#0d1220]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-4">
              <Link to="/Dashboard" className="text-gray-500 hover:text-gray-300 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <h1 className="text-white font-bold text-lg tracking-tight">CRM</h1>
            </div>
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || 
                  (item.path !== '/crm' && location.pathname.startsWith(item.path));
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-red-600/20 text-red-400' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
          {/* Mobile nav */}
          <nav className="md:hidden flex items-center gap-1 pb-2 overflow-x-auto scrollbar-hide">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || 
                (item.path !== '/crm' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive 
                      ? 'bg-red-600/20 text-red-400' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        {children}
      </div>
    </div>
  );
}