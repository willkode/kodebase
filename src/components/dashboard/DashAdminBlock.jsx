import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Shield,
  Users,
  FileText,
  Mail,
  Heart,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const ADMIN_TOOLS = [
  {
    name: "CRM Dashboard",
    description: "Manage contacts, leads, and orders",
    href: "/crm",
    Icon: Users,
  },
  {
    name: "Admin Panel",
    description: "Site-wide content controls",
    href: createPageUrl("Admin"),
    Icon: Shield,
  },
  {
    name: "Blog Posts",
    description: "Create and manage articles",
    href: createPageUrl("AdminBlogPosts"),
    Icon: FileText,
  },
  {
    name: "Newsletter",
    description: "Send broadcasts to subscribers",
    href: "/admin/newsletter",
    Icon: Mail,
  },
  {
    name: "Feedback",
    description: "Review user feedback",
    href: "/admin/feedback",
    Icon: Heart,
  },
  {
    name: "Conversion Intel",
    description: "Funnels & page performance",
    href: "/admin/conversion-intelligence",
    Icon: TrendingUp,
  },
];

export default function DashAdminBlock() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-[10px] font-bold uppercase tracking-wider">
          <Shield className="w-3 h-3" /> Admin
        </span>
        <h2 className="font-h2v2 text-lg font-bold text-white">Admin Tools</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {ADMIN_TOOLS.map(({ name, description, href, Icon }) => (
          <Link key={name} to={href} className="block">
            <div className="group h-full p-4 rounded-xl bg-[#161b22] border border-gray-800 hover:border-red-500/40 transition-all">
              <div className="flex items-start justify-between mb-2">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-red-400" />
                </div>
                <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all" />
              </div>
              <h3 className="font-semibold text-white text-sm mb-0.5">
                {name}
              </h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                {description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}