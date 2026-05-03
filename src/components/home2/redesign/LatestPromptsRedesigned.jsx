import React from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LatestPromptsRedesigned() {
  const { data: prompts = [] } = useQuery({
    queryKey: ["latest-prompts"],
    queryFn: async () => {
      const list = await base44.entities.APIPrompt.list("-created_date", 4);
      return list || [];
    },
    initialData: [],
    staleTime: 60000,
    refetchInterval: 60000,
  });

  if (prompts.length === 0) return null;

  return (
    <section className="relative py-20 bg-[#0d1117] overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Latest Prompts</h2>
          </div>
          <Link to="/PromptLibrary">
            <Button variant="ghost" className="text-gray-400 hover:text-white gap-2">
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {prompts.map((prompt) => (
            <Link key={prompt.id} to={`/prompts/${prompt.id}`}>
              <div className="group bg-[#161b22] border border-gray-800 rounded-xl p-5 hover:border-purple-500/50 hover:bg-[#1a2027] transition-all cursor-pointer h-full flex flex-col">
                <div className="mb-3">
                  {prompt.category && (
                    <span className="text-xs font-medium uppercase tracking-wider text-purple-400">
                      {prompt.category}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-white mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">
                  {prompt.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-1">
                  {prompt.description}
                </p>
                <div className="flex items-center gap-2 text-purple-400 group-hover:gap-3 transition-all">
                  <span className="text-xs font-medium">View Prompt</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}