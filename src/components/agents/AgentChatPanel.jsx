import React, { useState, useEffect, useRef, useCallback } from "react";
import { base44 } from "@/api/base44Client";
import { Send, X, Loader2, Bot, RotateCcw } from "lucide-react";
import ReactMarkdown from "react-markdown";

/**
 * Shared in-app agent chat panel.
 * Slide-in panel from the right. Matches KodeBase dark theme.
 * Props:
 *   - agentName (string, required) — Base44 agent config filename without .json
 *   - title (string) — header title
 *   - subtitle (string) — header subtitle
 *   - greeting (string) — first assistant message shown before any conversation exists
 *   - onClose (fn)
 */
export default function AgentChatPanel({
  agentName,
  title = "AI Assistant",
  subtitle,
  greeting,
  onClose,
}) {
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);
  const unsubRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Create conversation on mount
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const conv = await base44.agents.createConversation({
          agent_name: agentName,
          metadata: { name: `${title} session`, started_from: "in_app_panel" },
        });
        if (cancelled) return;
        setConversation(conv);
        setMessages(conv.messages || []);
        setInitializing(false);

        // Subscribe to live updates
        const unsub = base44.agents.subscribeToConversation(conv.id, (data) => {
          if (data?.messages) setMessages(data.messages);
        });
        unsubRef.current = unsub;
      } catch (err) {
        if (cancelled) return;
        setError(err?.message || "Failed to start conversation.");
        setInitializing(false);
      }
    })();

    return () => {
      cancelled = true;
      if (unsubRef.current) {
        try { unsubRef.current(); } catch { /* ignore */ }
      }
    };
  }, [agentName, title]);

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text || !conversation || sending) return;
    setSending(true);
    setError(null);
    try {
      await base44.agents.addMessage(conversation, { role: "user", content: text });
      setInput("");
    } catch (err) {
      setError(err?.message || "Failed to send message.");
    } finally {
      setSending(false);
    }
  }, [input, conversation, sending]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = async () => {
    if (unsubRef.current) {
      try { unsubRef.current(); } catch { /* ignore */ }
      unsubRef.current = null;
    }
    setInitializing(true);
    setMessages([]);
    setConversation(null);
    setError(null);
    try {
      const conv = await base44.agents.createConversation({
        agent_name: agentName,
        metadata: { name: `${title} session`, started_from: "in_app_panel" },
      });
      setConversation(conv);
      setMessages(conv.messages || []);
      const unsub = base44.agents.subscribeToConversation(conv.id, (data) => {
        if (data?.messages) setMessages(data.messages);
      });
      unsubRef.current = unsub;
    } catch (err) {
      setError(err?.message || "Failed to start a new conversation.");
    } finally {
      setInitializing(false);
    }
  };

  // Show greeting if no real messages yet
  const displayMessages =
    messages.length === 0 && greeting
      ? [{ role: "assistant", content: greeting, _placeholder: true }]
      : messages;

  return (
    <div className="fixed inset-0 z-[100] flex">
      {/* Overlay — click to close */}
      <div
        className="flex-1 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close chat"
      />

      {/* Panel */}
      <aside className="w-full sm:w-[420px] md:w-[460px] bg-[#0d1117] border-l border-gray-800 flex flex-col shadow-2xl">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-[#0a0e17]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-red-400" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-white truncate">{title}</h2>
              {subtitle && <p className="text-xs text-gray-400 truncate">{subtitle}</p>}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handleReset}
              disabled={initializing || sending}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg disabled:opacity-50 transition-colors"
              title="Start new conversation"
              aria-label="Start new conversation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {initializing && (
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              Starting conversation…
            </div>
          )}

          {!initializing && error && (
            <div className="text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg p-3">
              {error}
            </div>
          )}

          {!initializing && displayMessages.map((m, idx) => (
            <MessageRow key={m.id || idx} message={m} />
          ))}
        </div>

        {/* Composer */}
        <div className="border-t border-gray-800 bg-[#0a0e17] p-3">
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message…"
              rows={2}
              disabled={initializing || sending}
              className="flex-1 resize-none bg-[#161b22] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 disabled:opacity-60"
            />
            <button
              onClick={handleSend}
              disabled={initializing || sending || !input.trim()}
              className="h-[42px] px-3 bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium text-sm flex items-center gap-1.5 transition-colors"
              aria-label="Send"
            >
              {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </div>
          <p className="mt-1.5 text-[10px] text-gray-500 px-1">
            Press Enter to send · Shift+Enter for new line
          </p>
        </div>
      </aside>
    </div>
  );
}

function MessageRow({ message }) {
  const isUser = message.role === "user";

  // Tool call rendering
  if (!isUser && message.tool_calls?.length > 0 && !message.content) {
    return (
      <div className="space-y-1.5">
        {message.tool_calls.map((tc, idx) => (
          <ToolCallChip key={idx} toolCall={tc} />
        ))}
      </div>
    );
  }

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[88%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
          isUser
            ? "bg-red-600 text-white"
            : "bg-[#161b22] border border-gray-800 text-gray-100"
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="prose prose-sm prose-invert max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
            <ReactMarkdown
              components={{
                a: ({ children, ...props }) => (
                  <a
                    {...props}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-300 underline underline-offset-2 hover:text-red-200"
                  >
                    {children}
                  </a>
                ),
                code: ({ inline, children, ...props }) =>
                  inline ? (
                    <code className="px-1 py-0.5 rounded bg-black/30 text-red-300 text-xs">
                      {children}
                    </code>
                  ) : (
                    <pre className="bg-black/40 border border-gray-800 rounded-lg p-2.5 overflow-x-auto text-xs my-2">
                      <code {...props}>{children}</code>
                    </pre>
                  ),
                p: ({ children }) => <p className="my-1.5">{children}</p>,
                ul: ({ children }) => <ul className="my-1.5 ml-4 list-disc">{children}</ul>,
                ol: ({ children }) => <ol className="my-1.5 ml-4 list-decimal">{children}</ol>,
              }}
            >
              {message.content || ""}
            </ReactMarkdown>
            {message.tool_calls?.length > 0 && (
              <div className="mt-2 space-y-1">
                {message.tool_calls.map((tc, idx) => (
                  <ToolCallChip key={idx} toolCall={tc} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ToolCallChip({ toolCall }) {
  const name = toolCall?.name || "Working";
  const status = toolCall?.status || "running";
  const isRunning = status === "running" || status === "pending" || status === "in_progress";
  const isError = status === "failed" || status === "error";
  const label = name.split(".").pop().replace(/_/g, " ");
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md border text-[11px] ${
        isError
          ? "border-red-500/30 bg-red-500/10 text-red-300"
          : isRunning
          ? "border-gray-700 bg-[#0a0e17] text-gray-300"
          : "border-green-500/30 bg-green-500/5 text-green-300"
      }`}
    >
      {isRunning && <Loader2 className="w-3 h-3 animate-spin" />}
      <span className="capitalize">{label}</span>
      {!isRunning && !isError && <span className="text-gray-500">· done</span>}
    </div>
  );
}