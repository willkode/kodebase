import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    
    // Parse the repo ID from the URL or body
    const url = new URL(req.url);
    const pathParts = url.pathname.split('/');
    const repoIdFromPath = pathParts[pathParts.length - 1];
    
    const body = await req.json();
    const repoId = body.repo_id || repoIdFromPath;
    
    if (!repoId) {
      return Response.json({ error: 'Repository ID required' }, { status: 400 });
    }

    // Verify the webhook secret if provided
    const webhookSecret = req.headers.get('x-webhook-secret');
    
    // Get the CI/CD integration for this repo
    const integrations = await base44.asServiceRole.entities.CICDIntegration.filter({ 
      repo_id: repoId,
      status: 'active'
    });

    if (integrations.length === 0) {
      return Response.json({ error: 'No active CI/CD integration found' }, { status: 404 });
    }

    const integration = integrations[0];

    // Validate webhook secret if configured
    if (integration.webhook_secret && webhookSecret !== integration.webhook_secret) {
      return Response.json({ error: 'Invalid webhook secret' }, { status: 401 });
    }

    // Determine trigger type
    const triggerType = body.trigger_type || 'manual';
    
    // Check if this trigger type is enabled
    if (!integration.trigger_on?.includes(triggerType)) {
      return Response.json({ 
        message: 'Trigger type not enabled for this integration',
        trigger_type: triggerType,
        enabled_triggers: integration.trigger_on
      }, { status: 200 });
    }

    // Check if auto-review is enabled
    if (!integration.auto_review_enabled) {
      return Response.json({ 
        message: 'Auto-review is disabled for this integration'
      }, { status: 200 });
    }

    // Start a code review
    const reviewRun = await base44.asServiceRole.entities.CodeReviewRun.create({
      workspace_id: integration.workspace_id,
      project_id: body.project_id,
      repo_id: repoId,
      status: 'queued',
      triggered_by: `ci/${integration.provider}`
    });

    // Call the startCodeReview function
    await base44.asServiceRole.functions.invoke('startCodeReview', {
      repo_id: repoId,
      run_id: reviewRun.id
    });

    return Response.json({
      success: true,
      message: 'Code review triggered',
      run_id: reviewRun.id
    });

  } catch (error) {
    console.error('CI/CD webhook error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});