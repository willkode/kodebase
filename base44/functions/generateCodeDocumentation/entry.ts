import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { code_snippet, file_path, context } = await req.json();

    const prompt = `You are a technical documentation expert. Generate comprehensive documentation for the following code.

File: ${file_path}
Context: ${context || 'General code documentation needed'}

Code:
\`\`\`
${code_snippet || 'No code snippet provided'}
\`\`\`

Generate:
1. A clear summary of what this code does
2. JSDoc/TSDoc style comments for functions/classes
3. A README-style section explaining the component
4. Usage examples

Make the documentation clear, concise, and helpful for other developers.`;

    const response = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: "object",
        properties: {
          summary: { type: "string" },
          jsdoc: { type: "string" },
          readme: { type: "string" },
          examples: { type: "array", items: { type: "string" } }
        }
      }
    });

    return Response.json(response);
  } catch (error) {
    console.error('Error generating documentation:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});