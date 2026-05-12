import React, { useState, lazy, Suspense } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Bot } from "lucide-react";

const AgentChatPanel = lazy(() => import("@/components/agents/AgentChatPanel"));

/**
 * Floating launcher button + lazy chat panel.
 * Handles auth gate, role gate, and visibility rules.
 *
 * Props:
 *   - agentName (string, required) — Base44 agent config name
 *   - title (string)
 *   - subtitle (string)
 *   - greeting (string)
 *   - buttonLabel (string) — text on the launcher button
 *   - requireAuth (bool, default true) — hide for anonymous visitors
 *   - adminOnly (bool, default false) — only show to user.role === 'admin'
 *   - position (string, default 'bottom-right') — 'bottom-right' | 'bottom-left'
 */
export default function AgentFloatingLauncher({
  agentName,
  title,
  subtitle,
  greeting,
  buttonLabel = "Ask AI",
  requireAuth = true,
  adminOnly = false,
  position = "bottom-right",
}) {
  const [open, setOpen] = useState(false);

  const { data: user, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  if (isLoading) return null;
  if (requireAuth && !user) return null;
  if (adminOnly && user?.role !== "admin") return null;

  const positionClass =
    position === "bottom-left"
      ? "bottom-5 left-5"
      : "bottom-5 right-5";

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className={`fixed ${positionClass} z-50 inline-flex items-center gap-2 h-12 px-4 bg-red-600 hover:bg-red-500 text-white rounded-full shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all font-medium text-sm border border-red-500/40`}
          aria-label={buttonLabel}
        >
          <Bot className="w-4 h-4" />
          <span className="hidden sm:inline">{buttonLabel}</span>
        </button>
      )}

      {open && (
        <Suspense fallback={null}>
          <AgentChatPanel
            agentName={agentName}
            title={title}
            subtitle={subtitle}
            greeting={greeting}
            onClose={() => setOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}