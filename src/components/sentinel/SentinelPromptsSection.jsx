import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import SentinelConsolePromptBlock from "./SentinelConsolePromptBlock";
import SentinelPromptBlock from "./SentinelPromptBlock";

export default function SentinelPromptsSection() {
  const [email, setEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const { data: user } = useQuery({
    queryKey: ["user-sentinel-unlock"],
    queryFn: () => base44.auth.me(),
    retry: false,
  });

  const isUnlocked = !!user || subscribeStatus === "success";

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || subscribeStatus === "loading") return;
    setSubscribeStatus("loading");
    setErrorMsg("");

    const res = await base44.functions.invoke("comingSoonSubscribe", { email });
    if (res.data?.success) {
      setSubscribeStatus("success");
    } else {
      setSubscribeStatus("error");
      setErrorMsg(res.data?.error || "Something went wrong. Try again.");
    }
  };

  return (
    <section id="get-prompt" className="py-20 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-black uppercase text-center mb-4">
          <span className="text-white">Get the </span>
          <span className="text-red-500">Sentinel Prompts</span>
        </h2>
        <p className="text-gray-400 text-center max-w-xl mx-auto mb-8 text-sm">
          Two prompts to set up Sentinel: one builds the console UI, the other powers the SuperAgent.
        </p>

        {/* Single newsletter signup */}
        {!isUnlocked && (
          <div className="bg-[#0f1524] border border-red-500/20 rounded-xl p-6 sm:p-8 mb-10 text-center">
            <p className="text-white font-bold text-base mb-1">Unlock both prompts for free</p>
            <p className="text-gray-400 text-xs mb-5">Join our free newsletter — no spam, just builder resources.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-[#080c14] border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-red-500/60 transition-colors"
              />
              <button
                type="submit"
                disabled={subscribeStatus === "loading"}
                className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3 rounded-lg transition-colors disabled:opacity-60"
              >
                {subscribeStatus === "loading" ? "Subscribing..." : "Unlock Prompts"}
              </button>
            </form>
            {subscribeStatus === "error" && (
              <p className="mt-3 text-xs text-red-400">{errorMsg}</p>
            )}
          </div>
        )}

        <div className="space-y-10">
          {/* Prompt #1 — Console */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-xs">1</span>
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wide">Console Prompt</h3>
                <p className="text-gray-500 text-xs">Paste into your Base44 app builder to generate the full security dashboard.</p>
              </div>
            </div>
            <SentinelConsolePromptBlock isUnlocked={isUnlocked} />
          </div>

          {/* Prompt #2 — SuperAgent */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-xs">2</span>
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wide">SuperAgent Prompt</h3>
                <p className="text-gray-500 text-xs">Paste into a Base44 Agent to power Sentinel's intrusion detection and alerting.</p>
              </div>
            </div>
            <SentinelPromptBlock isUnlocked={isUnlocked} />
          </div>
        </div>
      </div>
    </section>
  );
}