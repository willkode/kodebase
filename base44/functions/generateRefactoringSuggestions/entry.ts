import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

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
        tool: 'codereview',
        action: 'refactor_suggestions'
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

    const { issue_id, code_snippet, file_path, issue_title, issue_description, category } = await req.json();

    const prompt = `You are an expert code reviewer and refactoring specialist. Analyze the following code issue and provide multiple refactoring suggestions.

Issue: ${issue_title}
Description: ${issue_description}
Category: ${category}
File: ${file_path}

Code:
\`\`\`
${code_snippet || 'No code snippet provided'}
\`\`\`

Provide 2-3 different refactoring approaches. For each approach, include:
1. A title describing the approach
2. A brief explanation of why this approach works
3. The refactored code
4. Key benefits of this refactoring

Focus on:
- Clean code principles
- Performance improvements
- Maintainability
- Following best practices for the language/framework`;

    const response = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          suggestions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                approach: { type: "string" },
                explanation: { type: "string" },
                before: { type: "string" },
                after: { type: "string" },
                refactored_code: { type: "string" },
                benefits: { type: "array", items: { type: "string" } }
              }
            }
          }
        }
      }
    });

    return Response.json(response);
  } catch (error) {
    console.error('Error generating refactoring suggestions:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});