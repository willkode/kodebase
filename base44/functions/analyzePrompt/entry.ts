import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Credit check (admin + pro = bypass, free = deduct)
    try {
      const creditCheck = await base44.functions.invoke('checkAndDeductCredits', {
        tool: 'prompt',
        action: 'analyze'
      });
      if (creditCheck?.data?.ok === false) {
        return Response.json(creditCheck.data, { status: 402 });
      }
    } catch (creditErr) {
      const status = creditErr?.response?.status;
      if (status === 402) {
        return Response.json(creditErr.response.data || { error: 'Insufficient credits' }, { status: 402 });
      }
      console.error('Credit check failed (failing open):', status, creditErr.message);
    }

    const body = await req.json();
    const promptText = (body?.prompt || '').toString().trim();

    if (!promptText) {
      return Response.json({ error: 'Prompt is required' }, { status: 400 });
    }

    if (promptText.length > 8000) {
      return Response.json({ error: 'Prompt is too long (max 8000 chars)' }, { status: 400 });
    }

    const systemInstructions = `You are an expert prompt engineer. Analyze the user's prompt and return a structured quality report. Be honest, specific, and actionable. Score strictly — most real-world prompts score in the 50–75 range. Reserve 90+ for exceptional prompts.`;

    const fullPrompt = `${systemInstructions}

Analyze this prompt and return JSON matching the schema:

---PROMPT START---
${promptText}
---PROMPT END---

Scoring rubric (each sub-score is 0–10):
- clarity: Is it easy to understand what's being asked?
- specificity: Are details, constraints, and expectations concrete?
- context: Is enough background/role/audience provided?
- actionability: Can an AI produce a useful, complete output from this?

overall_score (0–100) = weighted blend of the four sub-scores.

For each sub-score, provide one short feedback sentence (max 18 words).

Provide 3–5 concrete improvement suggestions, each one short and specific (max 22 words). No fluff.

Provide an "improved_prompt" — a rewritten, stronger version of the original that addresses the suggestions. Keep the user's intent intact.`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt: fullPrompt,
      response_json_schema: {
        type: 'object',
        properties: {
          overall_score: { type: 'number' },
          summary: { type: 'string' },
          sub_scores: {
            type: 'object',
            properties: {
              clarity: {
                type: 'object',
                properties: {
                  score: { type: 'number' },
                  feedback: { type: 'string' }
                },
                required: ['score', 'feedback']
              },
              specificity: {
                type: 'object',
                properties: {
                  score: { type: 'number' },
                  feedback: { type: 'string' }
                },
                required: ['score', 'feedback']
              },
              context: {
                type: 'object',
                properties: {
                  score: { type: 'number' },
                  feedback: { type: 'string' }
                },
                required: ['score', 'feedback']
              },
              actionability: {
                type: 'object',
                properties: {
                  score: { type: 'number' },
                  feedback: { type: 'string' }
                },
                required: ['score', 'feedback']
              }
            },
            required: ['clarity', 'specificity', 'context', 'actionability']
          },
          suggestions: {
            type: 'array',
            items: { type: 'string' }
          },
          improved_prompt: { type: 'string' }
        },
        required: ['overall_score', 'summary', 'sub_scores', 'suggestions', 'improved_prompt']
      }
    });

    return Response.json({ analysis: result });
  } catch (error) {
    return Response.json({ error: error.message || 'Analysis failed' }, { status: 500 });
  }
});