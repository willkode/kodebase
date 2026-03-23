import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

/**
 * Update feedback for a prompt instance (rating, worked_well, reason, notes).
 */
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { prompt_instance_id, rating, worked_well, reason, notes } = await req.json();
    
    if (!prompt_instance_id) {
      return Response.json({ error: 'prompt_instance_id is required' }, { status: 400 });
    }

    // Build update payload
    const updatePayload = {};
    if (rating !== undefined && rating !== null) updatePayload.rating = rating;
    if (worked_well !== undefined && worked_well !== null) updatePayload.worked_well = worked_well;
    if (reason !== undefined) updatePayload.reason = reason;
    if (notes !== undefined) updatePayload.notes = notes;

    if (Object.keys(updatePayload).length === 0) {
      return Response.json({ error: 'No fields to update' }, { status: 400 });
    }

    // Update the prompt instance
    const updated = await base44.entities.PromptInstance.update(prompt_instance_id, updatePayload);

    return Response.json({
      prompt_instance_id: updated.id,
      rating: updated.rating,
      worked_well: updated.worked_well,
      reason: updated.reason,
      notes: updated.notes
    });

  } catch (error) {
    console.error('Error updating prompt feedback:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});