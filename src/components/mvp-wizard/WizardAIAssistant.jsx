import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Sparkles, Loader2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

export default function WizardAIAssistant({ stepKey, stepLabel, wizardData }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    setLoading(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are an MVP planning assistant helping a builder think through their app idea.

Current step: "${stepLabel}"
Project context so far:
${JSON.stringify(wizardData, null, 2)}

Based on what they've filled in so far, generate 3-5 short, focused follow-up questions that will help them think more deeply about the "${stepLabel}" step. The questions should be specific to their idea, not generic. Keep each question under 20 words.`,
        response_json_schema: {
          type: "object",
          properties: {
            questions: {
              type: "array",
              items: { type: "string" },
            },
          },
        },
      });
      setQuestions(result.questions || []);
    } catch (error) {
      console.error(error);
      toast.error("AI assistant failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#161b22] border border-gray-800 rounded-2xl overflow-hidden">
      <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <h3 className="text-sm font-semibold text-white">AI Assistant</h3>
        </div>

        <p className="text-xs text-gray-400 mb-3">
          Get personalized follow-up questions to refine your thinking on this step.
        </p>

        <Button
          onClick={handleAskAI}
          disabled={loading}
          size="sm"
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
              Thinking...
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Ask AI for help
            </>
          )}
        </Button>

        {questions.length > 0 && (
          <div className="mt-4 space-y-2">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
              Think about these:
            </div>
            {questions.map((q, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 p-3 bg-[#0d1117] rounded-xl border border-gray-800"
              >
                <MessageCircle className="w-3.5 h-3.5 text-purple-400 mt-0.5 shrink-0" />
                <p className="text-xs text-gray-300 leading-relaxed">{q}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}