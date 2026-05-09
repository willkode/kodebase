import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Use AI to suggest improvements for a prompt template based on feedback.
 */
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
        action: 'improve_template'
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

    const { template_id } = await req.json();
    
    if (!template_id) {
      return Response.json({ error: 'template_id is required' }, { status: 400 });
    }

    // Get review context
    const contextResponse = await base44.functions.invoke('getPromptTemplateReviewContext', {
      template_id,
      sample_size: 20
    });

    const { template, stats, samples } = contextResponse.data;

    // Build the improvement prompt
    const sampleFeedbackText = samples.map(s => {
      const ratingStr = s.rating !== null ? s.rating : '?';
      const workedWellStr = s.worked_well !== null ? (s.worked_well ? 'yes' : 'no') : 'unknown';
      const reasonStr = s.reason || 'none';
      const notesStr = s.notes || '(no notes)';
      return `- [${s.created_at}] model=${s.model || 'unknown'}, rating=${ratingStr}, workedWell=${workedWellStr}, reason=${reasonStr}\n  Notes: ${notesStr}`;
    }).join('\n');

    const improvementPrompt = `You are an expert AI prompt engineer and product UX writer.
Your job is to improve prompt templates used to generate code, plans, and content.

Here is the prompt template I want you to improve.

=== TEMPLATE METADATA ===
Name: ${template.name}
Use case: ${template.use_case || 'custom'}
Target tool: ${template.target_tool}

=== CURRENT TEMPLATE BODY ===
${template.template_body}

=== ANALYTICS ===
Total uses: ${stats.total_uses}
Average rating (1–5): ${stats.avg_rating !== null ? stats.avg_rating.toFixed(2) : 'no ratings yet'}
Rated count: ${stats.rated_count}
Worked well ratio: ${(stats.worked_well_ratio * 100).toFixed(0)}%
Worked poorly ratio: ${(stats.worked_poorly_ratio * 100).toFixed(0)}%
Notes count: ${stats.notes_count}
Last used at: ${stats.last_used_at || 'never'}

=== SAMPLE FEEDBACK ===
${sampleFeedbackText || '(no feedback samples available)'}

=== YOUR TASK ===
1. Read the current template body and the feedback. Identify any problems. Common issues:
   - Too vague or too long.
   - Not explicit enough about output structure.
   - Missing important context or constraints.
   - Confusing to the model.
2. Design an improved version of the template that:
   - Keeps the same purpose and target tool.
   - Is explicit about the model's role.
   - Clearly lists required inputs and outputs.
   - Uses bullet points and sections where helpful.
   - Avoids unnecessary fluff.
3. Make sure placeholders like {{project_name}}, {{task_title}}, etc. remain clearly marked and easy to substitute.
4. If helpful, add or rename a small number of placeholders, but do not invent a completely different schema.

=== OUTPUT FORMAT ===
Respond in **valid JSON only**, no commentary.

Use this structure:

{
  "summary_of_issues": [
    "Short bullet point explaining the main problems"
  ],
  "improvements": [
    "Short bullet point explaining the key improvements you are making"
  ],
  "suggested_template_body": "FULL NEW TEMPLATE BODY HERE, using the same placeholder syntax like {{project_name}} etc.",
  "migration_notes": "Short explanation of any changes to placeholders or required inputs so I can update my app code."
}`;

    // Call Base44 LLM
    const llmResponse = await base44.integrations.Core.InvokeLLM({
      prompt: improvementPrompt,
      response_json_schema: {
        type: 'object',
        properties: {
          summary_of_issues: {
            type: 'array',
            items: { type: 'string' }
          },
          improvements: {
            type: 'array',
            items: { type: 'string' }
          },
          suggested_template_body: { type: 'string' },
          migration_notes: { type: 'string' }
        },
        required: ['summary_of_issues', 'improvements', 'suggested_template_body', 'migration_notes']
      }
    });

    return Response.json(llmResponse);

  } catch (error) {
    console.error('Error improving template:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});