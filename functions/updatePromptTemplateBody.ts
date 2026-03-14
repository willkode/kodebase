import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Update a prompt template's body (apply AI improvement suggestions).
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { template_id, suggested_template_body } = await req.json();
    
    if (!template_id || !suggested_template_body) {
      return Response.json({ 
        error: 'template_id and suggested_template_body are required' 
      }, { status: 400 });
    }

    // Update the template
    await base44.entities.PromptTemplate.update(template_id, {
      template_body: suggested_template_body
    });

    return Response.json({
      template_id,
      updated: true
    });

  } catch (error) {
    console.error('Error updating template body:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});