import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Generate a draft prompt template using AI based on wizard inputs.
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const {
      workspace_id,
      name,
      use_case,
      target_tool,
      description,
      variables,
      output_format,
      output_shape_hint,
      model_role,
      tone,
      constraints
    } = await req.json();

    if (!workspace_id || !name || !use_case || !target_tool || !variables || !output_format || !model_role || !tone) {
      return Response.json({ 
        error: 'Missing required fields' 
      }, { status: 400 });
    }

    // Build variables block
    const varsBlock = variables
      .map(v => `- {{${v.key}}}: ${v.description} (required: ${v.required ? 'yes' : 'no'})`)
      .join('\n');

    // Build output format description
    let outputFormatDescription = '';
    switch (output_format) {
      case 'free_text':
        outputFormatDescription = 'A well-structured explanation in paragraphs, but not forced into bullets or JSON.';
        break;
      case 'bullets':
        outputFormatDescription = 'A structured answer using bullet points and short sections.';
        break;
      case 'json':
        outputFormatDescription = 'A strict JSON object. The template must clearly describe the expected keys and require the model to output valid JSON only.';
        break;
      case 'markdown_sections':
        outputFormatDescription = 'Markdown with clear headings (##) for each section.';
        break;
    }

    // Build the meta-prompt
    const metaPrompt = `You are an expert AI prompt engineer.

Your job is to design a reusable prompt template for other developers to use inside an app. The template will be stored in a database and later filled with variables like {{variable_name}}.

=== TEMPLATE CONTEXT ===
Name: ${name}
Use case: ${use_case}
Target tool / environment: ${target_tool}
Human description: ${description || 'No additional description provided'}

Model role to embed in the template:
${model_role}

Desired tone:
${tone}

Constraints:
${constraints || 'None beyond normal best practices.'}

=== INPUT VARIABLES ===
Each variable will be substituted before sending the prompt to the model. Use exactly the syntax {{variable_key}}.

${varsBlock}

=== OUTPUT FORMAT REQUIREMENTS ===
Preferred format: ${output_format}
Explanation: ${outputFormatDescription}
Additional shape hint: ${output_shape_hint || 'None'}

=== TASK ===
1. Design a prompt template (instructions for the AI) that:
   - Begins by stating the model's role clearly.
   - Lists or summarizes the inputs it will receive (using the placeholders).
   - Explains what the model should produce, matching the desired output format.
   - Includes any important constraints or tone requirements.
   - Is concise but explicit.
2. Make sure all placeholders use the form {{variable_key}} and match the keys listed above.
3. Do not include any example values inside the placeholders; they should remain generic.
4. Keep the template in plain text, ready to store in a database.

=== OUTPUT FORMAT ===
Respond in JSON with the following structure:

{
  "template_body": "FULL PROMPT TEMPLATE HERE, using {{variable_key}} placeholders",
  "notes": "Short plain-language summary of what this template does and how it's structured."
}`;

    // Call Base44 LLM to generate the template
    const llmResponse = await base44.integrations.Core.InvokeLLM({
      prompt: metaPrompt,
      response_json_schema: {
        type: 'object',
        properties: {
          template_body: { type: 'string' },
          notes: { type: 'string' }
        },
        required: ['template_body', 'notes']
      }
    });

    return Response.json({
      suggested_template_body: llmResponse.template_body,
      helper_notes: llmResponse.notes
    });

  } catch (error) {
    console.error('Error drafting template:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});