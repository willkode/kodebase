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
        action: 'engineer'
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
    const idea = (body?.idea || '').toString().trim();
    const targetTool = (body?.target_tool || 'general').toString().trim();

    if (!idea) {
      return Response.json({ error: 'Idea is required' }, { status: 400 });
    }

    if (idea.length > 4000) {
      return Response.json({ error: 'Idea is too long (max 4000 chars)' }, { status: 400 });
    }

    const allowedTools = ['general', 'base44', 'chatgpt', 'claude', 'cursor'];
    const tool = allowedTools.includes(targetTool) ? targetTool : 'general';

    const toolGuidance = {
      general: 'Write a tool-agnostic prompt that works well in any modern AI assistant (ChatGPT, Claude, Gemini, etc.).',
      base44: 'Optimize for Base44 — a no-code AI app builder. Use clear feature/page/entity language. Be explicit about UI, data shape, and user flows.',
      chatgpt: 'Optimize for ChatGPT (GPT-4 class). Use a clear role, structured sections, and explicit output format.',
      claude: 'Optimize for Claude. Use XML-style tags for sections (<context>, <task>, <constraints>, <output_format>) and reasoning hints.',
      cursor: 'Optimize for Cursor (AI code editor). Be specific about file paths, code patterns, frameworks, and edit boundaries.'
    };

    const fullPrompt = `You are an expert prompt engineer. The user has a rough idea and needs a production-grade prompt.

USER'S IDEA:
---
${idea}
---

TARGET TOOL: ${tool}
TOOL GUIDANCE: ${toolGuidance[tool]}

Engineer a high-quality prompt that follows best practices:
- Clear role / persona for the AI
- Specific, structured task description
- Concrete context and constraints
- Explicit output format
- Edge cases and quality bar

Output JSON matching the schema. Keep "summary" under 25 words. Keep each "improvements" item under 18 words. The "engineered_prompt" should be ready to copy-paste — well-structured, complete, and noticeably stronger than the user's input.`;

    const result = await base44.integrations.Core.InvokeLLM({
      prompt: fullPrompt,
      response_json_schema: {
        type: 'object',
        properties: {
          engineered_prompt: { type: 'string' },
          summary: { type: 'string' },
          improvements: {
            type: 'array',
            items: { type: 'string' }
          },
          target_tool: { type: 'string' }
        },
        required: ['engineered_prompt', 'summary', 'improvements']
      }
    });

    return Response.json({ result: { ...result, target_tool: tool } });
  } catch (error) {
    return Response.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
});