import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Settings, LogOut, Shield } from "lucide-react";

export default function DashIdentityBar({ user, onLogout }) {
  const initial = user?.full_name?.charAt(0) || user?.email?.charAt(0) || "U";
  const firstName = user?.full_name?.split(" ")[0] || "Builder";
  const isAdmin = user?.role === "admin";

  return (
    <div className="border-b border-gray-800/50 bg-[#0a0e17]/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        {/* Identity */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-300 font-bold text-base shrink-0">
            {initial}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-h2v2 text-base md:text-lg font-bold text-white truncate">
                Welcome back, {firstName}
              </h1>
              {isAdmin && (
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-red-500/15 text-red-300 border border-red-500/30">
                  <Shield className="w-2.5 h-2.5" /> Admin
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {isAdmin && (
            <Link to={createPageUrl("Admin")} aria-label="Admin Panel">
              <Button
                variant="outline"
                size="sm"
                className="border-red-500/40 text-red-300 hover:bg-red-500/10 hover:text-red-200 bg-transparent"
              >
                <Shield className="w-4 h-4" />
              </Button>
            </Link>
          )}
          <Link to={createPageUrl("Settings")} aria-label="Settings">
            <Button
              variant="outline"
              size="sm"
              className="border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white bg-transparent"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
            aria-label="Logout"
            className="border-gray-700 text-gray-300 hover:bg-white/5 hover:text-white bg-transparent"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}